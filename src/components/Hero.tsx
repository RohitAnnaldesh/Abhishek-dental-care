import { useCallback, useEffect, useRef, useState } from 'react';
import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinic';
import { CLINIC_MEDIA } from '../data/media';
import { ArrowDownIcon, CalendarIcon, WhatsAppIcon } from './Icons';
import './Hero.css';

const SLIDES = [
  { key: 'heroClinic', label: 'Clinic interior' },
  { key: 'equipmentSuite', label: 'Equipment suite' },
  { key: 'clinicReception', label: 'Clinic reception' },
] as const;

const ROTATE_MS = 6500;

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduceMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % SLIDES.length), ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion, active]);

  const onTabKey = useCallback((e: React.KeyboardEvent, index: number) => {
    let next = index;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % SLIDES.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index - 1 + SLIDES.length) % SLIDES.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = SLIDES.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${CLINIC_INFO.name}, I would like to know more about your dental treatments and book a visit.`,
  );

  return (
    <section
      id="home"
      className="hero"
      aria-label="Welcome to Abhishek Dental Care"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div
        className="hero__media"
        role="tabpanel"
        id="hero-slides"
        aria-labelledby={`hero-tab-${active}`}
      >
        {SLIDES.map((slide, i) => {
          const media = CLINIC_MEDIA[slide.key];
          const isFirst = i === 0;
          const isActive = i === active;
          return (
            <div
              key={slide.key}
              className={`hero__slide${isActive ? ' is-active' : ''}`}
              aria-hidden={!isActive}
            >
              <img
                className="hero__img"
                src={media.src}
                srcSet={`${media.srcMobile} 640w, ${media.src} 1280w`}
                sizes="(min-width: 768px) 100vw, 100vw"
                width={media.width}
                height={media.height}
                alt={isActive ? media.alt : ''}
                loading={isFirst ? 'eager' : 'lazy'}
                fetchPriority={isFirst ? 'high' : 'auto'}
                decoding={isFirst ? 'sync' : 'async'}
              />
            </div>
          );
        })}
        <div className="hero__scrim" aria-hidden="true" />
      </div>

      <div className="hero__content">
        <div className="hero__copy">
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-bar" aria-hidden="true" />
            <span>ABHISHEK DENTAL CARE · PATIENT-FIRST DENTISTRY</span>
          </p>
          <h1 className="hero__title">
            Calm, modern care for <em>healthy smiles</em>
          </h1>
          <p className="hero__lead">
            Thoughtful consultations, a clean and comfortable clinic, and clear guidance at every step —
            so every visit feels unhurried and reassuring.
          </p>
          <div className="hero__ctas">
            <a href="#appointment" className="hero-btn hero-btn--primary">
              <CalendarIcon size={18} />
              Book Appointment
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-btn hero-btn--ghost"
            >
              <WhatsAppIcon size={18} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      <div className="hero__bar">
        <div className="hero__bar-inner">
          <div className="hero__tabs" role="tablist" aria-label="Clinic atmosphere">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.key}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                id={`hero-tab-${i}`}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-controls="hero-slides"
                aria-label={`Show ${slide.label}`}
                tabIndex={i === active ? 0 : -1}
                className={`hero__tab${i === active ? ' is-active' : ''}`}
                onClick={() => setActive(i)}
                onKeyDown={(e) => onTabKey(e, i)}
              >
                <span className="hero__tab-pill" aria-hidden="true" />
              </button>
            ))}
            <span className="hero__tab-label" aria-hidden="true">
              {String(active + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')} ·{' '}
              {SLIDES[active].label}
            </span>
          </div>
          <a href="#services" className="hero__explore">
            Explore Treatments
            <ArrowDownIcon size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
