'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import styles from './FAQ.module.css';

const faqData = [
  {
    question: 'Do I need to be a professional writer to write a legacy book?',
    answer: 'No. Most accomplished leaders don\'t have a writing problem—they have an extraction problem. My process helps isolate your hidden frameworks so you can write with absolute clarity.'
  },
  {
    question: 'What is the core focus of the Idea-to-Author coaching?',
    answer: 'It is a high-touch, step-by-step system designed to uncover the intellectual position your market values and translate it into a structured asset.'
  },
  {
    question: 'How does a book support my long-term corporate goals?',
    answer: 'A properly positioned business book serves as a vehicle for high-ticket consulting, board service positions, global media visibility, and key speaking engagements.'
  },
  {
    question: 'What exactly is Manuscript Diagnostics (Literary CPR)?',
    answer: 'It is a specialized recovery strategy designed to review, realign, and rescue half-written drafts or stuck book projects that have lost momentum.'
  }
];

export default function FAQ() {
  // Start with the first FAQ item open by default
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(prevIndex => (prevIndex === index ? null : index));
  };

  return (
    <section className={styles.faqSection}>
      <div className={styles.container}>
        <div className={styles.faqGrid}>
          
          {/* Left Column: Context & Support */}
          <div className={styles.faqIntro}>
            <span className={styles.tagline}>Get Answers</span>
            <h2 className={styles.heading}>Frequently Asked <span>Questions</span></h2>
            <p className={styles.description}>
              Find answers to common inquiries regarding Dr. G. Mick Smith's coaching process, manuscript diagnostics, and book strategy consulting.
            </p>
            
            <div className={styles.supportBox}>
              <h3 className={styles.supportTitle}>Have a unique project?</h3>
              <p className={styles.supportText}>
                Dr. Mick is available to discuss your specific manuscript or consulting needs.
              </p>
              <Link href="#contact" className={styles.btn}>Contact Dr. Mick</Link>
            </div>
          </div>

          {/* Right Column: Accordion List */}
          <div className={styles.faqList}>
            {faqData.map((faq, index) => {
              const isActive = activeIndex === index;
              
              return (
                <div 
                  key={index} 
                  className={`${styles.faqItem} ${isActive ? styles.active : ''}`}
                >
                  <div 
                    className={styles.faqHeader} 
                    onClick={() => toggleAccordion(index)}
                  >
                    <h4 className={styles.faqQuestion}>{faq.question}</h4>
                    <div className={styles.faqIcon}></div>
                  </div>
                  
                  {/* Using the CSS grid-template-rows trick for smooth opening */}
                  <div className={styles.faqBody}>
                    <div className={styles.faqBodyInner}>
                      <p className={styles.faqAnswer}>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
