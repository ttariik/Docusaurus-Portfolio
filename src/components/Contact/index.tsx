import React, { useState, FormEvent, useEffect, useRef } from 'react';
import styles from './Contact.module.css';

interface ContactProps {
  className?: string;
}

interface FormData {
  name: string;
  email: string;
  message: string;
}

const Contact: React.FC<ContactProps> = ({ className }) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <section 
      id="contact" 
      ref={sectionRef}
      className={`${styles.contact} ${className || ''} ${isVisible ? styles.contactVisible : ''}`}
    >
      <div className={styles.container}>
        <h2 className={`${styles.title} ${isVisible ? styles.titleVisible : ''}`}>Get In Touch</h2>
        <p className={`${styles.subtitle} ${isVisible ? styles.subtitleVisible : ''}`}>
          I'm always open to discussing new projects, creative ideas, or opportunities
          to be part of your vision.
        </p>
        <div className={styles.contactContent}>
          <div className={styles.contactInfo}>
            <div className={`${styles.infoItem} ${isVisible ? styles.infoItemVisible : ''}`} style={{ animationDelay: '0.1s' }}>
              <div className={styles.infoIcon}>✉️</div>
              <h3 className={styles.infoTitle}>Email</h3>
              <a href="mailto:tarik.sabanovic2@icloud.com" className={styles.infoLink}>
                tarik.sabanovic2@icloud.com
              </a>
            </div>
            <div className={`${styles.infoItem} ${isVisible ? styles.infoItemVisible : ''}`} style={{ animationDelay: '0.2s' }}>
              <div className={styles.infoIcon}>💻</div>
              <h3 className={styles.infoTitle}>GitHub</h3>
              <a
                href="https://github.com/ttariik"
                className={styles.infoLink}
                target="_blank"
                rel="noopener noreferrer">
                github.com/ttariik
              </a>
            </div>
            <div className={`${styles.infoItem} ${isVisible ? styles.infoItemVisible : ''}`} style={{ animationDelay: '0.3s' }}>
              <div className={styles.infoIcon}>📍</div>
              <h3 className={styles.infoTitle}>Location</h3>
              <p className={styles.infoText}>Frankfurt am Main, Germany</p>
            </div>
          </div>
          <form className={`${styles.contactForm} ${isVisible ? styles.contactFormVisible : ''}`} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <div className={styles.inputWrapper}>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className={`${styles.input} ${focusedField === 'name' || formData.name ? styles.inputFocused : ''}`}
                  placeholder=" "
                  required
                />
                <label htmlFor="name" className={styles.label}>
                  Name
                </label>
                <div className={styles.inputUnderline}></div>
              </div>
            </div>
            <div className={styles.formGroup}>
              <div className={styles.inputWrapper}>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className={`${styles.input} ${focusedField === 'email' || formData.email ? styles.inputFocused : ''}`}
                  placeholder=" "
                  required
                />
                <label htmlFor="email" className={styles.label}>
                  Email
                </label>
                <div className={styles.inputUnderline}></div>
              </div>
            </div>
            <div className={styles.formGroup}>
              <div className={styles.inputWrapper}>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setFocusedField('message')}
                  onBlur={() => setFocusedField(null)}
                  className={`${styles.textarea} ${focusedField === 'message' || formData.message ? styles.inputFocused : ''}`}
                  placeholder=" "
                  rows={6}
                  required
                />
                <label htmlFor="message" className={styles.label}>
                  Message
                </label>
                <div className={styles.inputUnderline}></div>
              </div>
            </div>
            {status === 'success' && (
              <div className={`${styles.successMessage} ${styles.successMessageVisible}`}>
                <span className={styles.successIcon}>✓</span>
                Thank you! Your message has been sent.
              </div>
            )}
            <button type="submit" className={styles.submitButton}>
              <span>Send Message</span>
              <span className={styles.buttonArrow}>→</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
