import './OptionsPage.css';
import ExplorerWindow from '../explorer/ExplorerWindow';
import { LOCATIONS } from '../../data/location';
import { DEFAULT_SETTINGS } from '../../data/settings';
import { version } from '../../../package.json';

const ICONS = '/sprites/icons/options/';
const WEATHERS = ['live', 'clear', 'cloudy', 'covered', 'rainy', 'snowy', 'storm', 'fog'];
const TIMES = ['live', 'day', 'sunset', 'night'];
const ACHIEVEMENT_SLOTS = 3;
const THEMES = ['light', 'dark', 'auto'];

/**
 * Makes the first letter of a word uppercase, for labels.
 * @param {string} word - The word.
 * @returns {string} The word with a capital first letter.
 */
function capitalize(word) {
  return word[0].toUpperCase() + word.slice(1);
}

/**
 * A row of option buttons with icons, where exactly one is selected.
 * @param {object} props
 * @param {string[]} props.options - The values to choose from; each has an icon named after it.
 * @param {string} props.value - The selected value.
 * @param {(value: string) => void} props.onChange - Called with the clicked value.
 * @param {string} props.label - Name of the group, for screen readers and tooltips.
 */
function OptionButtons({ options, value, onChange, label }) {
  return (
    <div className="option-buttons" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option}
          className={option === value ? 'option-button selected' : 'option-button'}
          onClick={() => onChange(option)}
          aria-pressed={option === value}
          title={`${label}: ${capitalize(option)}`}
        >
          <img src={`${ICONS}${option}.svg`} alt="" width="16" />
          {capitalize(option)}
        </button>
      ))}
    </div>
  );
}

/**
 * A setting with its label and a checkbox right after it.
 * @param {object} props
 * @param {string} props.label - Text of the setting.
 * @param {boolean} props.checked - Whether it's on.
 * @param {(checked: boolean) => void} props.onChange - Called with the new value.
 */
function Toggle({ label, checked, onChange }) {
  return (
    <label className="options-toggle">
      <span>{label}</span>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}

/**
 * The Options page: settings, world settings, achievements and credits.
 * @param {object} props
 * @param {{ id: string, label: string }[]} props.items - Pages for the sidebar.
 * @param {number} props.selected - Index of this page in items.
 * @param {(index: number) => void} props.onNavigate - Switches page.
 * @param {() => void} props.onClose - Closes the explorer.
 * @param {object} props.settings - Current settings.
 * @param {(changes: object) => void} props.onSettingsChange - Changes some settings.
 */
function OptionsPage({ items, selected, onNavigate, onClose, settings, onSettingsChange }) {
  /** Puts weather, time and location back to their defaults. */
  function resetWorld() {
    onSettingsChange({
      weather: DEFAULT_SETTINGS.weather,
      time: DEFAULT_SETTINGS.time,
      location: DEFAULT_SETTINGS.location,
    });
  }

  return (
    <ExplorerWindow
      title="Options"
      path={[{ label: 'Options' }]}
      items={items}
      selected={selected}
      onNavigate={onNavigate}
      onClose={onClose}
    >
      <div className="options">
        <section className="options-section">
          <h2>Settings</h2>
          <Toggle
            label="Reduce motion"
            checked={settings.reduceMotion}
            onChange={(reduceMotion) => onSettingsChange({ reduceMotion })}
          />
          <Toggle
            label="Skip zoom"
            checked={settings.skipZoom}
            onChange={(skipZoom) => onSettingsChange({ skipZoom })}
          />
          <div className="options-field options-theme">
            <p className="options-label">Theme</p>
            <OptionButtons
              label="Theme"
              options={THEMES}
              value={settings.theme}
              onChange={(theme) => onSettingsChange({ theme })}
            />
            {settings.theme === 'auto' && (
              <Toggle
                label="Follow the room's time of day (off: follow your PC)"
                checked={settings.themeFollowsRoom}
                onChange={(themeFollowsRoom) => onSettingsChange({ themeFollowsRoom })}
              />
            )}
          </div>
        </section>

        <section className="options-section">
          <h2>World settings</h2>
          <div className="options-field">
            <p className="options-label">Weather</p>
            <OptionButtons
              label="Weather"
              options={WEATHERS}
              value={settings.weather}
              onChange={(weather) => onSettingsChange({ weather })}
            />
          </div>

          <div className="options-field">
            <p className="options-label">Time of day</p>
            <OptionButtons
              label="Time of day"
              options={TIMES}
              value={settings.time}
              onChange={(time) => onSettingsChange({ time })}
            />
          </div>

          <div className="options-field">
            <label className="options-label" htmlFor="options-location">Location</label>
            <div className="options-select-wrap">
              <img src={`${ICONS}location.svg`} alt="" width="16" />
              <select
                id="options-location"
                className="options-select"
                value={settings.location}
                onChange={(e) => onSettingsChange({ location: e.target.value })}
                title="Choose whose weather the window shows"
              >
                {LOCATIONS.map((location) => (
                  <option key={location.id} value={location.id}>{location.label}</option>
                ))}
              </select>
            </div>
          </div>

          <button
            className="options-reset"
            onClick={resetWorld}
            title="Set weather, time and location back to default"
          >
            <img src={`${ICONS}reset.svg`} alt="" width="16" />
            Reset to default
          </button>
        </section>

        <section className="options-section">
          <h2>Achievements</h2>
          <ul className="achievements">
            {Array.from({ length: ACHIEVEMENT_SLOTS }, (_, i) => (
              <li key={i} className="achievement">
                <span className="achievement-icon" aria-hidden="true">?</span>
                <span>????</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="options-section">
          <h2>Credits</h2>
          <p>
            Weather data by{' '}
            <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" title="Open-Meteo (opens in a new tab)">
              Open-Meteo
            </a>{' '}
            (CC BY 4.0)
          </p>
          <p>Font: Press Start 2P (SIL Open Font License)</p>
          <p>
            Icons:{' '}
            <a href="https://www.svgrepo.com/" target="_blank" rel="noreferrer" title="SVG Repo (opens in a new tab)">
              SVG Repo
            </a>
            {' '}and{' '}
            <a href="https://tabler.io/icons" target="_blank" rel="noreferrer" title="Tabler Icons (opens in a new tab)">
              Tabler Icons
            </a>
          </p>
          <p>Made with React and Vite · Pixel art by Claude Code</p>
          <p>
            <a
              href="https://github.com/AntonioPirani/antoniopirani.github.io"
              target="_blank"
              rel="noreferrer"
              title="Source code (opens in a new tab)"
            >
              Source code on GitHub ↗
            </a>
          </p>
          <p className="options-version">Version {version}</p>
        </section>
      </div>
    </ExplorerWindow>
  );
}

export default OptionsPage;