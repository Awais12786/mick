'use client';

import React from 'react';
import Link from 'next/link';
import styles from './WhyChooseUs.module.css';

const featuresData = [
  {
    icon: 'school',
    title: 'Former Campus Dean & VP',
    text: 'Over 20 years leading academic strategy, curriculum transformations, and organizational turnarounds.'
  },
  {
    icon: 'mic',
    title: '700+ Podcast Episodes',
    text: 'Executive Producer and Host of The Doctor of Digital™ Podcast, establishing a massive footprint in executive media.'
  },
  {
    icon: 'workspace_premium',
    title: 'UCLA Ph.D. Scholar',
    text: 'Doctor of Philosophy from UCLA, bringing rigorous analytical methodologies to book positioning.'
  },
  {
    icon: 'lightbulb',
    title: '28+ Years in Consulting',
    text: 'Chief Story Strategist helping elite executives turn lived experience into enduring intellectual capital.'
  }
];

export default function WhyChooseUs() {
  return (
    <section className={styles.trustSectionWrapper}>
      <div className={styles.trustContainer}>
        
        {/* LEFT SIDE: CARDS GRID */}
        <div className={styles.trustGrid}>
          {featuresData.map((feature, index) => (
            <div key={index} className={styles.trustCard}>
              <div className={styles.blobIcon}>
                <span className="material-symbols-outlined">{feature.icon}</span>
              </div>
              <h3 className={styles.trustCardTitle}>{feature.title}</h3>
              <p className={styles.trustCardText}>{feature.text}</p>
            </div>
          ))}
        </div>

        {/* RIGHT SIDE: CONTENT & CTA */}
        <div className={styles.trustContent}>
          
          <span className={styles.trustPill}>
            <span className="material-symbols-outlined">workspace_premium</span>
            Experience & Integrity
          </span>
          
          <h2 className={styles.trustHeading}>
            Why Partner with Dr. <span className={styles.trustHighlight}>Mick Smith.</span>
          </h2>
          
          <p className={styles.trustDesc}>
            An academic framework paired with real-world execution. Bringing over 25 years of institutional leadership, startup growth, and media authority to extract the high-value judgment trapped inside your career.
          </p>
          
          <Link href="#contact" className={styles.solidBtn}>
            Request a Consultation
            <div className={styles.btnArrowWrap}>
              <span className="material-symbols-outlined">arrow_forward</span>
            </div>
          </Link>

        </div>

      </div>
    </section>
  );
}
