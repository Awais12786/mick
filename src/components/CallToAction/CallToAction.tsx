'use client';

import React, { useState } from 'react';
import styles from './CallToAction.module.css';

export default function CallToAction() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    linkedin: '',
    message: ''
  });
  const [status, setStatus] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form Submitted:', formData);
    setStatus('Thank you! Your application has been sent. Dr. G. Mick Smith will reach out to you shortly.');
    setFormData({ name: '', email: '', linkedin: '', message: '' });
  };

  return (
    <section id="contact" className={styles.ctaSection}>
      <div className={styles.ctaWrapper}>
        
        {/* Abstract bg shapes */}
        <div className={styles.ctaBlob1}></div>
        <div className={styles.ctaBlob2}></div>
        
        <div className={styles.ctaContent}>
          <h2 className={styles.ctaTitle}>Ready to Turn Your Experience Into a Legacy?</h2>
          <p className={styles.ctaText}>
            Apply for a private alignment session to determine if your life's work contains a book worth writing.
          </p>

          <form className={styles.ctaForm} onSubmit={handleSubmit}>
            <div className={styles.formRow}>
              <div className={styles.inputGroup}>
                <input 
                  type="text" 
                  name="name"
                  placeholder="Full Name" 
                  className={styles.formInput} 
                  value={formData.name}
                  onChange={handleChange}
                  required 
                />
              </div>
              <div className={styles.inputGroup}>
                <input 
                  type="email" 
                  name="email"
                  placeholder="Corporate Email Address" 
                  className={styles.formInput} 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>
            
            <div className={styles.inputGroup}>
              <input 
                type="url" 
                name="linkedin"
                placeholder="LinkedIn Profile URL" 
                className={styles.formInput} 
                value={formData.linkedin}
                onChange={handleChange}
                required 
              />
            </div>

            <div className={styles.inputGroup}>
              <textarea 
                name="message"
                placeholder="What is the core idea you want to share?" 
                className={styles.formTextarea} 
                rows={4} 
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className={styles.btnPrimary}>
              Request Strategy Session
            </button>
          </form>

          {status && <p className={styles.statusMessage}>{status}</p>}
        </div>
        
      </div>
    </section>
  );
}
