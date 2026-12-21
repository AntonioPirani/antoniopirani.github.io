const DEFAULT_ICON = '/sprites/icons/folder.svg';

/**
 * The list of projects as folder icons, each with an optional small badge.
 * @param {object} props
 * @param {object[]} props.projects - Projects to show.
 * @param {(id: string) => void} props.onOpen - Called with a project's id when its folder is clicked.
 */
function ProjectGrid({ projects, onOpen }) {
  return (
    <div className="project-grid">
      {projects.map((project) => (
        <button key={project.id} className="project-folder" onClick={() => onOpen(project.id)} title={`Open ${project.title}`}>
          <span className="project-icon-wrap">
            <img className="project-icon" src={project.icon || DEFAULT_ICON} alt="" />
            {project.badge && <img className="project-badge" src={project.badge} alt="" />}
          </span>
          <span className="project-title">{project.title}</span>
          <span className="project-stack">{project.stack}</span>
        </button>
      ))}
    </div>
  );
}

export default ProjectGrid;