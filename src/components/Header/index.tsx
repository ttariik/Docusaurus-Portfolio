import React from 'react';
import styles from './Header.module.css';

interface HeaderProps {
  className?: string;
}

const Header: React.FC<HeaderProps> = ({ className }) => {
  return (
    <header className={`${styles.header} ${className || ''}`}>
      <nav className={styles.nav}>
        <div className={styles.logo}>
          <a href="/" className={styles.logoLink}>
            My Portfolio
          </a>
        </div>
        <ul className={styles.navList}>
          <li className={styles.navItem}>
            <a href="#about" className={styles.navLink}>About me</a>
          </li>
          <li className={styles.navItem}>
            <a href="#skills" className={styles.navLink}>My skills</a>
          </li>
          <li className={styles.navItem}>
            <a href="#projects" className={styles.navLink}>My projects</a>
          </li>
          <li className={styles.navItem}>
            <a href="#contact" className={styles.navLink}>Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;

