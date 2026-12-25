'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import gsap from 'gsap';
import Navigation from '@/app/components/Navigation';
import Footer from '@/app/components/Footer';
import { RoseFlourish, CupFlourish, BeanFlourish } from '@/app/components/Flourishes';
import EventsReel, { type ReelEvent } from './EventsReel';
import MomentsGallery, { type Snapshot } from './MomentsGallery';
import './page.css';

/* --- Data ------------------------------------------- */

const events: ReelEvent[] = [
    
  {
    id: 1,
    title: 'Tuscany Rose Watch Trading Show',
    venue: 'Englishtown',
    location: 'Monmouth County, NJ',
    type: 'Pop-up',
    date: 'May 2026',
    image: '/watch.jpeg',
  },
  {
    id: 2,
    title: 'Zafar Bro’s x PSA Rutgers x Motherland PK',
    venue: 'Rooftop at The Standard',
    location: 'Hoboken, NJ',
    type: 'Brand Activation',
    date: 'February 2026',
    image: '/zafar.jpeg',
  },
  {
    id: 3,
    title: 'Dinner at Hills',
    venue: 'Hill of Herats',
    location: 'Washington Valley Rd, NJ',
    type: 'Private Party',
    date: 'March 2026',
    image: '/Bar.png',
  },
  {
    id: 4,
    title: 'Namkeen Suhoor',
    venue: 'Benervyck Rd Lake Hiawatha',
    location: 'Parsippany–Troy Hills Township, NJ',
    type: 'Pop-up',
    date: 'March 2026',
    image: '/capos1.PNG',
  },
  {
    id: 5,
    title: 'Pakistan Day Parade',
    venue: ' Grove Ave & Oak Tree Rd',
    location: 'Edison, NJ',
    type: 'Pop-up',
    date: 'August 2025',
    image: '/parade.png',
  },
  
  
  {
    id: 6,
    title: 'Zayan’s Coffee Corral',
    venue: 'Private Venue',
    location: 'New Jersey',
    type: 'Birthday Party',
    date: 'October 2025',
    image: '/zayan.jpg',
  },
];

/* --- Snapshots (photo gallery) ---------------------
   First photo is the large feature tile. Edit captions/tags freely. */

const snapshots: Snapshot[] = [
  { src: '/moments-4-.jpeg',    tag: 'Wedding',     caption: 'A wedding-day pour' },
  { src: '/moments-1-add.jpeg', tag: 'Watch Show',  caption: 'Iced lattes, all smiles' },
  { src: '/moments-3-.jpeg',    tag: 'Collab',      caption: 'Motherland × Rumaani menu' },
  { src: '/moments-2-.jpeg',    tag: 'Pop-up',      caption: 'Rose saffron, after dark' },
  { src: '/moments-5-.jpeg',    tag: 'Watch Show',  caption: 'Good company, better coffee' },
];

/* --- Testimonials ---------------------------------- */

interface Testimonial {
  id: number;
  quote: string;
  author: string;
  role: string;
  event: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    quote:
      'The team has real craft, you can taste it. From the tiramisu latte to how carefully they poured each cup, it was clearly built by people who love what they do.',
    author: 'Hasan Zafar',
    role: 'Founder, Namkeen',
    event: 'Collab Pop-up · May 2026',
  },
  {
    id: 2,
    quote:
      'Working with Capo’s was effortless. They arrived early, set up beautifully, and treated every one of our 300 attendees like a VIP. Our team is already asking when they’ll be back.',
    author: 'Annika Huq',
    role: 'Head of Events',
    event: 'Corporate · April 2026',
  },
  {
    id: 3,
    quote:
      'Capo’s made our wedding morning feel like a boutique café. Every guest asked where the coffee was from, the rose saffron latte stole the show.',
    author: 'Sana & Adil',
    role: 'Bride & Groom',
    event: 'Long Island, NY · May 2026',
  },
];

/* ===================================================
   Page
   =================================================== */

export default function MomentsPage() {
  const router = useRouter();
  const heroRef      = useRef<HTMLElement>(null);
  const testiRef     = useRef<HTMLElement>(null);
  const [activeTesti, setActiveTesti] = useState(0);

  const goToBooking = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    sessionStorage.setItem('scrollTo', 'booking');
    router.push('/');
  }, [router]);

  /* Hero reveal ---------------------------------- */
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const rule    = el.querySelector('[data-hero-rule]');
    const eyebrow = el.querySelector('[data-hero-eyebrow]');
    const title   = el.querySelectorAll('[data-hero-title-line]');
    const meta    = el.querySelector('[data-hero-meta]');
    const rose    = el.querySelector('[data-hero-rose]');

    gsap.set([rule, eyebrow, title, meta, rose], { opacity: 0, y: 30 });
    gsap.set(rule, { scaleX: 0, transformOrigin: 'left center', opacity: 1 });

    gsap.timeline({ delay: 0.15 })
      .to(rule,    { scaleX: 1, duration: 1.1, ease: 'expo.out' })
      .to(eyebrow, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, '-=0.65')
      .to(title,   { opacity: 1, y: 0, duration: 0.9, stagger: 0.09, ease: 'expo.out' }, '-=0.45')
      .to(meta,    { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' }, '-=0.55')
      .to(rose,    { opacity: 0.75, y: 0, duration: 1.2, ease: 'expo.out' }, '-=0.9');
  }, []);

  /* Testimonial auto-rotate ---------------------- */
  useEffect(() => {
    if (typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => {
      setActiveTesti((prev) => (prev + 1) % testimonials.length);
    }, 7000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mp-page">
      <Navigation />

      {/* ======= HERO ======= */}
      <section className="mp-hero" ref={heroRef}>
        {/* Corner flourishes */}
        <RoseFlourish
          data-hero-rose
          className="mp-hero-rose"
          size={220}
          aria-hidden
        />
        <BeanFlourish className="mp-hero-bean mp-hero-bean--1" size={20} />
        <BeanFlourish className="mp-hero-bean mp-hero-bean--2" size={16} />

        <div data-hero-rule className="mp-hero-rule" aria-hidden />

        <div className="mp-hero-inner">
          <span data-hero-eyebrow className="mp-hero-eyebrow t-h6">
            <span>Portfolio</span>
            <span className="mp-eyebrow-dot" aria-hidden />
            <span>Moments captured, stories poured</span>
          </span>

          <h1 className="mp-hero-title">
            <span data-hero-title-line className="mp-hero-title-line">
              Every event
            </span>
            <span data-hero-title-line className="mp-hero-title-line mp-hero-title-italic">
              a new story.
            </span>
          </h1>

          <div data-hero-meta className="mp-hero-meta">
            <div className="mp-hero-meta-item">
              <span className="mp-hero-meta-label t-h6">Featured</span>
              <span className="mp-hero-meta-value">{events.length} Events</span>
            </div>
            <div className="mp-hero-meta-divider" aria-hidden />
            <div className="mp-hero-meta-item">
              <span className="mp-hero-meta-label t-h6">Snapshots</span>
              <span className="mp-hero-meta-value">{snapshots.length} Photos</span>
            </div>
            <div className="mp-hero-meta-divider" aria-hidden />
            <div className="mp-hero-meta-item">
              <span className="mp-hero-meta-label t-h6">Voices</span>
              <span className="mp-hero-meta-value">{testimonials.length} Testimonials</span>
            </div>
            <div className="mp-hero-meta-divider" aria-hidden />
            <div className="mp-hero-meta-item">
              <span className="mp-hero-meta-label t-h6">Region</span>
              <span className="mp-hero-meta-value">Tri-State Area</span>
            </div>
          </div>
        </div>
      </section>

      {/* ======= RECENT EVENTS — arrow-controlled showcase ======= */}
      <EventsReel events={events} />

      {/* ======= SNAPSHOTS — photo gallery ======= */}
      <MomentsGallery photos={snapshots} />

      {/* ======= TESTIMONIALS ======= */}
      <section id="testimonials" className="mp-testi" ref={testiRef}>
        <CupFlourish className="mp-testi-cup" size={140} aria-hidden />

        <div className="mp-section-head">
          <div className="mp-section-head-left">
            <span className="mp-section-eyebrow t-h6">Testimonials</span>
            <h2 className="mp-section-title t-h2">
              <i>Words</i> from our guests
            </h2>
          </div>
        </div>

        <div className="mp-testi-frame">
          <div
            className="mp-testi-track"
            style={{ transform: `translateX(-${activeTesti * 100}%)` }}
          >
            {testimonials.map((t) => (
              <blockquote key={t.id} className="mp-testi-slide">
                <span className="mp-testi-mark" aria-hidden>&ldquo;</span>
                <p className="mp-testi-quote">{t.quote}</p>
                <footer className="mp-testi-foot">
                  <div className="mp-testi-line" aria-hidden />
                  <div className="mp-testi-author">
                    <cite className="mp-testi-name">{t.author}</cite>
                    <span className="mp-testi-role">
                      {t.role} · {t.event}
                    </span>
                  </div>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>

        {/* Dots — clickable indicators */}
        <div className="mp-testi-dots">
          {testimonials.map((_, i) => (
            <button
              key={i}
              className={`mp-testi-dot${i === activeTesti ? ' is-active' : ''}`}
              onClick={() => setActiveTesti(i)}
              aria-label={`Testimonial ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ======= CTA STRIP ======= */}
      <section className="mp-cta">
        <div className="mp-cta-inner">
          <RoseFlourish className="mp-cta-rose" size={100} aria-hidden />
          <span className="mp-cta-eyebrow t-h6">Your Moment</span>
          <h2 className="mp-cta-title">
            Ready to write the next chapter?
          </h2>
          <p className="mp-cta-sub">
            Whether it&apos;s twenty guests or two thousand, we&apos;d love to
            hear about your event and pour something unforgettable.
          </p>
          <div className="mp-cta-actions">
            <a
              href="#"
              className="btn-primary mp-cta-btn"
              onClick={goToBooking}
            >
              <span>Book Your Event</span>
              <span className="mp-cta-arrow" aria-hidden>→</span>
            </a>
            <Link href="/catering" className="mp-cta-link t-h6">
              Explore the menu →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
