import { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { projects } from '../data/portfolioData';
import type { Project } from '../data/portfolioData';
import ProjectModal from './ProjectModal';
import './Projects.css';

function Projects() {
  const { t, language } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section className="projects">
      <h2 className="projects__title">{t.projectsTitle}</h2>

      <div className="projects__grid">
        {projects.map((project) => (
          <button
            key={project.id}
            type="button"
            className="project-card"
            onClick={() => setSelectedProject(project)}
          >
            <h3 className="project-card__title">{project.title}</h3>
            <div className="project-card__tags">
              {project.tags.map((tag) => (
                <span key={tag} className="project-card__tag">
                  {tag}
                </span>
              ))}
            </div>
            <p className="project-card__description">{project.description[language]}</p>
          </button>
        ))}
      </div>

      <a
        className="projects__view-all"
        href="https://github.com/MarcosRosariodev"
        target="_blank"
        rel="noopener noreferrer"
      >
        {t.viewAllProjects}
      </a>

      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
    </section>
  );
}

export default Projects;
