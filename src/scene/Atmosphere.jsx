import './Atmosphere.css';
import { sceneArea } from '../data/scene';
import { toStyle } from '../utils/toStyle';

const DIR = '/sprites/window/lighting/';
const TIMES = ['day', 'sunset', 'night'];

/**
 * Builds the style of one lighting layer: full-scene position, visible or not.
 * Hidden layers are fully skipped by the browser once faded out.
 * @param {boolean} visible - Whether the layer should be shown.
 * @returns {object} Inline style.
 */
function effectStyle(visible, strength = 1) {
  return {
    ...toStyle(sceneArea),
    opacity: visible ? strength : 0,
    visibility: visible ? 'visible' : 'hidden',
  };
}

/**
 * Room lighting: darkens and tints the room, and adds sun, moon and lamp light.
 * Every layer is a normal semi-transparent image (no blend modes), one per time of day.
 * Goes under the monitor screen, so the screen stays bright.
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
        <img key={`dark_${t}`} className="effect" src={`${DIR}dark_${t}.png`} alt="" style={effectStyle(time === t)} />
      ))}
      {TIMES.map((t) => (
        <img key={`covered_${t}`} className="effect" src={`${DIR}covered_${t}.png`} alt="" style={effectStyle(time === t && isGray)} />
      ))}
      {TIMES.map((t) => (
        <img key={`light_${t}`} className="effect" src={`${DIR}light_${t}.png`} alt="" style={effectStyle(time === t && !isGray)} />
      ))}
      {TIMES.map((t) => (
        <img key={`lamp_${t}`} className="effect lamp" src={`${DIR}lamp_${t}.png`} alt="" style={effectStyle(time === t && lightOn, 0.25)} />
      ))}
    </>
  );
}

/**
 * Light from the monitor spreading onto the desk at night, only while it's on.
 * Goes above the screen.
 * @param {object} props
 * @param {'day' | 'sunset' | 'night'} props.time - Time of day.
 * @param {boolean} props.monitorOn - Whether the monitor is switched on.
 */
export function MonitorGlow({ time, monitorOn }) {
  return (
    <img
      className="effect monitor-glow"
      src={`${DIR}glow_monitor.png`}
      alt=""
      style={effectStyle(time === 'night' && monitorOn)}
    />
  );
}

export default Atmosphere;