import React, { useState, useMemo } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import styles from './Projects.module.css';

interface Project {
  title: string;
  technologies: string[];
  description: string;
  docUrl?: string;
  documentationUrl?: string;
  githubUrl?: string;
  imageUrl?: string;
}

interface ProjectsProps {
  className?: string;
}

const Projects: React.FC<ProjectsProps> = ({ className }) => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { siteConfig } = useDocusaurusContext();
  const documentationBaseUrl = (siteConfig.customFields?.documentationBaseUrl as string) || 'https://YOUR_DOCUMENTATION_SERVER/docs/projects';

  const babyToolsThumbnail = useBaseUrl('/svgs/project-thumbnail/Baby-Tools-Shop.svg');
  const truckSignsThumbnail = useBaseUrl('/svgs/project-thumbnail/Truck-Signs-API.svg');
  const ciCdPipelineThumbnail = useBaseUrl('/svgs/project-thumbnail/CI-CD-Pipeline.svg');
  const minecraftThumbnail = useBaseUrl('/svgs/project-thumbnail/Minecraft-Server.svg');
  const wordpressThumbnail = useBaseUrl('/svgs/project-thumbnail/Wordpress-Logo.svg');

  const projects: Project[] = useMemo(() => [
    {
      title: 'Baby Tools',
      technologies: ['Python', 'Shell scripting', 'Yaml'],
      description: 'Eine Sammlung von praktischen Tools und Skripten für die Automatisierung von Entwicklungsaufgaben. Enthält verschiedene Utilities für Dateiverarbeitung, Datenkonvertierung und Workflow-Optimierung.',
      docUrl: '/docs/intro',
      documentationUrl: `${documentationBaseUrl}/baby-tools-shop`,
      githubUrl: 'https://github.com/ttariik/Baby-Tools-Shop/tree/feature/production-enhancements',
      imageUrl: babyToolsThumbnail,
    },
    {
      title: 'Truck Signs API',
      technologies: ['Python', 'CI/CD with GitHub Actions', 'Container'],
      description: 'RESTful API für die Verwaltung von LKW-Beschilderungen. Implementiert mit modernen Best Practices für API-Design, inklusive vollständiger Dokumentation, Rate-Limiting und Containerisierung.',
      docUrl: '/docs/intro',
      documentationUrl: `${documentationBaseUrl}/truck-signs-api`,
      githubUrl: 'https://github.com/ttariik/truck_signs_api/tree/feature/security-and-docker-enhancements',
      imageUrl: truckSignsThumbnail,
    },
    {
      title: 'Juice Shop Meister',
      technologies: ['IT Security', 'Python', 'Shell scripting'],
      description: 'Sicherheitsanalyse und Penetration-Testing-Tool für die OWASP Juice Shop Anwendung. Automatisierte Vulnerability-Scans und Security-Assessment-Reports für Web-Anwendungen.',
      docUrl: '/docs/intro',
      documentationUrl: `${documentationBaseUrl}/juice-shop-master`,
      githubUrl: 'https://github.com/ttariik/Juice-Shop-Master',
      imageUrl: ciCdPipelineThumbnail,
    },
    {
      title: 'Minecraft',
      technologies: ['Yaml', 'Shell scripting', 'IT Security', 'Container'],
      description: 'Infrastructure-as-Code Projekt für die Bereitstellung von Minecraft-Servern. Automatisierte Deployment-Pipelines mit CI/CD, Container-Orchestrierung und Security-Hardening.',
      docUrl: '/docs/intro',
      documentationUrl: `${documentationBaseUrl}/minecraft-server`,
      githubUrl: 'https://github.com/ttariik/Minecraft-server/tree/feature/initial-setup',
      imageUrl: minecraftThumbnail,
    },
    {
      title: 'WordPress hosten',
      technologies: ['Container', 'CI/CD with GitHub Actions', 'Shell scripting'],
      description: 'Containerisierte WordPress-Installation mit automatisiertem Deployment und Backup-Strategien. Optimiert für Performance, Sicherheit und Skalierbarkeit mit modernen DevOps-Praktiken.',
      docUrl: '/docs/intro',
      documentationUrl: `${documentationBaseUrl}/wordpress`,
      githubUrl: 'https://github.com/ttariik/Wordpress/tree/feature/wordpress',
      imageUrl: wordpressThumbnail,
    },
  ], [babyToolsThumbnail, truckSignsThumbnail, ciCdPipelineThumbnail, minecraftThumbnail, wordpressThumbnail]);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
  };

  const handleCloseDetail = () => {
    setSelectedProject(null);
  };

  return (
    <section id="projects" className={`${styles.projects} ${className || ''}`}>
      <div className={styles.container}>
        <h2 className={styles.title}>My project highlights</h2>
        <div className={styles.content}>
          <div className={styles.projectList}>
            <ol className={styles.list}>
              {projects.map((project, index) => (
                <li 
                  key={index} 
                  className={`${styles.listItem} ${selectedProject?.title === project.title ? styles.listItemActive : ''}`}
                  onClick={() => handleProjectClick(project)}
                >
                  <span className={styles.listItemNumber}>{index + 1}</span>
                  <span className={styles.listItemText}>{project.title}</span>
                </li>
              ))}
            </ol>
            <a href="/docs/intro" className={styles.moreLink}>
              → see more projects
            </a>
          </div>
          <div className={styles.detailSection}>
            {selectedProject ? (
              <div 
                key={selectedProject.title}
                className={`${styles.highlightCard} ${styles.highlightCardVisible}`}
              >
                <button 
                  className={styles.closeButton}
                  onClick={handleCloseDetail}
                  aria-label="Close project details"
                >
                  ×
                </button>
                <div className={styles.projectImage}>
                  {selectedProject.imageUrl ? (
                    <img
                      src={selectedProject.imageUrl}
                      alt={selectedProject.title}
                      onError={(e) => {
                        e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="250"%3E%3Crect fill="%232d3748" width="400" height="250"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-size="24" fill="%2394a3b8"%3EProject Image%3C/text%3E%3C/svg%3E';
                      }}
                    />
                  ) : (
                    <div className={styles.placeholderImage}>🟩</div>
                  )}
                </div>
                <h3 className={styles.projectTitle}>{selectedProject.title}</h3>
                <div className={styles.technologies}>
                  {selectedProject.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className={styles.techTag}>
                      {tech}
                    </span>
                  ))}
                </div>
                <p className={styles.projectDescription}>
                  {selectedProject.description}
                </p>
                <div className={styles.projectLinks}>
                  {selectedProject.documentationUrl && (
                    <a
                      href={selectedProject.documentationUrl}
                      className={styles.docButton}
                      target="_blank"
                      rel="noopener noreferrer">
                      Documentation
                    </a>
                  )}
                  {selectedProject.docUrl && !selectedProject.documentationUrl && (
                    <a
                      href={selectedProject.docUrl}
                      className={styles.docButton}
                      target="_self"
                      rel="noopener noreferrer">
                      Documentation
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a
                      href={selectedProject.githubUrl}
                      className={styles.githubButton}
                      target="_blank"
                      rel="noopener noreferrer">
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            ) : (
              <div className={styles.placeholderCard}>
                <div className={styles.placeholderContent}>
                  <div className={styles.placeholderIcon}>👆</div>
                  <p className={styles.placeholderText}>Select a project to view details</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
