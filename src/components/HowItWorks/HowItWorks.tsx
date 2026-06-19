'use client';

import React from 'react';
import styles from './HowItWorks.module.css';

const processSteps = [
  {
    stepNum: '01',
    title: 'Extract & Identify',
    desc: 'We identify the core idea that distinguishes your thinking and the frameworks hidden inside your experience.',
    icon: 'psychology'
  },
  {
    stepNum: '02',
    title: 'Structure & Write',
    desc: 'Transforming your intellectual capital into a coherent point of view that others can learn from and apply.',
    icon: 'draw'
  },
  {
    stepNum: '03',
    title: 'Publish & Influence',
    desc: 'Positioning the book as a strategic asset for your long-term legacy.',
    icon: 'workspace_premium'
  }
];

export default function HowItWorks() {
  return (
    <section id="methodology" className={styles.processSectionWrapper}>
      <div className={styles.processContainer}>
        
        {/* SECTION HEADER */}
        <div className={styles.processHeader}>
          <span className={styles.processTagline}>Our Process</span>
          <h2 className={styles.processHeading}>How It Works</h2>
        </div>

        {/* TIMELINE CONTAINER */}
        <div className={styles.timelineWrapper}>
          
          {processSteps.map((step, index) => (
            <div key={index} className={styles.timelineStep}>
              {/* Text Block */}
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDesc}>{step.desc}</p>
                <div className={styles.stepDivider}></div>
              </div>
              
              {/* Number Indicator */}
              <div className={styles.stepIndicator}>
                <span className={styles.stepLabel}>Step</span>
                <span className={styles.stepNum}>{step.stepNum}</span>
              </div>
              
              {/* Visual Block */}
              <div className={styles.stepVisual}>
                <div className={styles.processIconWrap}>
                  <div className={styles.processIconCircle}>
                    <span className="material-symbols-outlined">{step.icon}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
