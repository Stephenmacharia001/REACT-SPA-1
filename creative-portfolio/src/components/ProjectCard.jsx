const FALLBACK_IMAGE =
  'https://unsplash.com';

function ProjectCard({ project, onSelect }) {
  return (
    <article className="project-card" onClick={onSelect} tabIndex={0} role="button">
      <img
        src={project.image}
        alt={project.title}
        className="project-image"
        onError={(e) => {
          e.currentTarget.src = FALLBACK_IMAGE;
        }}
      />
      <div className="project-content">
        <div className="card-meta">
          <span className="project-badge">{project.category}</span>
          {project.client && <span className="client-tag">{project.client}</span>}
        </div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <span className="read-more">View Case Study &rarr;</span>
      </div>
    </article>
  );
}

export default ProjectCard;
