import React from 'react';
import styles from './MySkills.module.css';

interface Skill {
  name: string;
  level: number;
  category: string;
}

interface MySkillsProps {
  className?: string;
}

const MySkills: React.FC<MySkillsProps> = ({ className }) => {
  const skills: Skill[] = [
    { name: 'React', level: 90, category: 'Frontend' },
    { name: 'TypeScript', level: 85, category: 'Language' },
    { name: 'Node.js', level: 80, category: 'Backend' },
    { name: 'Docker', level: 85, category: 'DevOps' },
    { name: 'Kubernetes', level: 75, category: 'DevOps' },
    { name: 'AWS', level: 80, category: 'Cloud' },
    { name: 'CI/CD', level: 85, category: 'DevOps' },
    { name: 'Security', level: 80, category: 'DevSecOps' },
  ];

  const categories = Array.from(new Set(skills.map(skill => skill.category)));

  return (
    <section id="skills" className={`${styles.skills} ${className || ''}`}>
      <div className={styles.container}>
        <h2 className={styles.title}>My Skills</h2>
        <p className={styles.subtitle}>
          Technologies and tools I work with to build secure and scalable solutions
        </p>
        <div className={styles.skillsGrid}>
          {categories.map(category => (
            <div key={category} className={styles.category}>
              <h3 className={styles.categoryTitle}>{category}</h3>
              <div className={styles.skillList}>
                {skills
                  .filter(skill => skill.category === category)
                  .map(skill => (
                    <div key={skill.name} className={styles.skillItem}>
                      <div className={styles.skillHeader}>
                        <span className={styles.skillName}>{skill.name}</span>
                        <span className={styles.skillLevel}>{skill.level}%</span>
                      </div>
                      <div className={styles.progressBar}>
                        <div
                          className={styles.progressFill}
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MySkills;

