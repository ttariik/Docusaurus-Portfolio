import React from 'react';
import styles from './Hero.module.css';

interface HeroProps {
  className?: string;
}

const Hero: React.FC<HeroProps> = ({ className }) => {
  return (
    <section id="about" className={`${styles.hero} ${className || ''}`}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textContent}>
            <p className={styles.greeting}>Hey there. 👋 I am</p>
            <h1 className={styles.name}>Tarik Sabanovic</h1>
            <h2 className={styles.title}>DevSecOps Engineer & Full Stack Developer</h2>
            <p className={styles.description}>
            Passionate about building secure, scalable applications and automating
            infrastructure. Specialized in cloud technologies, CI/CD pipelines, and
            modern web development.
            </p>
            <a href="#contact" className={styles.ctaButton}>
              <span className={styles.buttonText}>Contact me</span>
              <span className={styles.buttonArrow}>→</span>
              <span className={styles.buttonRipple}></span>
            </a>
          </div>
          <div className={styles.imageContent}>
            <div className={styles.imageWrapper}>
              <img
                src="/img/profile.jpg"
                alt="Profile"
                className={styles.profileImage}
                onError={(e) => {
                  e.currentTarget.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="300" height="300"%3E%3Crect fill="%23e2e8f0" width="300" height="300"/%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-size="48" fill="%2394a3b8"%3EProfile%3C/text%3E%3C/svg%3E';
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
