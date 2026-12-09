import ProjectCard from './ProjectCard';

function ProjectList({ projects, onSelectProject }) {
  if (projects.length === 0) {
    return (
      <div className="empty-state">
        <h3>No projects found</h3>
        <p>Try adjusting your search keywords or category filter.</p>
      </div>
    );
  }

  return (
    <div className="project-grid" aria-label="Portfolio Projects">
      {projects.map((project) => (
        <ProjectCard
          key={project.id}
          project={project}
          onSelect={() => onSelectProject(project)}
        />
      ))}
    </div>
  );
}

export default ProjectList;
