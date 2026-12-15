import './DebugPanel.css';

const TIMES = ['day', 'sunset', 'night'];
const WEATHERS = ['clear', 'cloudy', 'covered', 'rainy', 'snowy', 'storm', 'fog'];

/**
 * Development-only panel to switch time and weather by hand.
 * @param {object} props
 * @param {string} props.time - Current time of day.
 * @param {string} props.weather - Current weather.
 * @param {(time: string) => void} props.onTime - Called with the chosen time.
 * @param {(weather: string) => void} props.onWeather - Called with the chosen weather.
 */
function DebugPanel({ time, weather, onTime, onWeather }) {
  return (
    <div className="debug-panel">
      <div>
        {TIMES.map((t) => (
          <button key={t} className={t === time ? 'active' : ''} onClick={() => onTime(t)}>
            {t}
          </button>
        ))}
      </div>
      <div>
        {WEATHERS.map((w) => (
          <button key={w} className={w === weather ? 'active' : ''} onClick={() => onWeather(w)}>
            {w}
          </button>
        ))}
      </div>
    </div>
  );
}

export default DebugPanel;