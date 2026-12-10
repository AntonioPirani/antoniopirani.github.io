import './Window.css';
import { viewArea, frameArea, glassArea, stripWidths, TILE_SIZE } from '../data/scene';
import { toStyle } from '../utils/toStyle';
import { useState, useEffect } from 'react';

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
 * A horizontal strip (clouds, fog) that slides left in an endless loop.
 * Two copies sit side by side so the loop has no visible jump.
 * @param {object} props
 * @param {string} props.src - Path of the strip image.
 * @param {number} props.width - Width of the strip in art pixels.
 * @param {number} props.duration - Seconds for one full loop. Bigger = slower.
 * @param {string} [props.className] - Extra class, e.g. 'fog'.
 */
function Strip({ src, width, duration, className = '' }) {
  return (
    <div
      className={`strip-track ${className}`}
      style={{
        width: glassPercent(width * 2),
        animationDuration: `${duration}s`,
        animationTimingFunction: `steps(${width})`,
      }}
    >
      <img src={src} alt="" />
      <img src={src} alt="" />
    </div>
  );
}

/**
 * A repeating tile pattern (rain, snow) that moves in an endless loop.
 * @param {object} props
 * @param {string} props.src - Path of the tile image.
 * @param {number} props.duration - Seconds for one loop. Bigger = slower.
 * @param {number} props.dx - Tiles moved sideways per loop (negative = left).
 * @param {number} props.dy - Tiles moved down per loop.
 */
function Tiles({ src, duration, dx, dy }) {
  return (
    <div
      className="tiles"
      style={{
        backgroundImage: `url(${src})`,
        '--tile': `${(TILE_SIZE / glassArea.w) * 100}cqw`,
        '--dx': dx,
        '--dy': dy,
        animationDuration: `${duration}s`,
        animationTimingFunction: `steps(${TILE_SIZE * dy})`,
      }}
    />
  );
}

/**
 * Storm lightning: every few seconds, a flash and a bolt from a random sprite sheet.
 * Each sheet is one row of 10 frames, each as big as the glass.
 */
function Lightning() {
  const [strike, setStrike] = useState(null);

  useEffect(() => {
    let timer;

    /** Waits a random time, shows a strike, hides it, then repeats. */
    function schedule() {
      const wait = 3000 + Math.random() * 7000; // 3 to 10 seconds
      timer = setTimeout(() => {
        setStrike({
            sheet: Math.random() < 0.5 ? 'a' : 'b',
            x: -35 + Math.random() * 60, // -35% to +25% of the glass width
            flip: Math.random() < 0.5,
        });
        timer = setTimeout(() => {
          setStrike(null);
          schedule();
        }, 600);
      }, wait);
    }

    schedule();
    return () => clearTimeout(timer);
  }, []);

  if (!strike) return null;

  return (
    <>
      <div className="flash" />
      <div
        className="lightning"
        style={{
          backgroundImage: `url(${DIR}lightning_${strike.sheet}.png)`,
          transform: `translateX(${strike.x}%) scaleX(${strike.flip ? -1 : 1})`,
        }}
      />
    </>
  );
}

/**
 * Draws one state of the window: sky, clouds, mountains, weather effects and frame.
 * Needed to smooth change weather and time conditions
 * @param {object} props
 * @param {'day' | 'sunset' | 'night'} props.time - Time of day.
 * @param {'clear' | 'cloudy' | 'covered' | 'rainy' | 'snowy' | 'storm' | 'fog'} props.weather - Current weather.
 */
function WindowView({ time, weather }) {
  const isGray = weather !== 'clear' && weather !== 'cloudy';
  const isRain = weather === 'rainy' || weather === 'storm';
  const sky = isGray ? 'gray' : 'clear';

  return (
    <>
      <img className="layer" src={`${DIR}sky_${time}_${sky}.png`} alt="" style={toStyle(viewArea)} />

      <div className="glass" style={toStyle(glassArea)}>
        {weather === 'cloudy' && (
          <>
            <Strip src={`${DIR}clouds_${time}_small.png`} width={stripWidths.small} duration={210} />
            <Strip src={`${DIR}clouds_${time}_big.png`} width={stripWidths.big} duration={160} />
          </>
        )}
        {isGray && (
          <Strip src={`${DIR}clouds_${time}_covered.png`} width={stripWidths.covered} duration={280} />
        )}
        {weather === 'storm' && <Lightning />}
      </div>

      <img className="layer" src={`${DIR}mountain_${time}_${sky}.png`} alt="" style={toStyle(viewArea)} />

      <div className="glass" style={toStyle(glassArea)}>
        {weather === 'fog' && (
          <Strip src={`${DIR}fog_${time}.png`} width={stripWidths.fog} duration={160} className="fog" />
        )}
        {isRain && (
          <>
            <Tiles src={`${DIR}rain_b.png`} duration={0.9} dx={0} dy={1} />
            <Tiles src={`${DIR}rain_a.png`} duration={0.6} dx={0} dy={1} />
          </>
        )}
        {weather === 'snowy' && (
          <>
            <Tiles src={`${DIR}snow_b.png`} duration={12} dx={-1} dy={2} />
            <Tiles src={`${DIR}snow_a.png`} duration={8} dx={1} dy={2} />
          </>
        )}
      </div>

      <img className="layer" src={`${DIR}window_frame.png`} alt="" style={toStyle(frameArea)} />
      {weather === 'snowy' && (
        <img className="layer" src={`${DIR}snow_sill.png`} alt="" style={toStyle(frameArea)} />
      )}
    </>
  );
}

/**
 * The window. When the time or the weather changes, the new view fades in
 * over the old one.
 * @param {object} props
 * @param {'day' | 'sunset' | 'night'} props.time - Time of day.
 * @param {'clear' | 'cloudy' | 'covered' | 'rainy' | 'snowy' | 'storm' | 'fog'} props.weather - Current weather.
 */
function Window({ time, weather }) {
  const [shown, setShown] = useState({ time, weather });
  const [previous, setPrevious] = useState(null);

  // When the props change, remember the old state so it can stay visible during the fade.
  if (shown.time !== time || shown.weather !== weather) {
    setPrevious(shown);
    setShown({ time, weather });
  }

  // Remove the old state once the fade has finished.
  useEffect(() => {
    if (!previous) return;
    const timer = setTimeout(() => setPrevious(null), 1500);
    return () => clearTimeout(timer);
  }, [previous]);

  return (
    <>
      {previous && (
        <div className="window-state">
          <WindowView time={previous.time} weather={previous.weather} />
        </div>
      )}
      <div key={`${shown.time}_${shown.weather}`} className="window-state fade-in">
        <WindowView time={shown.time} weather={shown.weather} />
      </div>
    </>
  );
}

export default Window;