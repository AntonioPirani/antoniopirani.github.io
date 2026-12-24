import { useState } from 'react';
import './OptionsPage.css';
import ExplorerWindow from '../explorer/ExplorerWindow';
import { LOCATIONS } from '../../data/location';
import { DEFAULT_SETTINGS } from '../../data/settings';
import { version } from '../../../package.json';
import { ACHIEVEMENTS } from '../../data/achievements';

const ICONS = '/sprites/icons/options/';
const WEATHERS = ['live', 'clear', 'cloudy', 'covered', 'rainy', 'snowy', 'storm', 'fog'];
const TIMES = ['live', 'day', 'sunset', 'night'];
const THEMES = ['light', 'dark', 'auto'];
const BUILD_DATE = import.meta.env.VITE_BUILD_DATE;

/** Tabs at the top of the page, in order. */
const TABS = [
  { id: 'general', label: 'General' },
  { id: 'world', label: 'World' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'about', label: 'About this PC' },
];

/** Keys that work on the start screen and in the pages. */
const SHORTCUTS = [
  { keys: ['↑', '↓'], action: 'Choose a menu entry' },
  { keys: ['Enter'], action: 'Open the chosen entry' },
  { keys: ['Esc'], action: 'Close the page and go back to the room' },
];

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
 * A checkbox with its label and, below it, a short explanation.
 * @param {object} props
 * @param {string} props.label - Name of the setting.
 * @param {string} [props.description] - What the setting does.
 * @param {boolean} props.checked - Whether it's on.
 * @param {(checked: boolean) => void} props.onChange - Called with the new value.
 * @param {boolean} [props.disabled] - Greys it out and blocks clicks
 */
function Toggle({ label, description, checked, onChange, disabled = false }) {
  return (
    <label className="options-toggle">
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange(e.target.checked)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            onChange(!checked); // Enter works like Space
          }
        }}
      />
      <span>{label}</span>
      {description && <span className="options-hint">{description}</span>}
    </label>
  );
}

/**
 * One setting: a small title, an optional explanation, then its controls.
 * @param {object} props
 * @param {string} props.label - Title of the setting.
 * @param {string} [props.hint] - What the setting does.
 * @param {string} [props.htmlFor] - Id of the input the title belongs to, if any.
 * @param {React.ReactNode} props.children - The controls.
 */
function Field({ label, hint, htmlFor, children }) {
  return (
    <div className="options-field">
      {htmlFor ? (
        <label className="options-label" htmlFor={htmlFor}>{label}</label>
      ) : (
        <p className="options-label">{label}</p>
      )}
      {hint && <p className="options-hint">{hint}</p>}
      {children}
    </div>
  );
}

/**
 * General tab: theme and motion on the left, keyboard shortcuts on the right.
 * @param {object} props
 * @param {object} props.settings - Current settings.
 * @param {(changes: object) => void} props.onSettingsChange - Changes some settings.
 */
function GeneralTab({ settings, onSettingsChange }) {
  return (
    <div className="options-columns">
      <div>
        <Field label="Theme">
          <OptionButtons
            label="Theme"
            options={THEMES}
            value={settings.theme}
            onChange={(theme) => onSettingsChange({ theme })}
          />
          <Toggle
            label="Follow the room"
            description="On: follows the room's time of day. Off: follows your PC's setting. Only for Auto."
            checked={settings.themeFollowsRoom}
            disabled={settings.theme !== 'auto'}
            onChange={(themeFollowsRoom) => onSettingsChange({ themeFollowsRoom })}
          />
        </Field>

        <Field label="Motion">
          <Toggle
            label="Reduce motion"
            description="Stops rain, snow, clouds and lightning, and makes the zoom instant."
            checked={settings.reduceMotion}
            onChange={(reduceMotion) => onSettingsChange({ reduceMotion })}
          />
          <Toggle
            label="Skip zoom"
            description="The camera jumps straight to the page instead of flying to the monitor."
            checked={settings.skipZoom}
            onChange={(skipZoom) => onSettingsChange({ skipZoom })}
          />
        </Field>
        <Field label="Performance">
          <Toggle
            label="Light effects"
            description="Fewer layers and no fades in the room. Try it if the page stutters."
            checked={settings.lightEffects}
            onChange={(lightEffects) => onSettingsChange({ lightEffects })}
          />
        </Field>
      </div>

      <aside className="options-card">
        <h3>Keyboard shortcuts</h3>
        <dl className="shortcuts">
          {SHORTCUTS.map((shortcut) => (
            <div key={shortcut.action} className="shortcut">
              <dt>
                {shortcut.keys.map((key) => <kbd key={key}>{key}</kbd>)}
              </dt>
              <dd>{shortcut.action}</dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
}

/**
 * One line saying whether the real weather arrived, and what it is.
 * @param {object} props
 * @param {object} props.live - Last weather from the service (see App).
 * @param {string} props.locationLabel - Name of the chosen location.
 */
function LiveStatus({ live, locationLabel }) {
  if (live.loading) {
    return <p className="live-status loading">Loading the weather for {locationLabel}…</p>;
  }
  if (live.error) {
    return (
      <p className="live-status error">
        Couldn't reach Open-Meteo. The room keeps the last weather it got.
      </p>
    );
  }

  const updated = live.updatedAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hourCycle: 'h23', });
  return (
    <p className="live-status ok">
      <span>
        {locationLabel}: {capitalize(live.weather)}, {live.temperature} °C, {capitalize(live.time)}
      </span>
      <span className="options-hint">Updated at {updated}</span>
    </p>
  );
}

/**
 * World tab: weather, time of day and location on the left, what "Live" means on the right.
 * @param {object} props
 * @param {object} props.settings - Current settings.
 * @param {(changes: object) => void} props.onSettingsChange - Changes some settings.
 * @param {object} props.live - Last weather from the service.
 */
function WorldTab({ settings, onSettingsChange, live }) {
  const location = LOCATIONS.find((l) => l.id === settings.location) || LOCATIONS[0];
  /** Puts weather, time and location back to their defaults. */
  function resetWorld() {
    onSettingsChange({
      weather: DEFAULT_SETTINGS.weather,
      time: DEFAULT_SETTINGS.time,
      location: DEFAULT_SETTINGS.location,
    });
  }

  return (
    <div className="options-columns">
      <div>
        <Field label="Weather" hint="What the window shows outside.">
          <OptionButtons
            label="Weather"
            options={WEATHERS}
            value={settings.weather}
            onChange={(weather) => onSettingsChange({ weather })}
          />
        </Field>

        <Field label="Time of day" hint="Changes the sky and the light in the room.">
          <OptionButtons
            label="Time of day"
            options={TIMES}
            value={settings.time}
            onChange={(time) => onSettingsChange({ time })}
          />
        </Field>

        <Field label="Location" hint="Whose real weather and time Live uses." htmlFor="options-location">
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
        </Field>

        <button
          className="options-reset"
          onClick={resetWorld}
          title="Set weather, time and location back to default"
        >
          <img src={`${ICONS}reset.svg`} alt="" width="16" />
          Reset to default
        </button>
      </div>

      <aside className="options-card">
        <h3>What is Live?</h3>
        <p>
          With <strong>Live</strong>, the room shows the real weather and time of day at the chosen
          location, updated every 15 minutes.
        </p>
        <LiveStatus live={live} locationLabel={location.label} />
      </aside>
    </div>
  );
}

/**
 * Achievements tab: every achievement, greyed out until it's unlocked.
 * The secret one stays hidden until it's unlocked.
 * @param {object} props
 * @param {string[]} props.unlocked - Ids of the unlocked achievements.
 */
function AchievementsTab({ unlocked }) {
  const regular = ACHIEVEMENTS.filter((a) => !a.secret);
  const regularDone = regular.filter((a) => unlocked.includes(a.id)).length;

  return (
    <>
      <p className="options-hint">
        {regularDone} of {regular.length} unlocked
      </p>
      <ul className="achievements">
        {ACHIEVEMENTS.map((achievement) => {
          const done = unlocked.includes(achievement.id);
          const hidden = achievement.secret && !done;
          const className = ['achievement', done && 'unlocked', achievement.secret && 'secret']
            .filter(Boolean)
            .join(' ');

          return (
            <li key={achievement.id} className={className}>
              <span className="achievement-icon">
                {hidden ? '?' : <img src={achievement.icon} alt="" width="20" />}
              </span>
              <strong>{hidden ? 'Secret' : achievement.label}</strong>
              <span className="options-hint">
                {hidden ? '???' : achievement.description}
              </span>
            </li>
          );
        })}
      </ul>
    </>
  );
}

/** About this PC tab: system information on the left, credits on the right. */
function AboutTab() {
  return (
    <div className="options-columns">
      <div>
        <h3 className="options-subtitle">Portfolio OS</h3>
        <dl className="system-info">
          <dt>Owner</dt>
          <dd>Antonio Pirani</dd>
          <dt>Version</dt>
          <dd>{version}</dd>
          {BUILD_DATE && (
            <>
              <dt>Last update</dt>
              <dd>{BUILD_DATE}</dd>
            </>
          )}
          <dt>Built with</dt>
          <dd>
            <img src="/sprites/icons/react.svg" alt="" /> React
            <img src="/sprites/icons/vite.svg" alt="" /> Vite
          </dd>
          <dt>Source code</dt>
          <dd>
            <a
              href="https://github.com/AntonioPirani/antoniopirani.github.io"
              target="_blank"
              rel="noreferrer"
              title="Source code (opens in a new tab)"
            >
              GitHub ↗
            </a>
          </dd>
        </dl>
      </div>

      <aside className="options-card">
        <h3>Credits</h3>
        <ul className="credits">
          <li>
            Weather data by{' '}
            <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" title="Open-Meteo (opens in a new tab)">
              Open-Meteo
            </a>{' '}
            (CC BY 4.0)
          </li>
          <li>Font: Press Start 2P (SIL Open Font License)</li>
          <li>
            Icons:{' '}
            <a href="https://www.svgrepo.com/" target="_blank" rel="noreferrer" title="SVG Repo (opens in a new tab)">
              SVG Repo
            </a>
            {' '}and{' '}
            <a href="https://tabler.io/icons" target="_blank" rel="noreferrer" title="Tabler Icons (opens in a new tab)">
              Tabler Icons
            </a>
          </li>
          <li>Pixel art by Claude Code</li>
        </ul>
      </aside>
    </div>
  );
}

/**
 * The Options page, split into tabs: General, World, Achievements, About this PC.
 * Every tab stays in the page (the closed ones are hidden), so "Find in page"
 * can find text in all of them and mark the tabs that contain it.
 * @param {object} props
 * @param {{ id: string, label: string }[]} props.items - Pages for the sidebar.
 * @param {number} props.selected - Index of this page in items.
 * @param {(index: number) => void} props.onNavigate - Switches page.
 * @param {() => void} props.onClose - Closes the explorer.
 * @param {object} props.settings - Current settings.
 * @param {(changes: object) => void} props.onSettingsChange - Changes some settings.
 * @param {object} props.live - Last weather from the service.
 * @param {string[]} props.unlocked - Ids of the unlocked achievements.
 */
function OptionsPage({ items, selected, onNavigate, onClose, settings, onSettingsChange, live, unlocked }) {
  const [tab, setTab] = useState('general');
  const [findCounts, setFindCounts] = useState({});
  const current = TABS.find((t) => t.id === tab);
  const goHome = tab !== 'general' ? () => setTab('general') : undefined;

  const panels = {
    general: <GeneralTab settings={settings} onSettingsChange={onSettingsChange} />,
    world: <WorldTab settings={settings} onSettingsChange={onSettingsChange} live={live} />,
    achievements: <AchievementsTab unlocked={unlocked} />,
    about: <AboutTab />,
  };

  /**
   * Opens a tab from its button and scrolls back to the top.
   * @param {string} id - The tab to open.
   * @param {React.MouseEvent} e - The click.
   */
  function selectTab(id, e) {
    setTab(id);
    e.currentTarget.closest('.explorer-content').scrollTop = 0;
  }

  return (
    <ExplorerWindow
      title="Options"
      path={[{ label: 'Options', onClick: goHome }, { label: current.label }]}
      items={items}
      selected={selected}
      onNavigate={onNavigate}
      onClose={onClose}
      onUp={goHome}
      onFindChange={setFindCounts}
      onFindSection={setTab}
    >
      <div className="options">
        <div className="options-tabs" role="tablist" aria-label="Options sections">
          {TABS.map((t) => {
            const matches = findCounts[t.id] ?? 0;
            const className = ['options-tab', t.id === tab && 'active', matches > 0 && 'has-matches']
              .filter(Boolean)
              .join(' ');

            return (
              <button
                key={t.id}
                id={`options-tab-${t.id}`}
                role="tab"
                aria-selected={t.id === tab}
                aria-controls={`options-panel-${t.id}`}
                className={className}
                onClick={(e) => selectTab(t.id, e)}
              >
                {t.label}
                {matches > 0 && (
                  <span className="options-tab-count" aria-label={`${matches} matches`}>{matches}</span>
                )}
              </button>
            );
          })}
        </div>

        {TABS.map((t) => (
          <div
            key={t.id}
            id={`options-panel-${t.id}`}
            role="tabpanel"
            aria-labelledby={`options-tab-${t.id}`}
            hidden={t.id !== tab}
            data-find-section={t.id}
          >
            {panels[t.id]}
          </div>
        ))}
      </div>
    </ExplorerWindow>
  );
}

export default OptionsPage;