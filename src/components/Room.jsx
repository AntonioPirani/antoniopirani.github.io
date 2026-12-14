import './Room.css';
import { toStyle } from '../utils/toStyle';
import Window from './Window';
import Atmosphere, { MonitorGlow } from './Atmosphere';
import { backLayers, frontLayers, screenArea, WALLPAPER, lightSwitch } from '../data/scene';

/**
 * The pixel art room: layers, window, lighting, and the monitor screens.
 * @param {object} props
 * @param {{ id: string, preview: string, area: object }[]} props.items - Menu entries with their screen overlays.
 * @param {number | null} props.selected - Index of the selected entry, or null if none yet.
 * @param {'day' | 'sunset' | 'night'} props.time - Time of day.
 * @param {'clear' | 'cloudy' | 'covered' | 'rainy' | 'snowy' | 'storm' | 'fog'} props.weather - Current weather.
 * @param {boolean} props.lightOn - Whether the ceiling light is on.
 * @param {() => void} props.onToggleLight - Called when the light switch is clicked.
 * @param {number[]} props.seen - Indexes of the entries selected at least once, in order.
 */
function Room({ items, selected, seen, time, weather, lightOn, onToggleLight }) {
  return (
    <div className="scene">
      {backLayers.map((layer) => (
        <img key={layer.id} className="layer" src={layer.src} alt="" style={toStyle(layer)} />
      ))}
      <button className="light-switch" style={toStyle(lightSwitch)} onClick={onToggleLight}
        aria-label={lightOn ? 'Turn the light off' : 'Turn the light on'} aria-pressed={lightOn}>
        <img src={lightOn ? lightSwitch.on : lightSwitch.off} alt="" />
      </button>
      <Window time={time} weather={weather} />
      {frontLayers.map((layer) => (
        <img key={layer.id} className="layer" src={layer.src} alt="" style={toStyle(layer)} />
      ))}
      <Atmosphere time={time} weather={weather} lightOn={lightOn} />
      <img className="layer" src={WALLPAPER} alt="" style={toStyle(screenArea)} />
      {selected !== null && (
        <div className="previews">
          {seen.map((i) => (
            <img
              key={items[i].id}
              className={i === selected ? 'layer preview active' : 'layer preview'}
              src={items[i].preview}
              alt=""
              style={toStyle(items[i].area)}
            />
          ))}
        </div>
      )}
      <MonitorGlow time={time} />
    </div>
  );
}

export default Room;