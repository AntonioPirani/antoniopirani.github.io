import { useState } from 'react';
import './ProjectsPage.css';
import ExplorerWindow from '../explorer/ExplorerWindow';
import ProjectGrid from './ProjectGrid';
import ProjectDetails from './ProjectDetails';
import ProjectFilters from './ProjectFilters';
import { projects } from '../../data/projects';
import { NO_FILTERS, countFilters, matchesFilters } from '../../utils/projectFilters';

/**
 * The Projects page: a folder for each project, and the details of the opened one.
 * Keeps a back/forward history like a real file explorer, and lets visitors
 * search and filter the projects by year, language and type.
 * @param {object} props
 * @param {{ id: string, label: string }[]} props.items - Pages for the sidebar.
 * @param {number} props.selected - Index of this page in items.
 * @param {(index: number) => void} props.onNavigate - Switches to another page.
 * @param {() => void} props.onClose - Closes the explorer.
 */
function ProjectsPage({ items, selected, onNavigate, onClose }) {
  // Each history entry is a project id, or null for the folder list.
  const [history, setHistory] = useState([null]);
  const [position, setPosition] = useState(0);
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState(NO_FILTERS);
  const [filterOpen, setFilterOpen] = useState(false);

  const current = history[position];
  const project = projects.find((p) => p.id === current);
  const shown = projects.filter((p) => matchesFilters(p, filters, query));
  const filterCount = countFilters(filters);

  /**
   * Goes to a location (a project id, or null for the list) and records it in the history.
   * @param {string | null} id - Where to go.
   */
  function goTo(id) {
    if (id === current) return;
    const next = [...history.slice(0, position + 1), id];
    setHistory(next);
    setPosition(next.length - 1);
  }

  /**
   * Changes the search text that filters the list.
   * @param {string} value - The new text.
   */
  function search(value) {
    setQuery(value);
  }

  /**
   * Changes the filters and goes back to the list, where the results are.
   * @param {{ years: number[], languages: string[], types: string[] }} next - The new filters.
   */
  function changeFilters(next) {
    setFilters(next);
    goTo(null);
  }

  /** Removes the search text and every filter. */
  function clearAll() {
    setQuery('');
    setFilters(NO_FILTERS);
  }

  const path = project
    ? [{ label: 'Projects', onClick: () => goTo(null) }, { label: project.title }]
    : [{ label: 'Projects' }];

  return (
    <ExplorerWindow
      title="My projects"
      path={path}
      items={items}
      selected={selected}
      onNavigate={(i) => (i === selected ? goTo(null) : onNavigate(i))}
      onClose={onClose}
      onBack={position > 0 ? () => setPosition(position - 1) : undefined}
      onForward={position < history.length - 1 ? () => setPosition(position + 1) : undefined}
      onUp={project ? () => goTo(null) : undefined}
      contentKey={current ?? 'list'}
      search={project ? undefined : { value: query, onChange: search }}
      filter={{
        open: filterOpen,
        count: filterCount,
        onToggle: setFilterOpen,
        panel: <ProjectFilters projects={projects} filters={filters} onChange={changeFilters} />,
      }}
    >
      {project ? (
        <ProjectDetails project={project} />
      ) : (
        <>
          {(filterCount > 0 || query) && (
            <p className="project-results">
              Showing {shown.length} of {projects.length} projects
              <button type="button" className="filter-clear" onClick={clearAll}>Clear</button>
            </p>
          )}
          {shown.length > 0 ? (
            <ProjectGrid projects={shown} onOpen={goTo} />
          ) : (
            <p className="project-empty">No projects match. Try removing a filter.</p>
          )}
        </>
      )}
    </ExplorerWindow>
  );
}

export default ProjectsPage;