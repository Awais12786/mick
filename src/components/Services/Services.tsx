'use client';

import React from 'react';
import Link from 'next/link';
import styles from './Services.module.css';

// Using an array allows us to map the identical cards dynamically
const servicesData = [
  {
    title: 'Executive Book Coaching',
    text: 'A step-by-step accountability structure for busy founders to turn ideas into published authority.',
    icon: 'menu_book',
    blobClass: styles.blobBlue,
    link: '#contact',
  },
  {
    title: 'Ghostwriting & Editing',
    text: 'Turning raw frameworks and lived experience into premium, market-ready narratives.',
    icon: 'edit_document',
    blobClass: styles.blobGold,
    link: '#contact',
  },
  {
    title: 'Manuscript Diagnostics',
    text: 'Literary CPR for stuck projects. We revive half-written drafts and realign your core message.',
    icon: 'monitor_heart',
    blobClass: styles.blobMint,
    link: '#contact',
  },
  {
    title: 'Authority Platform Strategy',
    text: 'Leveraging your published book to secure speaking engagements, board seats, and consulting deals.',
    icon: 'campaign',
    blobClass: styles.blobPeach,
    link: '#contact',
  }
];

export default function Services() {
  return (
    <section id="services" className={styles.servicesSectionWrapper}>
      <div className={styles.servicesContainer}>
        
        {/* SECTION HEADER */}
        <div className={styles.servicesHeader}>
          <span className={styles.tagline}>Core Services</span>
          <h2 className={styles.heading}>Strategic Book & Authority Services</h2>
          <p className={styles.subheading}>
            Extracting your core frameworks and turning your lived experience into published authority.
          </p>
        </div>

        {/* SERVICES GRID */}
        <div className={styles.servicesGrid}>
          
          {servicesData.map((service, index) => (
            <div key={index} className={styles.serviceCard}>
              <div className={styles.iconWrapper}>
                {/* Soft background blob dynamically mapped to specific color */}
                <div className={`${styles.iconBlob} ${service.blobClass}`}></div>
                <span className="material-symbols-outlined">{service.icon}</span>
              </div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardText}>{service.text}</p>
              
              <Link href={service.link} className={styles.cardLink}>
                View Details <span className="material-symbols-outlined">chevron_right</span>
              </Link>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
