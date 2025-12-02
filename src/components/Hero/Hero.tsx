import React from 'react';
import styles from './Hero.module.css';

interface HeroProps {
  className?: string;
}

const Hero: React.FC<HeroProps> = ({ className }) => {
  return (
    <section className={`${styles.hero} ${className || ''}`}>
      <div className={styles.container}>
        <div className={styles.content}>
          <h1 className={styles.title}>
            Hi, I'm <span className={styles.highlight}>Your Name</span>
          </h1>
          <h2 className={styles.subtitle}>
            DevSecOps Engineer & Full Stack Developer
          </h2>
          <p className={styles.description}>
            Passionate about building secure, scalable applications and automating
            infrastructure. Specialized in cloud technologies, CI/CD pipelines, and
            modern web development.
          </p>
          <div className={styles.cta}>
            <a href="#contact" className={styles.ctaButton}>
              Get In Touch
            </a>
            <a href="/docs/intro" className={styles.ctaButtonSecondary}>
              View Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

