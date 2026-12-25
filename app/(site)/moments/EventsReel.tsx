'use client';

import { useCallback, useRef, useState, type KeyboardEvent, type TouchEvent } from 'react';
import Image from 'next/image';
import './reel.css';

export interface ReelEvent {
  id: number;
  title: string;
  venue: string;
  location: string;
  type: string;
  date: string;
  image: string;
}

function Chevron({ dir }: { dir: 'prev' | 'next' }) {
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

const pad = (n: number) => String(n).padStart(2, '0');

/**
 * Recent events: a featured stage with prev / next arrows,
 * a caption panel and a clickable thumbnail strip.
 * The page scroll is never hijacked.
 */
export default function EventsReel({ events }: { events: ReelEvent[] }) {
  const [active, setActive] = useState(0);
  const total = events.length;
  const touchX = useRef<number | null>(null);

  const goPrev = useCallback(() => setActive((i) => (i - 1 + total) % total), [total]);
  const goNext = useCallback(() => setActive((i) => (i + 1) % total), [total]);

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); goPrev(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
  };

  /* Swipe on touch screens */
  const onTouchStart = (e: TouchEvent) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: TouchEvent) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < 50) return;
    if (dx < 0) goNext(); else goPrev();
  };

  const state = (i: number) =>
    i === active ? ' is-active' : i < active ? ' is-prev' : ' is-next';

  const ev = events[active];

  return (
    <section
      id="events"
      className="mp-reel"
      onKeyDown={onKeyDown}
      aria-roledescription="carousel"
      aria-label="Recent events"
    >
      <div className="mp-reel-inner">
        {/* Section head */}
        <div className="mp-reel-head">
          <div className="mp-reel-head-left">
            <span className="mp-section-eyebrow t-h6">Recent Events</span>
            <h2 className="mp-reel-title">
              Where <i>we&apos;ve been</i>
            </h2>
          </div>
          <p className="mp-reel-lead t-text-lg">
            A glimpse into the celebrations, brand activations and quiet
            morning rituals we&apos;ve had the honour of pouring for.
          </p>
        </div>

        {/* Featured stage */}
        <div className="mp-stage">
          <div
            className="mp-stage-media"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {events.map((e, i) => (
              <div key={e.id} className={`mp-stage-slide${state(i)}`} aria-hidden={i !== active}>
                {/* Blurred fill so any photo ratio looks intentional */}
                <Image
                  src={e.image}
                  alt=""
                  fill
                  sizes="160px"
                  className="mp-stage-backdrop"
                  aria-hidden
                />
                <Image
                  src={e.image}
                  alt={e.title}
                  fill
                  sizes="(max-width: 899px) 100vw, 58vw"
                  className="mp-stage-img"
                  priority={i === 0}
                />
              </div>
            ))}

            <div className="mp-stage-overlay" aria-hidden />

            <span className="mp-stage-type t-h6">
              <span className="mp-stage-type-dot" aria-hidden />
              {ev.type}
            </span>

            {/* Arrows on the image's sides */}
            <button
              type="button"
              className="mp-arrow mp-arrow--prev"
              onClick={goPrev}
              aria-label="Previous event"
            >
              <Chevron dir="prev" />
            </button>
            <button
              type="button"
              className="mp-arrow mp-arrow--next"
              onClick={goNext}
              aria-label="Next event"
            >
              <Chevron dir="next" />
            </button>

            <span className="mp-bracket mp-bracket--tl" aria-hidden />
            <span className="mp-bracket mp-bracket--tr" aria-hidden />
            <span className="mp-bracket mp-bracket--bl" aria-hidden />
            <span className="mp-bracket mp-bracket--br" aria-hidden />
          </div>

          {/* Caption panel */}
          <div className="mp-stage-info" aria-live="polite">
            <div className="mp-stage-index" aria-hidden>
              <span className="mp-stage-index-current" key={active}>{pad(active + 1)}</span>
              <span className="mp-stage-index-total">/ {pad(total)}</span>
            </div>

            <div className="mp-stage-captions">
              {events.map((e, i) => (
                <article
                  key={e.id}
                  className={`mp-stage-caption${state(i)}`}
                  aria-hidden={i !== active}
                >
                  <span className="mp-stage-date t-h6">{e.date}</span>
                  <h3 className="mp-stage-title">{e.title}</h3>
                  <p className="mp-stage-venue">
                    <span className="mp-stage-pin" aria-hidden />
                    {e.venue.trim()}
                    <span className="mp-stage-location"> · {e.location}</span>
                  </p>
                </article>
              ))}
            </div>

            <div className="mp-stage-controls">
              <button
                type="button"
                className="mp-ctrl"
                onClick={goPrev}
                aria-label="Previous event"
              >
                <Chevron dir="prev" />
              </button>
              <div className="mp-stage-progress" aria-hidden>
                <div
                  className="mp-stage-progress-fill"
                  style={{ transform: `scaleX(${(active + 1) / total})` }}
                />
              </div>
              <button
                type="button"
                className="mp-ctrl"
                onClick={goNext}
                aria-label="Next event"
              >
                <Chevron dir="next" />
              </button>
            </div>
          </div>
        </div>

        {/* Thumbnail strip */}
        <div className="mp-thumbs" role="tablist" aria-label="Choose an event">
          {events.map((e, i) => (
            <button
              key={e.id}
              type="button"
              role="tab"
              aria-selected={i === active}
              aria-label={`${pad(i + 1)}: ${e.title}`}
              className={`mp-thumb${i === active ? ' is-active' : ''}`}
              onClick={() => setActive(i)}
            >
              <span className="mp-thumb-img">
                <Image src={e.image} alt="" fill sizes="160px" className="mp-thumb-pic" />
              </span>
              <span className="mp-thumb-meta">
                <span className="mp-thumb-num">{pad(i + 1)}</span>
                <span className="mp-thumb-title">{e.title}</span>
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
