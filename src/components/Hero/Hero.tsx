'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <div id="home" className={styles.heroWrapper}>
      {/* Glowing Background Orbs */}
      <div className={`${styles.ambientGlow} ${styles.glowGold}`}></div>
      <div className={`${styles.ambientGlow} ${styles.glowNavy}`}></div>

      <div className={styles.container}>
        
        {/* Left Content area */}
        <div className={styles.leftContent}>
          {/* Decorative Lines SVG */}
          <svg className={styles.decorLines} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 90 C 20 40, 60 20, 90 10" stroke="#102A43" strokeWidth="1.5" fill="transparent"/>
            <path d="M20 100 C 30 50, 70 30, 100 20" stroke="#102A43" strokeWidth="1.5" fill="transparent"/>
          </svg>

          <h1 className={styles.title}>
            Write the Book.<br />
            Grow the <span className={styles.highlight}>Business</span>.
          </h1>
          <p className={styles.description}>
            Legacy Book Strategist for Executives, Founders & Industry Experts. Transform your decades of trapped judgment, leadership, and intellectual capital into enduring influence and high-ticket opportunities.
          </p>
          
          <div className={styles.actions}>
            <Link href="#contact" className={`${styles.btn} ${styles.btnPrimary}`}>
              Apply for a Legacy Session
            </Link>
            <Link href="#media" className={`${styles.btn} ${styles.btnPlay}`}>
              <span className={styles.playIcon}>
                <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M8 5V19L19 12L8 5Z"/>
                </svg>
              </span>
              Listen to Podcast
            </Link>
          </div>
        </div>

        {/* Right Visual Area with Geometric Shapes */}
        <div className={styles.rightVisual}>
          <div className={`${styles.dots} ${styles.topRight}`}></div>
          <div className={`${styles.dots} ${styles.bottomLeft}`}></div>
          <div className={styles.frameOutline}></div>
          
          {/* Deep Navy Abstract Jagged Background Shape */}
          <div className={styles.abstractShape}></div>
          
          {/* Main Student Image */}
          <div className={styles.imageContainer}>
            <img 
              src="https://media.licdn.com/dms/image/v2/D5603AQGIr_C9H4VGsg/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1720208654959?e=1783555200&v=beta&t=Kso7VG1cp-eW3wP_WM6spmLjfykwkdHTZfdlakbvDyI" 
              alt="G. Mick Smith, PhD" 
              className="w-full h-full object-cover object-top"
            />
            
            {/* Floating Trust Badge/Card */}
            <div className={styles.floatingCard}>
              <div className={styles.floatingIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 17.27L18.18 21L16.54 13.97L22 9.24L14.81 8.63L12 2L9.19 8.63L2 9.24L7.46 13.97L5.82 21L12 17.27Z" />
                </svg>
              </div>
              <div className={styles.floatingText}>
                <h4>700+</h4>
                <p>EPISODES</p>
              </div>
            </div>
          </div>

        </div>
        
      </div>
    </div>
  );
}
