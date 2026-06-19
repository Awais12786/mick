'use client';

import React from 'react';

export default function Newsletter() {
  return (
    <section
      id="newsletter"
      style={{
        width: '100%',
        padding: '5rem 1rem',
        backgroundColor: '#0B2545',
        display: 'flex',
        justifyContent: 'center',
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          maxWidth: '56rem',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        {/* Pre-title Badge */}
        <span
          style={{
            color: '#FBBF24',
            fontSize: '0.875rem',
            fontWeight: 700,
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: '1rem',
          }}
        >
          The Literary CPR Playbook
        </span>

        {/* Main Headline */}
        <h2
          style={{
            fontSize: 'clamp(1.875rem, 5vw, 3rem)',
            fontWeight: 800,
            color: '#FFFFFF',
            lineHeight: 1.15,
            marginBottom: '1.5rem',
            fontFamily: "'Outfit', 'Inter', sans-serif",
          }}
        >
          Field guide for leaders carrying a serious book.
        </h2>

        {/* Sub-headline */}
        <p
          style={{
            fontSize: '1.125rem',
            color: '#CBD5E1',
            marginBottom: '2.5rem',
            maxWidth: '36rem',
            lineHeight: 1.7,
          }}
        >
          Published daily to 562+ subscribers. It&apos;s not about publishing
          faster—it&apos;s about writing what&apos;s worth standing behind.
        </p>

        {/* The Conversion Card (Glassmorphism effect) */}
        <div
          style={{
            width: '100%',
            maxWidth: '48rem',
            background: 'rgba(255, 255, 255, 0.08)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(255, 255, 255, 0.15)',
            borderRadius: '1rem',
            padding: '1.5rem 2rem',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)',
          }}
        >
          <p
            style={{
              color: '#FFFFFF',
              fontWeight: 500,
              fontSize: '1.1rem',
              textAlign: 'left',
              flex: '1 1 280px',
              margin: 0,
              lineHeight: 1.6,
            }}
          >
            Join fellow executives, founders, and industry experts mastering the
            art of legacy.
          </p>

          {/* High-Converting CTA Button */}
          <a
            href="https://www.linkedin.com/newsletters/the-literary-cpr-playbook-7343709688632381440"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              padding: '1rem 2rem',
              backgroundColor: '#FBBF24',
              color: '#0B2545',
              fontSize: '1rem',
              fontWeight: 700,
              borderRadius: '9999px',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.3)',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#F59E0B';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#FBBF24';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Subscribe on LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
