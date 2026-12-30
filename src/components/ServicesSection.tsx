import { useCallback, useRef, useState } from 'react';
import { CLINIC_SERVICES } from '../data/clinic';
import { CLINIC_MEDIA } from '../data/media';
import { ArrowRightIcon, CheckIcon, ChevronLeftIcon, ChevronRightIcon } from './Icons';
import './ServicesSection.css';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

const pad = (n: number) => String(n).padStart(2, '0');

export default function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const services = CLINIC_SERVICES;
  const total = services.length;
  const [index, setIndex] = useState(0);
  const spotlightRef = useRef<HTMLDivElement>(null);

  const active = services[index];
  const media = CLINIC_MEDIA[active.imageKey];

  const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const step = useCallback(
    (dir: 1 | -1) => setIndex((i) => (i + dir + total) % total),
    [total],
  );

  const selectCard = (i: number) => {
    setIndex(i);
    // Bring the spotlight back into view if the card sits far below it.
    const el = spotlightRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < 72 || rect.top > window.innerHeight * 0.45) {
      const y = rect.top + window.scrollY - 88;
      window.scrollTo({ top: Math.max(0, y), behavior: prefersReduced() ? 'auto' : 'smooth' });
    }
  };

  const enquire = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onSelectService(active.title);
    const target = document.getElementById('appointment');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' });
    }
  };

  return (
    <section id="services" className="services" aria-labelledby="services-heading">
      <div className="services__container">
        <header className="services__header" data-reveal>
          <div className="services__heading">
            <p className="services__eyebrow">OUR TREATMENTS</p>
            <h2 id="services-heading" className="services__title">
              Dental care for <em>every stage</em> of your smile
            </h2>
          </div>

          <div className="services__controls" aria-label="Treatment navigation">
            <div className="services__counter" aria-live="polite">
              <span className="services__counter-now">{pad(index + 1)}</span>
              <span className="services__counter-sep"> / </span>
              <span>{pad(total)}</span>
            </div>
            <div className="services__track" aria-hidden="true">
              <span
                className="services__track-fill"
                style={{ transform: `scaleX(${(index + 1) / total})` }}
              />
            </div>
            <div className="services__arrows">
              <button
                type="button"
                className="services__arrow"
                onClick={() => step(-1)}
                aria-label="Previous treatment"
              >
                <ChevronLeftIcon size={20} />
              </button>
              <button
                type="button"
                className="services__arrow"
                onClick={() => step(1)}
                aria-label="Next treatment"
              >
                <ChevronRightIcon size={20} />
              </button>
            </div>
          </div>
        </header>

        <div className="spotlight" ref={spotlightRef} data-reveal data-reveal-delay="1">
          <span className="spotlight__numeral" aria-hidden="true">
            {pad(index + 1)}
          </span>
          <div className="spotlight__body" key={active.id}>
            <figure className="spotlight__figure">
              <img
                src={media.src}
                srcSet={`${media.srcMobile} 640w, ${media.src} 1280w`}
                sizes="(min-width: 1024px) 560px, 100vw"
                width={media.width}
                height={media.height}
                alt={media.alt}
                loading="lazy"
                decoding="async"
              />
            </figure>

            <div className="spotlight__copy">
              <p className="spotlight__kicker">
                Treatment {pad(index + 1)}
              </p>
              <h3 className="spotlight__name">{active.title}</h3>
              <p className="spotlight__overview">{active.details || active.summary}</p>

              <ul className="spotlight__highlights">
                {active.highlights.slice(0, 3).map((h) => (
                  <li key={h}>
                    <span className="spotlight__check" aria-hidden="true">
                      <CheckIcon size={14} />
                    </span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <p className="spotlight__comfort">
                <strong>Comfort note · </strong>
                {active.comfortNote}
              </p>

              <a href="#appointment" className="spotlight__cta" onClick={enquire}>
                Enquire About This Treatment
                <ArrowRightIcon size={18} />
              </a>
            </div>
          </div>
        </div>

        <ul className="selector" aria-label="All treatments">
          {services.map((service, i) => {
            const isActive = i === index;
            return (
              <li key={service.id} data-reveal data-reveal-delay={String((i % 3) + 1)}>
                <button
                  type="button"
                  className={`selector__card${isActive ? ' is-active' : ''}`}
                  aria-pressed={isActive}
                  onClick={() => selectCard(i)}
                >
                  <span className="selector__bar" aria-hidden="true" />
                  <span className="selector__num">{pad(i + 1)}</span>
                  <span className="selector__title">{service.title}</span>
                  <span className="selector__summary">{service.summary}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
