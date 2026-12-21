import { useState, useEffect } from 'react';
import { menuItems } from './data/menuItems';
import { fetchWeather } from './utils/weather';
import { preloadImages } from './utils/preload';
import Stage from './scene/Stage';
import Room from './scene/Room';
import MainMenu from './scene/MainMenu';
import DebugPanel from './dev/DebugPanel';
import PageHost from './pages/PageHost';

/**
 * Root component. Holds the menu and weather state and handles keyboard navigation.
 */
function App() {
  const [selected, setSelected] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [time, setTime] = useState('day');
  const [weather, setWeather] = useState('clear');
  const [lightOn, setLightOn] = useState(false);
  const [seen, setSeen] = useState([]);
  const [monitorOn, setMonitorOn] = useState(true);
  

  /**
   * Opens a menu entry. If the monitor is off, turns it on first, then zooms in.
   * @param {number} i - Index of the entry to open.
   */
  function openItem(i) {
    select(i);
    if (monitorOn) {
      setIsOpen(true);
      return;
    }
    setMonitorOn(true);
    setTimeout(() => setIsOpen(true), 400); // let the screen come on before zooming
  }

  /**
   * Fades out the open content, then zooms back out to the start screen.
   */
  function closeItem() {
    if (isClosing) return; // already closing: ignore extra clicks or Esc presses
    setIsClosing(true);
    setTimeout(() => {
      setIsOpen(false);
      setIsClosing(false);
    }, 300);
  }

  /**
   * Preloading runs once
   */
  useEffect(() => {
    preloadImages();
  }, []);

  useEffect(() => {
    /**
     * Handles arrow keys and Enter on the start screen, and Esc when open.
     * @param {KeyboardEvent} e - The key press event.
     */
    function handleKey(e) {
      if (e.target.tagName === 'BUTTON') return; // let buttons handle their own keys, avoids ENTER affecting the light switch
      if (isOpen) {
        if (e.key === 'Escape') closeItem();
        return;
      }
      if (e.key === 'ArrowDown') {
        select(selected === null ? 0 : (selected + 1) % menuItems.length);
      } else if (e.key === 'ArrowUp') {
        select(selected === null ? menuItems.length - 1 : (selected - 1 + menuItems.length) % menuItems.length);
      } else if (e.key === 'Enter' && selected !== null) {
        openItem(selected);
      }
    }

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selected, isOpen]); // re-create the listener so it always sees the current state

  useEffect(() => {
    /**
     * Fetches the weather and updates the window. Keeps the old values on error.
     */
    function update() {
      fetchWeather()
        .then((result) => {
          setTime(result.time);
          setWeather(result.weather);
        })
        .catch((error) => console.warn(error));
    }

    update();
    const timer = setInterval(update, 15 * 60 * 1000); // refresh every 15 minutes
    return () => clearInterval(timer);
  }, []);

    /**
   * Selects a menu entry and remembers it, so its screen overlay stays visible.
   * @param {number} i - Index of the entry to select.
   */
  function select(i) {
    setSelected(i);
    setSeen((list) => (list.includes(i) ? list : [...list, i]));
  }

  return (
    <Stage>
      <Room 
        items={menuItems} 
        selected={selected} 
        seen={seen} 
        time={time} weather={weather} 
        lightOn={lightOn} onToggleLight={() => setLightOn(!lightOn)} 
        zoomed={isOpen} 
        monitorOn={monitorOn} onTogglePower={() => setMonitorOn(!monitorOn)} 
      />
      <MainMenu
        items={menuItems}
        selected={selected}
        onSelect={select}
        onOpen={openItem}
        hidden={isOpen}
        time={time}
        lightOn={lightOn}
        onToggleLight={() => setLightOn(!lightOn)}
      />
      {isOpen && (
      <PageHost
          items={menuItems}
          selected={selected}
          onNavigate={select}
          onClose={closeItem}
          closing={isClosing}
        />
      )}
      {/* TODO: remove this and put it in the options tab */}
      <a className="credit" href="https://open-meteo.com/" target="_blank" rel="noreferrer">
        Weather data by Open-Meteo
      </a>
      {/*import.meta.env.DEV && (
        <DebugPanel time={time} weather={weather} onTime={setTime} onWeather={setWeather} />
      )*/}
    </Stage>
  );
}

export default App;