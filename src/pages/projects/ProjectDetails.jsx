/**
 * Everything about one project: title, stack, status, description, screenshots and links.
 * @param {object} props
 * @param {object} props.project - The project to show.
 */
function ProjectDetails({ project }) {
  const status = project.status === 'completed' ? 'Completed' : `In progress · ${project.progress}%`;

  return (
    <article className="project-details">
      <h1>{project.title}</h1>
      <p className="project-meta">{project.stack} · {project.year} · {status}</p>

      {project.status === 'in-progress' && (
        <div className="project-progress">
          <div style={{ width: `${project.progress}%` }} />
        </div>
      )}

      {project.description.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}

      {project.images?.length > 0 && (
        <div className="project-images">
          {project.images.map((src) => (
            <img key={src} src={src} alt={`Screenshot of ${project.title}`} />
          ))}
        </div>
      )}

      {project.links?.length > 0 && (
        <div className="project-links">
          {project.links.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noreferrer" title={`${link.label} (opens in a new tab)`}>{link.label}</a>
          ))}
        </div>
      )}
    </article>
  );
}

export default ProjectDetails;