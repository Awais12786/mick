'use client';

import React from 'react';
import styles from './OurWork.module.css';

const booksData = [
  {
    category: "Podcast",
    title: "The Doctor of Digital™ Podcast",
    description: "Over 700+ episodes featuring bestselling authors, technologists, and innovators. Where thought leaders get heard and ideas get moving.",
    features: ["700+ Episodes", "Global Reach"],
    image: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=400",
    link: "https://spotify.com",
    ctaText: "Listen on Spotify"
  },
  {
    category: "Newsletter",
    title: "The Literary CPR Playbook",
    description: "Daily field guide for leaders carrying a serious book. Strategies on writing what’s worth standing behind.",
    features: ["Daily Insights", "Writing Strategies"],
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&q=80&w=400",
    link: "https://linkedin.com",
    ctaText: "Subscribe on LinkedIn"
  },
  {
    category: "Co-Hosted Series",
    title: "The Aftermath & More",
    description: "A top 5% global podcast exploring deep cultural and relational healing.",
    features: ["Top 5% Global", "Cultural Healing"],
    image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=400",
    link: "#explore",
    ctaText: "Explore Episodes"
  }
];

export default function OurWork() {
  return (
    <section
      id="media"
      style={{
        width: '100%',
        padding: '4rem 1rem',
        backgroundColor: '#FDFBF7',
        overflow: 'hidden',
        boxSizing: 'border-box'
      }}
    >
      {/* Section Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h2
          style={{
            fontSize: '2.25rem',
            fontWeight: 800,
            color: '#102A43',
            marginBottom: '0.75rem',
            fontFamily: "'Outfit', 'Inter', sans-serif"
          }}
        >
          Media &amp; Digital Footprint
        </h2>
        <div
          style={{
            width: '3.5rem',
            height: '4px',
            backgroundColor: '#FFB800',
            margin: '0 auto 1.25rem auto',
            borderRadius: '9999px'
          }}
        ></div>
        <p
          style={{
            color: '#486581',
            fontSize: '1rem',
            maxWidth: '38rem',
            margin: '0 auto',
            lineHeight: 1.6
          }}
        >
          Explore G. Mick Smith's massive digital authority and thought leadership.
        </p>
      </div>

      {/* Cards Grid */}
      <div
        style={{
          maxWidth: '72rem',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 420px), 1fr))',
          gap: '2rem'
        }}
      >
        {booksData.map((book, index) => (
          <div key={index} className={styles.bookCard}>

            {/* Book Image */}
            <div className={styles.bookImageWrap}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={book.image}
                alt={book.title}
                className={styles.bookImage}
              />
            </div>

            {/* Content */}
            <div className={styles.bookContent}>
              <span className={styles.badge}>{book.category}</span>

              <h3 className={styles.bookTitle}>{book.title}</h3>

              <p className={styles.bookDesc}>{book.description}</p>

              <div className={styles.featureList}>
                {book.features.map((feat, i) => (
                  <span key={i} className={styles.featureItem}>
                    <span className={styles.featureCheck}>✓</span>
                    {feat}
                  </span>
                ))}
              </div>

              <a
                href={book.link}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.ctaButton}
              >
                {book.ctaText} →
              </a>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
