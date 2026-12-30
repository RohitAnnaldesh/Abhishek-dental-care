import { CLINIC_INFO, CLINIC_SERVICES, NAV_LINKS, buildWhatsAppUrl } from '../data/clinic';
import {
  ClockIcon,
  FacebookIcon,
  InstagramIcon,
  MapPinIcon,
  PhoneIcon,
  ToothEmblemIcon,
  WhatsAppIcon,
} from './Icons';
import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${CLINIC_INFO.name}, I have a question regarding dental care.`
  );

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container">
        <div className="footer-grid">
          {/* Column 1 (4 cols): Brand Identity */}
          <div className="footer-col footer-col--brand">
            <a href="#home" className="footer-brand" aria-label={`${CLINIC_INFO.name} — Back to top`}>
              <span className="footer-brand-mark" aria-hidden="true">
                <ToothEmblemIcon size={22} />
              </span>
              <span className="footer-brand-text">
                <span className="footer-brand-name">{CLINIC_INFO.name}</span>
                <span className="footer-brand-tagline">{CLINIC_INFO.shortTagline}</span>
              </span>
            </a>

            <p className="footer-summary">
              Thoughtful, gentle dental care focused on patient comfort, strict clinical
              hygiene, and clear, unhurried guidance for lasting oral health.
            </p>

            {CLINIC_INFO.isPlaceholderContact && (
              <p className="footer-placeholder-badge">
                Demo contact &amp; profile placeholders active — update in{' '}
                <code>src/data/clinic.ts</code> before publishing.
              </p>
            )}
          </div>

          {/* Column 2 (2 cols): Explore */}
          <nav className="footer-col footer-col--explore" aria-label="Footer navigation">
            <h2 className="footer-heading">Explore</h2>
            <ul className="footer-link-list">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#appointment" className="footer-link footer-link--accent">
                  Book Appointment
                </a>
              </li>
            </ul>
          </nav>

          {/* Column 3 (3 cols): Treatments */}
          <div className="footer-col footer-col--treatments">
            <h2 className="footer-heading">Treatments</h2>
            <ul className="footer-link-list">
              {CLINIC_SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="footer-link">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 (3 cols): Contact & Social */}
          <div className="footer-col footer-col--contact">
            <h2 className="footer-heading">Contact</h2>

            <ul className="footer-contact-list">
              <li>
                <a href={CLINIC_INFO.phoneHref} className="footer-contact-item">
                  <PhoneIcon size={16} className="footer-contact-icon" />
                  <span>{CLINIC_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-item"
                >
                  <WhatsAppIcon size={16} className="footer-contact-icon" />
                  <span>WhatsApp Clinic</span>
                </a>
              </li>
              <li className="footer-contact-static">
                <MapPinIcon size={16} className="footer-contact-icon" />
                <span>{CLINIC_INFO.addressLines.join(', ')}</span>
              </li>
              <li className="footer-contact-static">
                <ClockIcon size={16} className="footer-contact-icon" />
                <span>
                  {CLINIC_INFO.openingHours
                    .map((entry) => `${entry.day}: ${entry.hours}`)
                    .join(' · ')}
                </span>
              </li>
            </ul>

            <div className="footer-social" aria-label="Clinic links and social profiles">
              <a
                href={CLINIC_INFO.socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="WhatsApp"
              >
                <WhatsAppIcon size={18} />
              </a>
              <a
                href={CLINIC_INFO.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Instagram"
              >
                <InstagramIcon size={18} />
              </a>
              <a
                href={CLINIC_INFO.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Facebook"
              >
                <FacebookIcon size={18} />
              </a>
              <a
                href={CLINIC_INFO.socialLinks.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-btn"
                aria-label="Google Maps directions"
              >
                <MapPinIcon size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <p className="footer-clinical-note">
            Information provided on this website is for general patient guidance and does not
            substitute an in-person dental examination.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
