import React, { useMemo, useState } from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './MySkills.module.css';

interface Skill {
  name: string;
  icon: string;
  description: string;
}

interface MySkillsProps {
  className?: string;
}

const MySkills: React.FC<MySkillsProps> = ({ className }) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const htmlIcon = useBaseUrl('/svgs/tech-stack/HTML-Logo.svg');
  const cssIcon = useBaseUrl('/svgs/tech-stack/CSS-Logo.svg');
  const docusaurusIcon = useBaseUrl('/svgs/tech-stack/Docusaurus-Logo.svg');
  const pythonIcon = useBaseUrl('/svgs/tech-stack/Python-Logo.svg');
  const terminalIcon = useBaseUrl('/svgs/tech-stack/Terminal-Logo.svg');
  const yamlIcon = useBaseUrl('/svgs/tech-stack/YAML-Logo.svg');
  const dockerIcon = useBaseUrl('/svgs/tech-stack/Docker-Logo.svg');
  const cicdIcon = useBaseUrl('/svgs/tech-stack/CI-CD-Logo.svg');
  const securityIcon = useBaseUrl('/svgs/tech-stack/IT-Security-Logo.svg');

  const skills: Skill[] = useMemo(() => [
    { 
      name: 'HTML', 
      icon: htmlIcon,
      description: 'Strukturierung von Web-Inhalten und semantische Markup-Sprache für moderne, barrierefreie Websites.'
    },
    { 
      name: 'CSS', 
      icon: cssIcon,
      description: 'Gestaltung und Styling von Web-Oberflächen mit modernen Layout-Techniken wie Flexbox und Grid.'
    },
    { 
      name: 'Static site generator', 
      icon: docusaurusIcon,
      description: 'Erstellung von statischen Websites und Dokumentationen mit Docusaurus für schnelle, SEO-optimierte Seiten.'
    },
    { 
      name: 'Python', 
      icon: pythonIcon,
      description: 'Entwicklung von Automatisierungsskripten, Backend-Services und DevOps-Tools für effiziente Workflows.'
    },
    { 
      name: 'Shell scripting', 
      icon: terminalIcon,
      description: 'Automatisierung von Systemaufgaben, Deployment-Prozessen und Infrastruktur-Management über die Kommandozeile.'
    },
    { 
      name: 'Yaml', 
      icon: yamlIcon,
      description: 'Konfiguration von CI/CD-Pipelines, Infrastructure-as-Code und Container-Orchestrierung mit YAML-Dateien.'
    },
    { 
      name: 'Container', 
      icon: dockerIcon,
      description: 'Containerisierung von Anwendungen mit Docker für konsistente Deployment-Umgebungen und Microservices-Architekturen.'
    },
    { 
      name: 'CI/CD with GitHub Actions', 
      icon: cicdIcon,
      description: 'Automatisierung von Build-, Test- und Deployment-Prozessen mit GitHub Actions für kontinuierliche Integration und Delivery.'
    },
    { 
      name: 'IT Security', 
      icon: securityIcon,
      description: 'Implementierung von Sicherheitsrichtlinien, Vulnerability-Management und Secure-Coding-Praktiken für geschützte Systeme.'
    },
  ], [htmlIcon, cssIcon, docusaurusIcon, pythonIcon, terminalIcon, yamlIcon, dockerIcon, cicdIcon, securityIcon]);

  return (
    <section id="skills" className={`${styles.skills} ${className || ''}`}>
      <div className={styles.container}>
        <h2 className={styles.title}>My skills</h2>
        <div className={styles.skillsGrid}>
          {skills.map((skill, index) => (
            <div 
              key={index} 
              className={`${styles.skillCard} ${hoveredIndex === index ? styles.skillCardHovered : ''}`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className={styles.skillIcon}>
                <img src={skill.icon} alt={skill.name} className={styles.skillImage} />
              </div>
              <div className={styles.skillName}>{skill.name}</div>
              <div className={`${styles.skillPopup} ${hoveredIndex === index ? styles.skillPopupVisible : ''}`}>
                <div className={styles.skillPopupContent}>
                  <h3 className={styles.skillPopupTitle}>{skill.name}</h3>
                  <p className={styles.skillPopupDescription}>{skill.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MySkills;
