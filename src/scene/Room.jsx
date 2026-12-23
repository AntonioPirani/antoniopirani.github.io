import './Room.css';
import { toStyle } from '../utils/toStyle';
import Window from './Window';
import Atmosphere, { MonitorGlow } from './Atmosphere';
import { SCENE_WIDTH, SCENE_HEIGHT, backLayers, frontLayers, lightSwitch, turnArea, SCREEN_TURN, zoomArea, monitorOff, powerButton } from '../data/scene';

/**
 * Works out the camera values to zoom into an area so it fits entirely on screen, centred.
 * @param {{ x: number, y: number, w: number, h: number }} area - Target area in art pixels.
 * @returns {object} CSS variables for the zoom.
 */
function zoomStyle(area) {
  const cx = (area.x + area.w / 2) / SCENE_WIDTH;
  const cy = (area.y + area.h / 2) / SCENE_HEIGHT;

  // How much of the scene's width is visible: the scene is always as tall as the
  // browser window, so the visible width depends on the window's shape.
  const visibleWidth = Math.min(SCENE_WIDTH, SCENE_HEIGHT * (window.innerWidth / window.innerHeight));

  // Scale so the area fits both ways, with a small margin.
  const scale = Math.min(SCENE_HEIGHT / area.h, visibleWidth / area.w) * 0.95;

  return {
    '--cx': `${cx * 100}%`,
    '--cy': `${cy * 100}%`,
    '--tx': `${(0.5 - cx) * 100}%`,
    '--ty': `${(0.5 - cy) * 100}%`,
    '--zoom': scale,
  };
}

/**
 * A sprite sheet of 8 frames that turns from the first frame to the last when zoomed.
 * @param {object} props
 * @param {string} props.src - Path of the sprite sheet.
 * @param {{ x: number, y: number, w: number, h: number }} props.area - Position of one frame.
 * @param {string} [props.className] - Extra class.
 */
function Sprite({ src, area, className = '' }) {
  return <div className={`sprite ${className}`} style={{ ...toStyle(area), backgroundImage: `url(${src})` }} />;
}

/**
 * The pixel art room: layers, window, lighting, light switch, and the monitor with its screens.
 * @param {object} props
 * @param {{ id: string, preview: string, turn: string, area: object }[]} props.items - Menu entries with their screen overlays.
 * @param {number | null} props.selected - Index of the selected entry, or null if none yet.
 * @param {number[]} props.seen - Indexes of the entries selected at least once, in order.
 * @param {'day' | 'sunset' | 'night'} props.time - Time of day.
 * @param {'clear' | 'cloudy' | 'covered' | 'rainy' | 'snowy' | 'storm' | 'fog'} props.weather - Current weather.
 * @param {boolean} props.lightOn - Whether the ceiling light is on.
 * @param {() => void} props.onToggleLight - Called when the light switch is clicked.
 * @param {boolean} props.zoomed - Whether the camera is zoomed into the selected window.
 * @param {boolean} props.cameraMoving - Whether the camera is zooming back out.
 * @param {boolean} props.monitorOn - Whether the monitor is switched on.
 * @param {() => void} props.onTogglePower - Called when the monitor's power button is clicked.
 * @param {'light' | 'dark'} props.theme - Theme of the pages, so the monitor shows matching screens.
 */
function Room({ items, selected, seen, time, weather, lightOn, onToggleLight, zoomed, cameraMoving, monitorOn, onTogglePower, theme }) {
  const dark = theme === 'dark';
  const cameraStyle = zoomStyle(selected !== null ? items[selected].area : zoomArea);
  const sceneClass = ['scene', zoomed && 'zoomed', cameraMoving && 'camera-moving', !monitorOn && 'monitor-off']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={sceneClass} style={cameraStyle}>
      {backLayers.map((layer) => (
        <img key={layer.id} className="layer" src={layer.src} alt="" style={toStyle(layer)} />
      ))}

      <button
        className="light-switch"
        style={toStyle(lightSwitch)}
        onClick={onToggleLight}
        aria-label={lightOn ? 'Turn the light off' : 'Turn the light on'}
        aria-pressed={lightOn}
        title={lightOn ? 'Turn the light off' : 'Turn the light on'}
      >
        <img src={lightOn ? lightSwitch.on : lightSwitch.off} alt="" />
      </button>

      <Window time={time} weather={weather} />

      {frontLayers.map((layer) =>
        layer.sheet ? (
          <Sprite key={layer.id} src={layer.sheet} area={layer} />
        ) : (
          <img key={layer.id} className="layer" src={layer.src} alt="" style={toStyle(layer)} />
        )
      )}
      <img className="layer monitor-off-image" src={monitorOff.src} alt="" style={toStyle(monitorOff)} />

      <Atmosphere time={time} weather={weather} lightOn={lightOn} />

      <div className="screen-layers">
        <Sprite src={SCREEN_TURN} area={turnArea} />
        {seen.length > 0 && (
          <div className="previews">
            {seen.map((i) => (
              <img
                key={items[i].id}
                className={i === selected ? 'layer preview active' : 'layer preview'}
                src={dark ? items[i].previewDark : items[i].preview}
                alt=""
                style={toStyle(items[i].area)}
              />
            ))}
          </div>
        )}
        {selected !== null && items[selected].turn && (
          <Sprite src={dark ? items[selected].turnDark : items[selected].turn} area={items[selected].area} className="item-turn" />
        )}
      </div>

      <MonitorGlow time={time} monitorOn={monitorOn} />

      <button
        className="power-button"
        style={toStyle(powerButton)}
        onClick={onTogglePower}
        aria-label={monitorOn ? 'Turn the monitor off' : 'Turn the monitor on'}
        aria-pressed={monitorOn}
        title={monitorOn ? 'Turn the monitor off' : 'Turn the monitor on'}
      />
    </div>
  );
}

export default Room;