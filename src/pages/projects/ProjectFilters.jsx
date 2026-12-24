import { PROJECT_TYPES, NO_FILTERS, countFilters } from '../../utils/projectFilters';

/**
 * A group of buttons that can each be on or off.
 * @param {object} props
 * @param {string} props.label - Name of the group.
 * @param {(string | number)[]} props.options - Values to choose from.
 * @param {(string | number)[]} props.selected - Values that are on.
 * @param {(selected: (string | number)[]) => void} props.onChange - Called with the new selection.
 * @param {(value: string | number) => string} [props.format] - Text shown for a value.
 */
function Chips({ label, options, selected, onChange, format = String }) {
  /**
   * Turns one value on or off.
   * @param {string | number} option - The clicked value.
   */
  function toggle(option) {
    onChange(selected.includes(option) ? selected.filter((o) => o !== option) : [...selected, option]);
  }

  return (
    <fieldset className="filter-group">
      <legend>{label}</legend>
      <div className="filter-chips">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            className={selected.includes(option) ? 'filter-chip selected' : 'filter-chip'}
            aria-pressed={selected.includes(option)}
            onClick={() => toggle(option)}
          >
            {format(option)}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/**
 * The filter panel of the Projects page: year, language and type.
 * The choices come from the projects themselves.
 * @param {object} props
 * @param {object[]} props.projects - All projects.
 * @param {{ years: number[], languages: string[], types: string[] }} props.filters - Selected filters.
 * @param {(filters: object) => void} props.onChange - Called with the new filters.
 */
function ProjectFilters({ projects, filters, onChange }) {
  const years = [...new Set(projects.map((p) => p.year))].sort((a, b) => b - a);
  const languages = [...new Set(projects.flatMap((p) => p.languages))].sort();
  const types = Object.keys(PROJECT_TYPES).filter((t) => projects.some((p) => p.type === t));

  return (
    <div className="project-filters">
      <Chips label="Year" options={years} selected={filters.years} onChange={(years) => onChange({ ...filters, years })} />
      <Chips
        label="Language"
        options={languages}
        selected={filters.languages}
        onChange={(languages) => onChange({ ...filters, languages })}
      />
      <Chips
        label="Type"
        options={types}
        selected={filters.types}
        onChange={(types) => onChange({ ...filters, types })}
        format={(type) => PROJECT_TYPES[type]}
      />
      <button
        type="button"
        className="filter-clear"
        onClick={() => onChange(NO_FILTERS)}
        disabled={countFilters(filters) === 0}
      >
        Clear filters
      </button>
    </div>
  );
}

export default ProjectFilters;