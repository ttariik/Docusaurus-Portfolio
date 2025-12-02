import React, { useState, FormEvent } from 'react';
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <section id="contact" className={`${styles.contact} ${className || ''}`}>
      <div className={styles.container}>
        <h2 className={styles.title}>Get In Touch</h2>
        <p className={styles.subtitle}>
          I'm always open to discussing new projects, creative ideas, or opportunities
          to be part of your vision.
        </p>
        <div className={styles.contactContent}>
          <div className={styles.contactInfo}>
            <div className={styles.infoItem}>
              <h3 className={styles.infoTitle}>Email</h3>
              <a href="mailto:your.email@example.com" className={styles.infoLink}>
                your.email@example.com
              </a>
            </div>
            <div className={styles.infoItem}>
              <h3 className={styles.infoTitle}>GitHub</h3>
              <a
                href="https://github.com/YOUR_USERNAME"
                className={styles.infoLink}
                target="_blank"
                rel="noopener noreferrer">
                github.com/YOUR_USERNAME
              </a>
            </div>
            <div className={styles.infoItem}>
              <h3 className={styles.infoTitle}>Location</h3>
              <p className={styles.infoText}>Your City, Country</p>
            </div>
          </div>
          <form className={styles.contactForm} onSubmit={handleSubmit}>
            <div className={styles.formGroup}>
              <label htmlFor="name" className={styles.label}>
                Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={styles.input}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="email" className={styles.label}>
                Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={styles.input}
                required
              />
            </div>
            <div className={styles.formGroup}>
              <label htmlFor="message" className={styles.label}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                className={styles.textarea}
                rows={6}
                required
              />
            </div>
            {status === 'success' && (
              <div className={styles.successMessage}>
                Thank you! Your message has been sent.
              </div>
            )}
            <button type="submit" className={styles.submitButton}>
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

