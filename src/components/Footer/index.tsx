import React from 'react';
import styles from './Footer.module.css';

interface FooterProps {
  className?: string;
}

const Footer: React.FC<FooterProps> = ({ className }) => {
  const scrollToTop = (): void => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`${styles.footer} ${className || ''}`}>
      <div className={styles.container}>
        <button onClick={scrollToTop} className={styles.scrollButton} aria-label="Scroll to top">
          ↑
        </button>
        <div className={styles.footerContent}>
          <p className={styles.copyright}>© Tarik Sabanovic 2025</p>
          <a href="/legal" className={styles.legalLink}>Legal notice</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

