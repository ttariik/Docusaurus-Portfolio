import React from 'react';
import styles from './Projects.module.css';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;
  docUrl?: string;
}

interface ProjectsProps {
  className?: string;
}

const Projects: React.FC<ProjectsProps> = ({ className }) => {
  const projects: Project[] = [
    {
      title: 'Docusaurus Blog',
      description: 'A developer blog built with Docusaurus, featuring project documentation and technical articles.',
      technologies: ['Docusaurus', 'React', 'TypeScript', 'GitHub Pages'],
      docUrl: '/docs/intro',
      githubUrl: 'https://github.com/YOUR_USERNAME/dev-blog-template',
    },
    {
      title: 'Portfolio Website',
      description: 'This responsive portfolio website showcasing skills, projects, and blog integration.',
      technologies: ['React', 'Docusaurus', 'CSS Modules', 'TypeScript'],
      githubUrl: 'https://github.com/YOUR_USERNAME/Docusaurus-Portfolio',
    },
  ];

  return (
    <section id="projects" className={`${styles.projects} ${className || ''}`}>
      <div className={styles.container}>
        <h2 className={styles.title}>Featured Projects</h2>
        <p className={styles.subtitle}>
          A selection of projects demonstrating my skills and experience
        </p>
        <div className={styles.projectsGrid}>
          {projects.map((project, index) => (
            <div key={index} className={styles.projectCard}>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectDescription}>{project.description}</p>
              <div className={styles.technologies}>
                {project.technologies.map((tech, techIndex) => (
                  <span key={techIndex} className={styles.techTag}>
                    {tech}
                  </span>
                ))}
              </div>
              <div className={styles.projectLinks}>
                {project.docUrl && (
                  <a
                    href={project.docUrl}
                    className={styles.link}
                    target="_self"
                    rel="noopener noreferrer">
                    Documentation
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    className={styles.link}
                    target="_blank"
                    rel="noopener noreferrer">
                    GitHub
                  </a>
                )}
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    className={styles.link}
                    target="_blank"
                    rel="noopener noreferrer">
                    Demo
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
        <div className={styles.moreProjects}>
          <a href="/docs/intro" className={styles.moreLink}>
            View All Projects →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;

