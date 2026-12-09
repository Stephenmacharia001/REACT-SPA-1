function ProjectModal({ project, onClose }) {
  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          &times;
        </button>
        <img src={project.image} alt={project.title} className="modal-image" />
        <div className="modal-body">
          <span className="project-badge">{project.category}</span>
          <h2>{project.title}</h2>
          <p className="modal-client">
            <strong>Client:</strong> {project.client || 'Confidential'}
          </p>
          <p className="modal-desc">{project.description}</p>
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
