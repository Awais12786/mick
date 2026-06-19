'use client';

import React from 'react';
import Link from 'next/link';
import styles from './About.module.css';

export default function About() {
  return (
    <section id="about" className={styles.aboutSectionWrapper}>
      <div className={styles.aboutContainer}>
        
        {/* LEFT COLUMN: PHOTO WITH ORGANIC FRAME */}
        <div className={styles.visualColumn}>
          <div className="relative w-full aspect-video md:aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
            <img 
              src="/about-executive.jpg" 
              alt="Executive leadership and corporate legacy" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* RIGHT COLUMN: CONTENT WRITING */}
        <div className={styles.contentColumn}>
          
          {/* Welcome Tagline */}
          <span className={styles.tagline}>THE RETIREMENT WAVE CRISIS</span>
          
          {/* Core Catchy Heading */}
          <h2 className={styles.heading}>
            Most leaders don't need help writing. They need help extracting <span className={styles.highlight}>trapped judgment</span>.
          </h2>

          {/* Main Paragraphs with precise semantic content formatting */}
          <p className={styles.description}>
            When a veteran founder or executive leaves, organizations preserve procedures but lose the pattern recognition and wisdom developed over decades. Information is abundant, but judgment is becoming scarce.
          </p>

          <p className={styles.description}>
            I help recognized experts extract their core frameworks and transform a lifetime of experience into a book that builds authority, strengthens influence, and creates lasting professional impact.
          </p>

          {/* Modernised Process Link CTA Button */}
          <Link href="#contact" className={styles.learnMoreBtn}>
            <span className={styles.btnText}>Book Strategy Call</span>
            <span className={styles.arrowCircle}>
              {/* Custom SVG arrow for ultra-sharp rendering */}
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </Link>

        </div>

      </div>
    </section>
  );
}
