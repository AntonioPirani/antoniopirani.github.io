import { useState } from 'react';
import './ProjectsPage.css';
import ExplorerWindow from '../explorer/ExplorerWindow';
import ProjectGrid from './ProjectGrid';
import ProjectDetails from './ProjectDetails';
import { projects } from '../../data/projects';

/**
 * The Projects page: a folder for each project, and the details of the opened one.
 * Keeps a back/forward history like a real file explorer.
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

  const current = history[position];
  const project = projects.find((p) => p.id === current);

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
    >
      {project ? <ProjectDetails project={project} /> : <ProjectGrid projects={projects} onOpen={goTo} />}
    </ExplorerWindow>
  );
}

export default ProjectsPage;