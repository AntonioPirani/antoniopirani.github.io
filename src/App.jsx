import { useState, useEffect } from 'react';
import { menuItems } from './data/menuItems';
import { DEFAULT_SETTINGS } from './data/settings';
import { LOCATIONS } from './data/location';
import { fetchWeather } from './utils/weather';
import { preloadImages } from './utils/preload';
import Stage from './scene/Stage';
import Room from './scene/Room';
import MainMenu from './scene/MainMenu';
import PageHost from './pages/PageHost';
import { useAchievements } from './hooks/useAchievements';
import AchievementToast from './scene/AchievementToast';

/**
 * Root component. Holds the menu, weather, room and settings state,
 * and handles keyboard navigation.
 */
function App() {
  const [selected, setSelected] = useState(null);
  const [seen, setSeen] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [time, setTime] = useState('day');
  const [weather, setWeather] = useState('clear');
  const [lightOn, setLightOn] = useState(false);
  const [monitorOn, setMonitorOn] = useState(true);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [cameraMoving, setCameraMoving] = useState(false);
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches
  );
  // Last answer of the weather service: for which location, when, and whether it failed.
  const [live, setLive] = useState({ location: null, temperature: null, updatedAt: null, error: false });
  const achievements = useAchievements();

  // Follows the PC's light/dark setting, also when it changes while the page is open.
  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => setSystemDark(e.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  /**
   * Selects a menu entry and remembers it, so its screen overlay stays visible.
   * @param {number} i - Index of the entry to select.
   */
  function select(i) {
    setSelected(i);
    setSeen((list) => (list.includes(i) ? list : [...list, i]));
  }

  /**
   * Opens a menu entry. If the monitor is off, turns it on first, then zooms in.
   * @param {number} i - Index of the entry to open.
   */
  function openItem(i) {
    achievements.report({ type: 'open', page: menuItems[i].id });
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
      setCameraMoving(true);
      setTimeout(() => setCameraMoving(false), 1000); // the zoom-out lasts 1 second
    }, 300);
  }

  /**
   * Switches to another page from the explorer's sidebar.
   * @param {number} i - Index of the page to show.
   */
  function navigate(i) {
    select(i);
    achievements.report({ type: 'open', page: menuItems[i].id });
  }

  /**
   * Changes some settings and keeps the others.
   * @param {object} changes - Only the settings to change, e.g. { weather: 'snowy' }.
   */
  function updateSettings(changes) {
    setSettings((current) => ({ ...current, ...changes })); // always merge into the latest settings
    achievements.report({ type: 'settings', changes });
  }

  // Preload all images once, when the page first appears.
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
      if (cameraMoving) return; // don't change the selection while the camera is zooming out
      if (e.target.tagName === 'BUTTON' && e.key === 'Enter') return; // Enter on a button presses only the button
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
    const location = LOCATIONS.find((l) => l.id === settings.location) || LOCATIONS[0];

    /**
     * Fetches the weather at the chosen location. Keeps the old values on error.
     */
    function update() {
      fetchWeather(location)
        .then((result) => {
          setTime(result.time);
          setWeather(result.weather);
          setLive({ location: location.id, temperature: result.temperature, updatedAt: new Date(), error: false });
        })
        .catch((error) => {
          console.warn(error);
          setLive((current) => ({ ...current, location: location.id, error: true }));
        });
    }

    update();
    const timer = setInterval(update, 15 * 60 * 1000); // refresh every 15 minutes
    return () => clearInterval(timer);
  }, [settings.location]); // fetch again when the location changes

  // What the room shows: the real values, or the visitor's choice from Options.
  const shownTime = settings.time === 'live' ? time : settings.time;
  const shownWeather = settings.weather === 'live' ? weather : settings.weather;
  // Everything the Options page needs to show the Live status.
  const liveInfo = { ...live, time, weather, loading: live.location !== settings.location };

  // Theme of the pages: the visitor's choice, or with Auto the room's time or the PC's setting.
  let theme = settings.theme;
  if (theme === 'auto') {
    const dark = settings.themeFollowsRoom ? shownTime === 'night' : systemDark;
    theme = dark ? 'dark' : 'light';
  } 
  
  const stageClass = [settings.reduceMotion && 'reduce-motion', settings.skipZoom && 'skip-zoom', settings.lightEffects && 'light-effects',]
    .filter(Boolean)
    .join(' ');

  return (
    <Stage className={stageClass} theme={theme}>
      <Room
        items={menuItems}
        selected={selected}
        seen={seen}
        time={shownTime}
        weather={shownWeather}
        lightOn={lightOn}
        onToggleLight={() => {
          setLightOn(!lightOn);
          achievements.report({ type: 'light', on: !lightOn, time: shownTime });
        }}
        zoomed={isOpen}
        cameraMoving={cameraMoving}
        monitorOn={monitorOn}
        onTogglePower={() => {
          setMonitorOn(!monitorOn);
          achievements.report({ type: 'monitor', on: !monitorOn });
        }}
        theme={theme}
      />
      <MainMenu
        items={menuItems}
        selected={selected}
        onSelect={(i) => {
          if (!cameraMoving) select(i);
        }}
        onOpen={openItem}
        hidden={isOpen}
        time={shownTime}
      />
      {isOpen && (
        <PageHost
          items={menuItems}
          selected={selected}
          onNavigate={navigate}
          onClose={closeItem}
          closing={isClosing}
          settings={settings}
          onSettingsChange={updateSettings}
          live={liveInfo}
          unlocked={achievements.unlocked}
          onReport={achievements.report}
        />
      )}
      {achievements.toast && (
        <AchievementToast
          key={achievements.toast}
          id={achievements.toast}
          onDone={achievements.dismiss}
        />
      )}
    </Stage>
  );
}

export default App;