import './Window.css';
import { viewArea, frameArea, glassArea, stripWidths, TILE_SIZE } from '../data/scene';
import { toStyle } from '../utils/toStyle';

const DIR = '/sprites/window/';

/**
 * Converts a width in art pixels to a percentage of the glass width.
 * @param {number} px - Width in art pixels.
 * @returns {string} CSS percentage.
 */
function glassPercent(px) {
  return `${(px / glassArea.w) * 100}%`;
}

/**
 * The window view: sky, clouds, mountains, weather effects and frame.
 * @param {object} props
 * @param {'day' | 'sunset' | 'night'} props.time - Time of day.
 * @param {'clear' | 'cloudy' | 'covered' | 'rainy' | 'snowy' | 'storm' | 'fog'} props.weather - Current weather.
 */
function Window({ time, weather }) {
  const isGray = weather !== 'clear' && weather !== 'cloudy';
  const isRain = weather === 'rainy' || weather === 'storm';
  const sky = isGray ? 'gray' : 'clear';

  return (
    <>
      <img className="layer" src={`${DIR}sky_${time}_${sky}.png`} alt="" style={toStyle(viewArea)} />

      <div className="glass" style={toStyle(glassArea)}>
        {weather === 'cloudy' && (
          <>
            <img className="strip" src={`${DIR}clouds_${time}_small.png`} alt="" style={{ width: glassPercent(stripWidths.small) }} />
            <img className="strip" src={`${DIR}clouds_${time}_big.png`} alt="" style={{ width: glassPercent(stripWidths.big) }} />
          </>
        )}
        {isGray && (
          <img className="strip" src={`${DIR}clouds_${time}_covered.png`} alt="" style={{ width: glassPercent(stripWidths.covered) }} />
        )}
      </div>

      <img className="layer" src={`${DIR}mountain_${time}_${sky}.png`} alt="" style={toStyle(viewArea)} />

      <div className="glass" style={toStyle(glassArea)}>
        {weather === 'fog' && (
          <img className="strip fog" src={`${DIR}fog_${time}.png`} alt="" style={{ width: glassPercent(stripWidths.fog) }} />
        )}
        {isRain && (
          <div className="tiles" style={{ backgroundImage: `url(${DIR}rain_a.png)`, backgroundSize: `${glassPercent(TILE_SIZE)} auto` }} />
        )}
        {weather === 'snowy' && (
          <div className="tiles" style={{ backgroundImage: `url(${DIR}snow_a.png)`, backgroundSize: `${glassPercent(TILE_SIZE)} auto` }} />
        )}
      </div>

      <img className="layer" src={`${DIR}window_frame.png`} alt="" style={toStyle(frameArea)} />
    </>
  );
}

export default Window;