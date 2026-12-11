import './Room.css';
import { toStyle } from '../utils/toStyle';
import Window from './Window';
import Atmosphere, { MonitorGlow } from './Atmosphere';
import { backLayers, frontLayers, screenArea, WALLPAPER } from '../data/scene';

/**
 * The pixel art room: stacks the static layers and shows the current screen preview.
 * @param {object} props
 * @param {string} props.preview - Path of the image shown on the monitor screen.
 * @param {'day' | 'sunset' | 'night'} props.time - Time of day, passed to the window.
 * @param {'clear' | 'cloudy' | 'covered' | 'rainy' | 'snowy' | 'storm' | 'fog'} props.weather - Current weather, passed to the window.
 */
function Room({ preview, time, weather }) {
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
      <img key={preview} className="layer screen-preview" src={preview} alt="" style={toStyle(screenArea)} />
      <MonitorGlow time={time} />
    </div>
  );
}

export default Room;