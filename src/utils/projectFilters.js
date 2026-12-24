/** Names shown for each kind of project. */
export const PROJECT_TYPES = {
  web: 'Web',
  mobile: 'Mobile',
  desktop: 'Desktop',
  game: 'Game',
  backend: 'Backend',
};

/** No filter selected: every project is shown. */
export const NO_FILTERS = { years: [], languages: [], types: [] };

/**
 * Counts how many filters are selected.
 * @param {{ years: number[], languages: string[], types: string[] }} filters - Selected filters.
 * @returns {number} How many are on.
 */
export function countFilters(filters) {
  return filters.years.length + filters.languages.length + filters.types.length;
}

/**
 * Checks whether a project fits the filters and the search text.
 * Inside a group any value can match; every group must match.
 * @param {object} project - A project from data/projects.js.
 * @param {{ years: number[], languages: string[], types: string[] }} filters - Selected filters.
 * @param {string} query - Text typed in the search box.
 * @returns {boolean} Whether to show the project.
 */
export function matchesFilters(project, filters, query) {
  const text = [project.title, project.stack, ...project.description].join(' ').toLowerCase();
  const search = query.trim().toLowerCase();

  return (
    (filters.years.length === 0 || filters.years.includes(project.year)) &&
    (filters.languages.length === 0 || project.languages.some((l) => filters.languages.includes(l))) &&
    (filters.types.length === 0 || filters.types.includes(project.type)) &&
    (search === '' || text.includes(search))
  );
}