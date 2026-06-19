'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Footer.module.css';

export default function Footer() {
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    // Newsletter subscription logic would go here
    console.log('Subscribed!');
  };

  return (
    <footer className={styles.footerWrapper}>
      <div className={styles.footerGlow}></div>
      
      <div className={styles.footerContainer}>
        {/* Top Footer Grid */}
        <div className={styles.footerTop}>
          
          {/* Column 1: Brand Info */}
          <div className={styles.brandCol}>
            <span className={styles.footerLogo}>G. Mick Smith Consulting, LLC</span>
            <p className={styles.brandTagline}>Legacy Book Strategist for Executives, Founders & Industry Experts.</p>
            
            <ul className={styles.contactList}>
              <li className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                    <polyline points="22,6 12,13 2,6"></polyline>
                  </svg>
                </div>
                <span>info@gmicksmith.com</span>
              </li>
              <li className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                    <circle cx="12" cy="10" r="3"></circle>
                  </svg>
                </div>
                <span>Global</span>
              </li>
            </ul>
          </div>

          {/* Column 2: Legal Services */}
          <div>
            <h4 className={styles.footerTitle}>Core Services</h4>
            <ul className={styles.footerLinks}>
              <li><Link href="#services">Executive Book Coaching</Link></li>
              <li><Link href="#services">Ghostwriting & Editing</Link></li>
              <li><Link href="#services">Manuscript Diagnostics</Link></li>
              <li><Link href="#services">Authority Platform Strategy</Link></li>
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div>
            <h4 className={styles.footerTitle}>Links</h4>
            <ul className={styles.footerLinks}>
              <li><Link href="#about">About</Link></li>
              <li><Link href="#services">Services</Link></li>
              <li><Link href="#books">Media Hub</Link></li>
              <li><Link href="#testimonials">Testimonials</Link></li>
            </ul>
          </div>

          {/* Column 4: Disclaimer */}
          <div className={styles.disclaimerCol}>
            <h4 className={styles.footerTitle}>Legal Disclaimer</h4>
            <p className={styles.disclaimerDesc}>
              The information on this website is for general informational purposes only and does not constitute formal consulting guarantees or professional advice.
            </p>
          </div>

        </div>

        {/* Bottom Copyright Row */}
        <div className={styles.footerBottom}>
          <p>&copy; {new Date().getFullYear()} G. Mick Smith Consulting, LLC. All rights reserved.</p>
          <div className={styles.socialLinks}>
            <Link href="https://www.linkedin.com/in/gmicksmith/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </Link>
            <Link href="https://www.youtube.com/@gmicksmith" target="_blank" rel="noopener noreferrer" aria-label="YouTube">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
