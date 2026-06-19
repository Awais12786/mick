'use client';

import React, { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import styles from './Reviews.module.css';

const reviewsData = [
  {
    initials: 'RR',
    color: '#102A43',
    name: 'Rachel Radway, PCC',
    title: 'Executive Coach',
    text: '"Mick doesn’t do surface-level interviews. He listens, reflects, and asks questions that invite clarity. A strategic thought partner who’ll take both you and your message seriously."'
  },
  {
    initials: 'BS',
    color: '#FFB800',
    name: 'Ben Shaw, PhD',
    title: 'President @ CORE',
    text: '"He genuinely listened, asking excellent questions of both character and content. A fantastic job of keeping us on point."'
  },
  {
    initials: 'JD',
    color: '#486581',
    name: 'John D.',
    title: 'Former Fortune 500 Executive',
    text: '"Working with Mick was a revelation. I had 30 years of corporate turnarounds in my head, but no cohesive structure. He extracted the frameworks I didn\'t even know I had and turned them into a brilliant manuscript."'
  },
  {
    initials: 'SW',
    color: '#FFB800',
    name: 'Sarah W.',
    title: 'Tech Founder',
    text: '"The Literary CPR process saved my book. I was stuck for two years on a draft that felt too academic. Mick realigned the narrative, bringing out the leadership judgment that truly matters."'
  },
  {
    initials: 'MT',
    color: '#102A43',
    name: 'Dr. Marcus T.',
    title: 'Global Consultant',
    text: '"More than just a book coach, Mick is a legacy architect. His background as a Dean and leader translates perfectly into his strategic guidance. My book has already secured me international keynote spots."'
  }
];

export default function Reviews() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start' },
    [Autoplay({ delay: 5000, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  const [prevBtnEnabled, setPrevBtnEnabled] = useState(false);
  const [nextBtnEnabled, setNextBtnEnabled] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);
  const scrollTo = useCallback((index: number) => emblaApi && emblaApi.scrollTo(index), [emblaApi]);

  const onInit = useCallback((emblaApi: any) => {
    setScrollSnaps(emblaApi.scrollSnapList());
  }, []);

  const onSelect = useCallback((emblaApi: any) => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
    setPrevBtnEnabled(emblaApi.canScrollPrev());
    setNextBtnEnabled(emblaApi.canScrollNext());
  }, []);

  useEffect(() => {
    if (!emblaApi) return;
    onInit(emblaApi);
    onSelect(emblaApi);
    emblaApi.on('reInit', onInit);
    emblaApi.on('reInit', onSelect);
    emblaApi.on('select', onSelect);
  }, [emblaApi, onInit, onSelect]);

  return (
    <section id="testimonials" className={styles.reviewsSection}>
      <div className={styles.reviewsContainer}>
        
        <div className={styles.reviewsHeader}>
          <span className={styles.reviewsTagline}>Testimonials & Recommendations</span>
          <h2 className={styles.reviewsTitle}>
            What Clients & Colleagues{' '}
            <span className={styles.titleHighlight}>
              Say
              <svg className={styles.underlineSvg} viewBox="0 0 200 20" preserveAspectRatio="none">
                <path d="M5,15 Q100,0 195,15" />
              </svg>
            </span>
          </h2>
        </div>

        <div className={styles.carouselWrapper}>
          <div className={styles.embla} ref={emblaRef}>
            <div className={styles.emblaContainer}>
              {reviewsData.map((review, index) => (
                <div key={index} className={styles.emblaSlide}>
                  <div className={styles.gridCard}>
                    <div className={styles.studentInfo}>
                      <div className={styles.studentAvatar} style={{ backgroundColor: review.color }}>
                        {review.initials}
                      </div>
                      <div className={styles.studentDetails}>
                        <h4>{review.name}</h4>
                        <p>{review.title}</p>
                      </div>
                    </div>
                    <p className={styles.reviewText}>{review.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={styles.carouselControls}>
            <button
              className={`${styles.navButton} ${!prevBtnEnabled ? styles.disabled : ''}`}
              onClick={scrollPrev}
              disabled={!prevBtnEnabled}
              aria-label="Previous slide"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="15 18 9 12 15 6"></polyline>
              </svg>
            </button>

            <div className={styles.pagination}>
              {scrollSnaps.map((_, index) => (
                <button
                  key={index}
                  className={`${styles.dotButton} ${index === selectedIndex ? styles.dotSelected : ''}`}
                  onClick={() => scrollTo(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            <button
              className={`${styles.navButton} ${!nextBtnEnabled ? styles.disabled : ''}`}
              onClick={scrollNext}
              disabled={!nextBtnEnabled}
              aria-label="Next slide"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
