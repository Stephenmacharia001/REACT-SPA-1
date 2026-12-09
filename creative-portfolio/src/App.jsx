import { useState, useEffect } from 'react';
import Header from './components/Header';
import ProjectForm from './components/ProjectForm';
import SearchBar from './components/SearchBar';
import ProjectList from './components/ProjectList';
import ProjectModal from './components/ProjectModal';
import './styles/App.css';

const INITIAL_PROJECTS = [
  {
    id: 1,
    title: 'Nairobi Tech Hub Rebrand',
    category: 'Branding',
    client: 'iHub Innovation',
    description: 'Complete visual identity, typography, and digital guidelines for a modern co-working space.',
    image: 'https://unsplash.com',
  },
  {
    id: 2,
    title: 'Savanna E-Commerce App',
    category: 'UI/UX Design',
    client: 'Savanna Crafts Ltd',
    description: 'Mobile-first shopping experience designed for local artisans and sustainable crafts.',
    image: 'https://unsplash.com',
  },
  {
    id: 3,
    title: 'Kilimani Architecture Web',
    category: 'Web Development',
    client: 'Skyline Architects',
    description: 'Interactive portfolio showcase built with React and modern CSS Grid.',
    image: 'https://unsplash.com',
  },
];

function App() {
  const [projects, setProjects] = useState(() => {
    const saved = localStorage.getItem('agency_projects');
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    localStorage.setItem('agency_projects', JSON.stringify(projects));
  }, [projects]);

  const handleAddProject = (newProject) => {
    setProjects((prev) => [{ ...newProject, id: Date.now() }, ...prev]);
  };

  const filteredProjects = projects.filter((project) => {
    const matchesCategory =
      selectedCategory === 'All' || project.category === selectedCategory;
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (project.client && project.client.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <div className="layout-grid">
          <aside className="sidebar">
            <ProjectForm onAddProject={handleAddProject} />
          </aside>

          <section className="portfolio-section">
            <SearchBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
            <ProjectList
              projects={filteredProjects}
              onSelectProject={setActiveProject}
            />
          </section>
        </div>
      </main>

      {activeProject && (
        <ProjectModal
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </div>
  );
}

export default App;
