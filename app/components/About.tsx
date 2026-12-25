'use client';

import { useCallback, useState, type KeyboardEvent } from 'react';
import Image from 'next/image';
import './about.css';

/* ── Data ─────────────────────────────────────────── */

interface Chapter {
  id: number;
  num: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
}

const chapters: Chapter[] = [
  {
    id: 1,
    num: '01',
    tag: 'Origin',
    title: 'Your event,\nCapo’s way.',
    subtitle: 'Any time · Any place',
    description:
      'Whether it’s a wedding, corporate event, or private celebration, Capo’s Coffee adds a touch of elegance with café-quality beverages and an unforgettable guest experience.',
    image: '/momento.jpg',
  },
  {
    id: 2,
    num: '02',
    tag: 'Collaboration',
    title: 'Brand meets\nbrew.',
    subtitle: 'Exceptional brands, exceptional experiences',
    description:
      'We love collaborating with brands, boutiques, fitness studios, grand openings and community events to bring people together over exceptional coffee and memorable experiences.',
    image: '/collab.jpeg',
  },
  {
    id: 3,
    num: '03',
    tag: 'Craft',
    title: 'Artisanal\nexcellence.',
    subtitle: 'Years of expertise, distilled',
    description:
      'Passion meets craft in every roast. Years of experience, constant innovation, and a deep respect for coffee tradition this is what CAPOS is made of.',
    image: '/capos4.jpg',
  },
  // {
  //   id: 4,
  //   num: '04',
  //   tag: 'Vision',
  //   title: 'Every cup,\na new story.',
  //   subtitle: 'Tri-State · Pennsylvania · Beyond',
  //   description:
  //     'From intimate morning rituals to grand celebrations, we pour with intention building a coffee culture that honours heritage while pushing what a mobile cart can be.',
  //   image: '/capos-3.PNG',
  // },
];

/* ── Component ───────────────────────────────────── */

function ArrowIcon({ dir }: { dir: 'prev' | 'next' }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden focusable="false">
      <path
        d={dir === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function About() {
  const [activeIdx, setActiveIdx] = useState(0);
  const total = chapters.length;

  const goPrev = useCallback(
    () => setActiveIdx((i) => (i - 1 + total) % total),
    [total]
  );
  const goNext = useCallback(
    () => setActiveIdx((i) => (i + 1) % total),
    [total]
  );

  /* Left / right arrow keys while focus is inside the section */
  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  const arrows = (variant: 'side' | 'frame') => (
    <>
      <button
        type="button"
        className={`c-about-arrow c-about-arrow--prev c-about-arrow--${variant}`}
        onClick={goPrev}
        aria-label="Previous chapter"
      >
        <ArrowIcon dir="prev" />
      </button>
      <button
        type="button"
        className={`c-about-arrow c-about-arrow--next c-about-arrow--${variant}`}
        onClick={goNext}
        aria-label="Next chapter"
      >
        <ArrowIcon dir="next" />
      </button>
    </>
  );

  const active = chapters[activeIdx];

  return (
    <section
      id="about"
      className="c-about"
      onKeyDown={onKeyDown}
      aria-roledescription="carousel"
      aria-label="About CAPOS"
    >
      <div className="c-about-pin">
        {/* Side arrows (desktop) */}
        {arrows('side')}

        {/* Header rail across the top */}
        <div className="c-about-header">
          <span className="c-about-eyebrow t-h6">About CAPOS</span>
          <div className="c-about-header-rule" aria-hidden />
          <span className="c-about-counter t-h6">
            <span className="c-about-counter-current">
              {String(activeIdx + 1).padStart(2, '0')}
            </span>
            <span className="c-about-counter-sep">—</span>
            <span className="c-about-counter-total">
              {String(chapters.length).padStart(2, '0')}
            </span>
          </span>
        </div>

        {/* Main split body — text left, image right */}
        <div className="c-about-body" aria-live="polite">
          {/* LEFT — chapter text stack */}
          <div className="c-about-text">
            <div className="c-about-stage">
              {chapters.map((ch, i) => (
                <article
                  key={ch.id}
                  className={`c-about-chapter${
                    i === activeIdx
                      ? ' is-active'
                      : i < activeIdx
                      ? ' is-prev'
                      : ' is-next'
                  }`}
                  aria-hidden={i !== activeIdx}
                >
                  <span className="c-about-chapter-num t-h6">
                    Chapter {ch.num}
                  </span>
                  <h2 className="c-about-chapter-title">
                    {ch.title.split('\n').map((line, li) => (
                      <span key={li} className="c-about-chapter-line">
                        {line}
                      </span>
                    ))}
                  </h2>
                  <p className="c-about-chapter-sub">{ch.subtitle}</p>
                  <p className="c-about-chapter-desc">{ch.description}</p>
                </article>
              ))}
            </div>

            {/* Chapter tabs — jump straight to a chapter */}
            <div className="c-about-nav">
              {chapters.map((ch, i) => (
                <button
                  key={ch.id}
                  type="button"
                  className={`c-about-nav-btn${
                    i === activeIdx ? ' is-active' : ''
                  }`}
                  onClick={() => setActiveIdx(i)}
                  aria-label={`Chapter ${i + 1}: ${ch.tag}`}
                >
                  <span className="c-about-nav-num">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="c-about-nav-label">{ch.tag}</span>
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT — pinned image stack */}
          <div className="c-about-visual">
            <div className="c-about-visual-frame">
              {chapters.map((ch, i) => (
                <div
                  key={ch.id}
                  className={`c-about-visual-slide${
                    i === activeIdx
                      ? ' is-active'
                      : i < activeIdx
                      ? ' is-prev'
                      : ' is-next'
                  }`}
                  aria-hidden={i !== activeIdx}
                >
                  <Image
                    src={ch.image}
                    alt={ch.title.replace('\n', ' ')}
                    fill
                    sizes="(max-width: 899px) 100vw, 50vw"
                    className="c-about-visual-img"
                    priority={i === 0}
                  />
                  <div className="c-about-visual-overlay" aria-hidden />
                </div>
              ))}

              {/* Floating tag badge — updates with active chapter */}
              <div className="c-about-visual-tag t-h6">
                <span className="c-about-visual-tag-dot" aria-hidden />
                {active.tag}
              </div>

              {/* Arrows over the image (mobile) */}
              {arrows('frame')}

              {/* Corner brackets — editorial framing */}
              <span className="c-about-bracket c-about-bracket--tl" aria-hidden />
              <span className="c-about-bracket c-about-bracket--tr" aria-hidden />
              <span className="c-about-bracket c-about-bracket--bl" aria-hidden />
              <span className="c-about-bracket c-about-bracket--br" aria-hidden />
            </div>
          </div>
        </div>

        {/* Vertical progress bar on the far right edge */}
        <div className="c-about-progress" aria-hidden>
          <div
            className="c-about-progress-fill"
            style={{ transform: `scaleY(${(activeIdx + 1) / total})` }}
          />
        </div>

        {/* Hint at the bottom */}
        <div className="c-about-cue" aria-hidden>
          <span className="c-about-cue-text">Use the arrows to explore the story</span>
          <span className="c-about-cue-line" />
        </div>
      </div>
    </section>
  );
}
