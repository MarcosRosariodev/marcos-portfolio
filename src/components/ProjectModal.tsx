import { useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import type { Project } from '../data/portfolioData';
import './ProjectModal.css';

interface ProjectModalProps {
  project: Project;
  onClose: () => void;
}

function ProjectModal({ project, onClose }: ProjectModalProps) {
  const { t, language } = useLanguage();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  const isLocalVideoFile = /\.(mp4|webm|mov)$/i.test(project.videoUrl ?? '');

  const formattedDate = project.date
    ? new Date(project.date).toLocaleDateString(language === 'pt' ? 'pt-BR' : 'en-US', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : null;

  return (
    <div className="project-modal__overlay" onClick={onClose}>
      <div className="project-modal" onClick={(event) => event.stopPropagation()}>
        <div className="top">
          <div className="video">
            {project.videoUrl ? (
              isLocalVideoFile ? (
                <video src={project.videoUrl} controls />
              ) : (
                <iframe
                  src={project.videoUrl}
                  title={project.title}
                  allow="autoplay; fullscreen; picture-in-picture"
                  allowFullScreen
                />
              )
            ) : project.imageUrl ? (
              <img src={project.imageUrl} alt={project.title} />
            ) : (
              <div className="video__placeholder">{t.videoComingSoon}</div>
            )}
          </div>

          <div className="info">
            <div className="title">
              <h2>{project.title}</h2>
              <button
                type="button"
                className="close-btn"
                onClick={onClose}
                aria-label={t.closeModal}
              >
                ✕
              </button>
            </div>

            <p>{project.description[language]}</p>

            {formattedDate && <span className="date">{formattedDate}</span>}
          </div>
        </div>

        <div className="links">
          <a href={project.url} target="_blank" rel="noopener noreferrer">
            {project.urlLabel === 'site' ? t.accessSite : t.accessProject}
          </a>
          {project.siteUrl && (
            <a href={project.siteUrl} target="_blank" rel="noopener noreferrer">
              {t.accessSite}
            </a>
          )}
          {project.repoUrl && (
            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer">
              {t.accessRepository}
            </a>
          )}
          {project.appUrl && (
            <a href={project.appUrl} target="_blank" rel="noopener noreferrer">
              {t.accessApp}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProjectModal;
