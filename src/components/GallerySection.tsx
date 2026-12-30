import { useCallback, useEffect, useRef, useState } from 'react';
import type { CSSProperties, MouseEvent as ReactMouseEvent } from 'react';
import { GALLERY_MEDIA } from '../data/media';
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from './Icons';
import './GallerySection.css';

function formatIndex(index: number): string {
  return String(index + 1).padStart(2, '0');
}

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerIndexRef = useRef<number | null>(null);

  const totalItems = GALLERY_MEDIA.length;
  const activeItem = activeIndex !== null ? GALLERY_MEDIA[activeIndex] : null;

  const openLightbox = useCallback((index: number) => {
    lastTriggerIndexRef.current = index;
    setActiveIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || totalItems === 0) return null;
      return (prev - 1 + totalItems) % totalItems;
    });
  }, [totalItems]);

  const showNext = useCallback(() => {
    setActiveIndex((prev) => {
      if (prev === null || totalItems === 0) return null;
      return (prev + 1) % totalItems;
    });
  }, [totalItems]);

  // Body scroll lock, keyboard navigation, and focus trap while lightbox is open
  useEffect(() => {
    if (activeIndex === null) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move focus into the dialog
    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        closeLightbox();
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrevious();
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => {
          const style = window.getComputedStyle(el);
          return (
            style.display !== 'none' &&
            style.visibility !== 'hidden' &&
            el.getClientRects().length > 0
          );
        });
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const activeEl = document.activeElement as HTMLElement | null;

        if (!activeEl || !focusables.includes(activeEl)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && activeEl === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && activeEl === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.cancelAnimationFrame(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;

      const returnIndex = lastTriggerIndexRef.current;
      if (returnIndex !== null) {
        triggerRefs.current[returnIndex]?.focus();
      }
    };
  }, [activeIndex !== null, closeLightbox, showPrevious, showNext]);

  const handleBackdropClick = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      closeLightbox();
    }
  };

  return (
    <section id="gallery" className="gallery-section" aria-labelledby="gallery-heading">
      <div className="container">
        <header className="gallery-header" data-reveal="">
          <div className="gallery-header-main">
            <span className="eyebrow">Inside the Clinic</span>
            <h2 id="gallery-heading" className="section-heading">
              A calm, spotless space built for <em>patient ease</em>
            </h2>
          </div>
          <div className="gallery-header-aside">
            <p className="gallery-lead">
              Natural daylight, orderly treatment rooms, and dedicated sterilization
              spaces — designed so every visit feels peaceful, clean, and reassuring.
            </p>
            <p className="gallery-hint" aria-hidden="true">
              <span>{formatIndex(totalItems - 1)} views</span>
              <span className="gallery-hint-dot" />
              <span>Select any photo to inspect</span>
            </p>
          </div>
        </header>

        <div className="gallery-grid" role="list">
          {GALLERY_MEDIA.map((item, index) => {
            const delay = index % 3 === 0 ? undefined : String((index % 3) as 1 | 2);
            const tileClass =
              index === 0
                ? 'gallery-card gallery-card--featured'
                : index === 1
                  ? 'gallery-card gallery-card--secondary'
                  : 'gallery-card gallery-card--standard';

            const frameStyle = {
              '--media-aspect': `${item.width} / ${item.height}`,
            } as CSSProperties;

            return (
              <figure
                key={item.id}
                role="listitem"
                className={tileClass}
                data-reveal=""
                data-reveal-delay={delay}
              >
                <button
                  ref={(el) => {
                    triggerRefs.current[index] = el;
                  }}
                  type="button"
                  className="gallery-trigger"
                  onClick={() => openLightbox(index)}
                  aria-label={`View larger photograph: ${item.caption} (${item.category})`}
                >
                  <span className="gallery-frame" style={frameStyle}>
                    <img
                      src={item.src}
                      srcSet={`${item.srcMobile} 640w, ${item.src} 1280w`}
                      sizes={
                        index === 0
                          ? '(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), 680px'
                          : index === 1
                            ? '(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 44px), 480px'
                            : '(max-width: 639px) calc(100vw - 40px), (max-width: 1023px) calc(50vw - 44px), 380px'
                      }
                      width={item.width}
                      height={item.height}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="gallery-img"
                    />
                    <span className="gallery-zoom-pill" aria-hidden="true">
                      View
                    </span>
                  </span>
                </button>

                <figcaption className="gallery-meta">
                  <div className="gallery-meta-row">
                    <span className="gallery-index">{formatIndex(index)}</span>
                    <span className="gallery-category">{item.category}</span>
                  </div>
                  <p className="gallery-caption">{item.caption}</p>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {activeIndex !== null && activeItem && (
        <div
          className="gallery-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          aria-describedby="gallery-lightbox-counter"
          onClick={handleBackdropClick}
        >
          <div className="gallery-lightbox-shell" ref={dialogRef}>
            <div className="gallery-lightbox-topbar">
              <div className="gallery-lightbox-status">
                <span id="gallery-lightbox-counter" className="gallery-lightbox-counter">
                  {formatIndex(activeIndex)} / {formatIndex(totalItems - 1)}
                </span>
                <span className="gallery-lightbox-divider" aria-hidden="true" />
                <span className="gallery-lightbox-category">{activeItem.category}</span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                className="gallery-lightbox-close"
                onClick={closeLightbox}
                aria-label="Close photograph preview"
              >
                <CloseIcon size={20} />
              </button>
            </div>

            <div className="gallery-lightbox-stage">
              <button
                type="button"
                className="gallery-lightbox-nav gallery-lightbox-nav--prev"
                onClick={showPrevious}
                aria-label="Previous photograph"
              >
                <ChevronLeftIcon size={22} />
              </button>

              <div className="gallery-lightbox-frame">
                <img
                  key={activeItem.id}
                  src={activeItem.src}
                  width={activeItem.width}
                  height={activeItem.height}
                  alt={activeItem.alt}
                  decoding="async"
                  className="gallery-lightbox-img"
                />
              </div>

              <button
                type="button"
                className="gallery-lightbox-nav gallery-lightbox-nav--next"
                onClick={showNext}
                aria-label="Next photograph"
              >
                <ChevronRightIcon size={22} />
              </button>
            </div>

            <div className="gallery-lightbox-footer">
              <p id="gallery-lightbox-title" className="gallery-lightbox-caption">
                {activeItem.caption}
              </p>

              <div className="gallery-lightbox-mobile-nav">
                <button
                  type="button"
                  className="gallery-lightbox-pill-btn"
                  onClick={showPrevious}
                  aria-label="Previous photograph"
                >
                  <ChevronLeftIcon size={18} />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  className="gallery-lightbox-pill-btn"
                  onClick={showNext}
                  aria-label="Next photograph"
                >
                  <span>Next</span>
                  <ChevronRightIcon size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

export default GallerySection;
