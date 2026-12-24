/**
 * Everything about one project: title, year, technologies, description,
 * highlights, screenshots and links.
 * @param {object} props
 * @param {object} props.project - The project to show.
 */
function ProjectDetails({ project }) {
  return (
    <article className="project-details">
      <header className="project-header">
        <h1>{project.title}</h1>
        <p className="project-meta">{project.year}</p>
        <ul className="project-tags" aria-label="Technologies">
          {project.stack.split(' · ').map((tech) => (
            <li key={tech}>{tech}</li>
          ))}
        </ul>
      </header>

      {project.description.map((paragraph, i) => (
        <p key={i}>{paragraph}</p>
      ))}

      {project.highlights?.length > 0 && (
        <>
          <h2>Highlights</h2>
          <ul className="project-highlights">
            {project.highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      )}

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
            <a key={link.url} href={link.url} target="_blank" rel="noreferrer" title={`${link.label} (opens in a new tab)`}>
              {link.label} ↗
            </a>
          ))}
        </div>
      )}
    </article>
  );
}

export default ProjectDetails;