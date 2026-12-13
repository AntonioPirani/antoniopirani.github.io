import { useState, useEffect } from 'react';
import Stage from './components/Stage';
import Room from './components/Room';
import MainMenu from './components/MainMenu';
import Computer from './components/Computer';
import { menuItems } from './data/menuItems';
import { fetchWeather } from './utils/weather';
import { preloadImages } from './utils/preload';
import DebugPanel from './components/DebugPanel';

/**
 * Root component. Holds the menu and weather state and handles keyboard navigation.
 */
function App() {
  const [selected, setSelected] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [time, setTime] = useState('day');
  const [weather, setWeather] = useState('clear');

  /**
   * Selects a menu entry and opens its content.
   * @param {number} i - Index of the entry to open.
   */
  function openItem(i) {
    setSelected(i);
    setIsOpen(true);
  }

  /**
   * Closes the open content and returns to the start screen.
   */
  function closeItem() {
    setIsOpen(false);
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
      if (isOpen) {
        if (e.key === 'Escape') closeItem();
        return;
      }
      if (e.key === 'ArrowDown') {
        setSelected(selected === null ? 0 : (selected + 1) % menuItems.length);
      } else if (e.key === 'ArrowUp') {
        setSelected(selected === null ? menuItems.length - 1 : (selected - 1 + menuItems.length) % menuItems.length);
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

  return (
    <Stage>
      <Room items={menuItems} selected={selected} time={time} weather={weather} />
      <MainMenu
        items={menuItems}
        selected={selected}
        onSelect={setSelected}
        onOpen={openItem}
        hidden={isOpen}
        time={time}
      />
      {isOpen && <Computer item={menuItems[selected]} onClose={closeItem} />}
      {/* TODO: remove this and put it in the options tab */}
      <a className="credit" href="https://open-meteo.com/" target="_blank" rel="noreferrer">
        Weather data by Open-Meteo
      </a>
      {import.meta.env.DEV && (
        <DebugPanel time={time} weather={weather} onTime={setTime} onWeather={setWeather} />
      )}
    </Stage>
  );
}

export default App;