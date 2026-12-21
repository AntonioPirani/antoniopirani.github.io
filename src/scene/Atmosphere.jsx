import './Atmosphere.css';
import { sceneArea } from '../data/scene';
import { toStyle } from '../utils/toStyle';

const DIR = '/sprites/window/effects/';
const TIMES = ['day', 'sunset', 'night'];

/**
 * Builds the style of one effect layer: full-scene position, visible or not.
 * @param {boolean} visible - Whether the layer should be shown.
 * @returns {object} Inline style.
 */
function effectStyle(visible) {
  return { ...toStyle(sceneArea), opacity: visible ? 1 : 0 };
}

/**
 * Light from the monitor spreading onto the desk at night, only while it's on.
 * @param {object} props
 * @param {'day' | 'sunset' | 'night'} props.time - Time of day.
 * @param {boolean} props.monitorOn - Whether the monitor is switched on.
 */
export function MonitorGlow({ time, monitorOn }) {
  return (
    <img
      className="effect blend-screen"
      src={`${DIR}glow_monitor.png`}
      alt=""
      style={effectStyle(time === 'night' && monitorOn)}
    />
  );
}

/**
 * Room lighting: darkens and tints the room, and adds sun or moon light.
 * Goes under the monitor screen, so the screen stays bright.
 * All layers are always present; switching fades them in and out.
 * @param {object} props
 * @param {'day' | 'sunset' | 'night'} props.time - Time of day.
 * @param {string} props.weather - Current weather.
 * @param {boolean} props.lightOn - Whether the ceiling light is on.
 */
function Atmosphere({ time, weather, lightOn }) {
  const isGray = weather !== 'clear' && weather !== 'cloudy';

  return (
    <>
      {TIMES.map((t) => (
        <img key={`dark_${t}`} className="effect blend-multiply" src={`${DIR}dark_${t}.png`} alt="" style={effectStyle(time === t)} />
      ))}
      <img className="effect blend-multiply" src={`${DIR}filter_covered.png`} alt="" style={effectStyle(isGray)} />
      {TIMES.map((t) => (
        <img key={`light_${t}`} className="effect blend-screen" src={`${DIR}light_${t}.png`} alt="" style={effectStyle(time === t && !isGray)} />
      ))}
      <img className="effect blend-screen lamp" src={`${DIR}light_lamp.png`} alt="" style={effectStyle(lightOn)} />
    </>
  );
}

export default Atmosphere;