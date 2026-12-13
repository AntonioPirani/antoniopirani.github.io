import './Room.css';
import { toStyle } from '../utils/toStyle';
import Window from './Window';
import Atmosphere, { MonitorGlow } from './Atmosphere';
import { backLayers, frontLayers, screenArea, WALLPAPER } from '../data/scene';

/**
 * The pixel art room: layers, window, lighting, and the monitor screens.
 * @param {object} props
 * @param {{ id: string, preview: string, area: object }[]} props.items - Menu entries with their screen overlays.
 * @param {number | null} props.selected - Index of the selected entry, or null if none yet.
 * @param {'day' | 'sunset' | 'night'} props.time - Time of day.
 * @param {'clear' | 'cloudy' | 'covered' | 'rainy' | 'snowy' | 'storm' | 'fog'} props.weather - Current weather.
 */
function Room({ items, selected, time, weather }) {
  return (
    <div className="scene">
      {backLayers.map((layer) => (
        <img key={layer.id} className="layer" src={layer.src} alt="" style={toStyle(layer)} />
      ))}
      <Window time={time} weather={weather} />
      {frontLayers.map((layer) => (
        <img key={layer.id} className="layer" src={layer.src} alt="" style={toStyle(layer)} />
      ))}
      <Atmosphere time={time} weather={weather} />
      <img className="layer" src={WALLPAPER} alt="" style={toStyle(screenArea)} />
      {selected !== null && (
        <div className="previews">
          {items.map((item, i) => (
            <img
              key={item.id}
              className={i === selected ? 'layer preview active' : 'layer preview'}
              src={item.preview}
              alt=""
              style={toStyle(item.area)}
            />
          ))}
        </div>
      )}
      <MonitorGlow time={time} />
    </div>
  );
}

export default Room;