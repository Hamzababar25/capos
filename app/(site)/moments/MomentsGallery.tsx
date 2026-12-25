'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import './gallery.css';

export interface Snapshot {
  src: string;
  caption: string;
  tag: string;
}

function Chevron({ dir }: { dir: 'prev' | 'next' }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden focusable="false">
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

/** Editorial photo grid; click a photo to open it full screen. */
export default function MomentsGallery({ photos }: { photos: Snapshot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const total = photos.length;

  const close = useCallback(() => setOpen(null), []);
  const prev = useCallback(
    () => setOpen((i) => (i === null ? i : (i - 1 + total) % total)),
    [total]
  );
  const next = useCallback(
    () => setOpen((i) => (i === null ? i : (i + 1) % total)),
    [total]
  );

  const isOpen = open !== null;

  /* Keyboard + scroll lock while the lightbox is open */
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, close, prev, next]);

  return (
    <section id="snapshots" className="mp-gallery">
      <div className="mp-gallery-inner">
        <div className="mp-gallery-head">
          <div className="mp-gallery-head-left">
            <span className="mp-section-eyebrow t-h6">Snapshots</span>
            <h2 className="mp-gallery-title">
              Behind <i>the pour</i>
            </h2>
          </div>
          <p className="mp-gallery-lead">
            Real guests, real cups. A few favourite frames from the cart,
            tap any photo to see it up close.
          </p>
        </div>

        <div className="mp-gallery-grid">
          {photos.map((p, i) => (
            <button
              key={p.src}
              type="button"
              className={`mp-shot mp-shot--${i + 1}`}
              onClick={() => setOpen(i)}
              aria-label={`Open photo ${i + 1}: ${p.caption}`}
            >
              <Image
                src={p.src}
                alt={p.caption}
                fill
                sizes="(max-width: 767px) 50vw, (max-width: 1199px) 33vw, 30vw"
                className="mp-shot-img"
              />
              <span className="mp-shot-shade" aria-hidden />
              <span className="mp-shot-num" aria-hidden>{pad(i + 1)}</span>
              <span className="mp-shot-cap">
                <span className="mp-shot-tag t-h6">{p.tag}</span>
                <span className="mp-shot-text">{p.caption}</span>
              </span>
              <span className="mp-shot-zoom" aria-hidden>
                <svg viewBox="0 0 24 24" width="16" height="16">
                  <path
                    d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {isOpen && (
        <div
          className="mp-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={photos[open].caption}
          onClick={close}
        >
          <div className="mp-lightbox-frame" onClick={(e) => e.stopPropagation()}>
            {photos.map((p, i) => (
              <div
                key={p.src}
                className={`mp-lightbox-slide${i === open ? ' is-active' : ''}`}
                aria-hidden={i !== open}
              >
                <Image
                  src={p.src}
                  alt={p.caption}
                  fill
                  sizes="100vw"
                  className="mp-lightbox-img"
                />
              </div>
            ))}
          </div>

          <button
            ref={closeRef}
            type="button"
            className="mp-lightbox-close"
            onClick={close}
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>

          <button
            type="button"
            className="mp-lightbox-nav mp-lightbox-nav--prev"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous photo"
          >
            <Chevron dir="prev" />
          </button>
          <button
            type="button"
            className="mp-lightbox-nav mp-lightbox-nav--next"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next photo"
          >
            <Chevron dir="next" />
          </button>

          <div className="mp-lightbox-bar" onClick={(e) => e.stopPropagation()}>
            <span className="mp-lightbox-tag t-h6">{photos[open].tag}</span>
            <span className="mp-lightbox-cap">{photos[open].caption}</span>
            <span className="mp-lightbox-count">
              {pad(open + 1)} <span>/ {pad(total)}</span>
            </span>
          </div>
        </div>
      )}
    </section>
  );
}
