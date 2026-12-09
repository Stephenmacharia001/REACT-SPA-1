import { useState } from 'react';

const FALLBACK_IMAGE =
  'https://unsplash.com';

function ProjectForm({ onAddProject }) {
  const [title, setTitle] = useState('');
  const [client, setClient] = useState('');
  const [category, setCategory] = useState('Web Development');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    onAddProject({
      title: title.trim(),
      client: client.trim() || 'Internal Agency',
      category,
      description: description.trim(),
      image: image.trim() || FALLBACK_IMAGE,
    });

    setTitle('');
    setClient('');
    setCategory('Web Development');
    setDescription('');
    setImage('');
  };

  return (
    <form className="project-form" onSubmit={handleSubmit} aria-label="Add Project Form">
      <h2>Add New Project</h2>

      <div className="form-group">
        <label htmlFor="project-title">Project Title *</label>
        <input
          id="project-title"
          type="text"
          placeholder="e.g., FinTech Dashboard"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="project-client">Client Name</label>
        <input
          id="project-client"
          type="text"
          placeholder="e.g., Acme Corp"
          value={client}
          onChange={(e) => setClient(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="project-category">Category</label>
        <select
          id="project-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Web Development">Web Development</option>
          <option value="UI/UX Design">UI/UX Design</option>
          <option value="Branding">Branding</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="project-image">Image URL (Optional)</label>
        <input
          id="project-image"
          type="url"
          placeholder="https://unsplash.com..."
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
      </div>

      <div className="form-group">
        <label htmlFor="project-desc">Description *</label>
        <textarea
          id="project-desc"
          rows="3"
          placeholder="Project goals, deliverables, and impact..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      <button type="submit" className="btn-primary">
        Publish Project
      </button>
    </form>
  );
}

export default ProjectForm;
