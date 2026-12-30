import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { CLINIC_INFO, NAV_LINKS, buildWhatsAppUrl } from '../data/clinic';
import { useScrollHeader } from '../hooks/useScrollHeader';
import {
  CalendarIcon,
  CloseIcon,
  MenuIcon,
  PhoneIcon,
  ToothEmblemIcon,
  WhatsAppIcon,
} from './Icons';
import './Header.css';

const DRAWER_ID = 'mobile-nav-drawer';

export default function Header() {
  const { hidden, scrolled, activeSection } = useScrollHeader();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);

  const close = useCallback((restoreFocus = false) => {
    setOpen(false);
    if (restoreFocus) toggleRef.current?.focus();
  }, []);

  // Body scroll lock + Escape + focus handling while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const body = document.body;
    const prevOverflow = body.style.overflow;
    const prevPad = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close(true);
      }
    };
    document.addEventListener('keydown', onKey);
    const t = window.setTimeout(() => {
      drawerRef.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    }, 60);

    return () => {
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPad;
      document.removeEventListener('keydown', onKey);
      window.clearTimeout(t);
    };
  }, [open, close]);

  // Close the drawer if the viewport grows to desktop width.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const whatsappHref = buildWhatsAppUrl(
    `Hello ${CLINIC_INFO.name}, I would like to enquire about an appointment.`,
  );
  const headerClass = [
    'site-header',
    hidden && !open ? 'is-hidden' : '',
    scrolled ? 'is-scrolled' : '',
    open ? 'is-drawer-open' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const drawer = (
    <>
      <div
        className={`nav-backdrop${open ? ' is-open' : ''}`}
        onClick={() => close()}
        aria-hidden="true"
      />
      <div
        id={DRAWER_ID}
        ref={drawerRef}
        className={`nav-drawer${open ? ' is-open' : ''}`}
        role="dialog"
        aria-modal={open ? 'true' : undefined}
        aria-label="Site navigation"
        aria-hidden={!open}
        {...(!open ? { inert: true } : {})}
      >
        <nav aria-label="Mobile navigation">
          <ul className="nav-drawer__list">
            {NAV_LINKS.map((link) => {
              const active = activeSection === link.href.replace('#', '');
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`nav-drawer__link${active ? ' is-active' : ''}`}
                    aria-current={active ? 'true' : undefined}
                    onClick={() => close()}
                  >
                    <span>{link.label}</span>
                    <span className="nav-drawer__dot" aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="nav-drawer__actions">
          <a href="#appointment" className="hdr-btn hdr-btn--primary hdr-btn--block" onClick={() => close()}>
            <CalendarIcon size={18} />
            Book Appointment
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hdr-btn hdr-btn--outline hdr-btn--block"
          >
            <WhatsAppIcon size={18} />
            WhatsApp Clinic
          </a>
          <a href={CLINIC_INFO.phoneHref} className="hdr-btn hdr-btn--outline hdr-btn--block">
            <PhoneIcon size={18} />
            Call Clinic
          </a>
        </div>
      </div>
    </>
  );

  return (
    <>
      <header className={headerClass}>
        <div className="site-header__inner">
          <a href="#home" className="brand" aria-label={`${CLINIC_INFO.name} — home`}>
            <span className="brand__emblem">
              <ToothEmblemIcon size={30} />
            </span>
            <span className="brand__text">
              <span className="brand__name">Abhishek Dental Care</span>
              <span className="brand__label" aria-hidden="true">
                CLINIC
              </span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Primary">
            <ul className="desktop-nav__list">
              {NAV_LINKS.map((link) => {
                const active = activeSection === link.href.replace('#', '');
                return (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={`desktop-nav__link${active ? ' is-active' : ''}`}
                      aria-current={active ? 'true' : undefined}
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="site-header__actions">
            <a
              href={CLINIC_INFO.phoneHref}
              className="phone-link"
              aria-label={`Call ${CLINIC_INFO.name}`}
              title="Call the clinic"
            >
              <PhoneIcon size={19} />
            </a>
            <a href="#appointment" className="hdr-btn hdr-btn--primary hdr-btn--book">
              <span className="hdr-btn__long">Book Appointment</span>
              <span className="hdr-btn__short" aria-hidden="true">
                Book
              </span>
            </a>
            <button
              ref={toggleRef}
              type="button"
              className={`burger${open ? ' is-open' : ''}`}
              aria-expanded={open}
              aria-controls={DRAWER_ID}
              aria-label="Toggle navigation menu"
              onClick={() => setOpen((v) => !v)}
            >
              <span className="burger__icon burger__icon--menu" aria-hidden="true">
                <MenuIcon size={24} />
              </span>
              <span className="burger__icon burger__icon--close" aria-hidden="true">
                <CloseIcon size={24} />
              </span>
            </button>
          </div>
        </div>
      </header>
      {typeof document !== 'undefined' ? createPortal(drawer, document.body) : null}
    </>
  );
}
