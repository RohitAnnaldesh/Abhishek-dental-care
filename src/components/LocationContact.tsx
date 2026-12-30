import { CLINIC_INFO, buildWhatsAppUrl } from '../data/clinic';
import {
  ClockIcon,
  ExternalLinkIcon,
  MapPinIcon,
  PhoneIcon,
  WhatsAppIcon,
} from './Icons';
import './LocationContact.css';

export function LocationContact() {
  const hasEmbedUrl = CLINIC_INFO.googleMapsEmbedUrl.trim().length > 0;
  const whatsappUrl = buildWhatsAppUrl(
    `Hello ${CLINIC_INFO.name}, could you please share directions and clinic timings?`
  );

  return (
    <section
      id="contact"
      className="location-section"
      aria-labelledby="location-heading"
    >
      <div className="container">
        <header className="location-header" data-reveal="">
          <span className="eyebrow">Visit the Clinic</span>
          <h2 id="location-heading" className="section-heading">
            Easy to reach, welcoming from the <em>moment you arrive</em>
          </h2>
        </header>

        <div className="location-grid">
          {/* Left 5 cols: White Clinical Details Card */}
          <div className="location-info-card" data-reveal="">
            <div className="location-info-groups">
              {/* Address */}
              <div className="location-info-block">
                <div className="location-block-heading">
                  <MapPinIcon size={18} className="location-block-icon" />
                  <h3>Clinic Address</h3>
                </div>
                <address className="location-address">
                  <span className="location-clinic-name">{CLINIC_INFO.name}</span>
                  {CLINIC_INFO.addressLines.map((line) => (
                    <span key={line}>{line}</span>
                  ))}
                </address>
              </div>

              {/* Direct Contact */}
              <div className="location-info-block">
                <div className="location-block-heading">
                  <PhoneIcon size={18} className="location-block-icon" />
                  <h3>Phone &amp; WhatsApp</h3>
                </div>
                <div className="location-contact-links">
                  <a href={CLINIC_INFO.phoneHref} className="location-contact-link">
                    <PhoneIcon size={16} />
                    <span>{CLINIC_INFO.phoneDisplay}</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="location-contact-link"
                  >
                    <WhatsAppIcon size={16} />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Opening Hours */}
              <div className="location-info-block">
                <div className="location-block-heading">
                  <ClockIcon size={18} className="location-block-icon" />
                  <h3>Opening Hours</h3>
                </div>
                <table className="location-hours-table" aria-label="Clinic opening hours">
                  <tbody>
                    {CLINIC_INFO.openingHours.map((row) => (
                      <tr
                        key={row.day}
                        className={row.isClosed ? 'location-hours-row--closed' : undefined}
                      >
                        <th scope="row">{row.day}</th>
                        <td>{row.hours}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="location-info-footer">
              {CLINIC_INFO.isPlaceholderContact && (
                <p className="location-placeholder-note">
                  Address, phone, and hours are placeholders — update verified clinic details
                  in <code>src/data/clinic.ts</code>.
                </p>
              )}

              <a
                href={CLINIC_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-navy location-directions-btn"
              >
                <MapPinIcon size={18} />
                <span>Get Directions</span>
              </a>
            </div>
          </div>

          {/* Right 7 cols: Google Maps Frame or Refined Architectural Placeholder */}
          <div className="location-map-card" data-reveal="" data-reveal-delay="1">
            {hasEmbedUrl ? (
              <iframe
                title={`${CLINIC_INFO.name} location on Google Maps`}
                src={CLINIC_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="location-map-iframe"
              />
            ) : (
              <div className="location-map-placeholder">
                {/* Subtle architectural street/route illustration */}
                <svg
                  className="location-map-art"
                  viewBox="0 0 640 420"
                  fill="none"
                  aria-hidden="true"
                  preserveAspectRatio="xMidYMid slice"
                >
                  <rect width="640" height="420" fill="#F4F9FD" />
                  <path
                    d="M-20 110 L240 165 L410 120 L660 175"
                    stroke="#CFE3F2"
                    strokeWidth="12"
                    strokeLinecap="round"
                  />
                  <path
                    d="M120 -10 L175 152 L215 430"
                    stroke="#CFE3F2"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />
                  <path
                    d="M445 -10 L410 120 L365 280 L380 430"
                    stroke="#DCECF7"
                    strokeWidth="9"
                    strokeLinecap="round"
                  />
                  <path
                    d="M-10 305 L205 270 L365 280 L660 250"
                    stroke="#DCECF7"
                    strokeWidth="8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M175 152 L292 178 L320 212"
                    stroke="#0084C2"
                    strokeWidth="3"
                    strokeDasharray="6 6"
                    strokeLinecap="round"
                    strokeOpacity="0.65"
                  />
                  <circle cx="175" cy="152" r="5" fill="#0A2540" fillOpacity="0.35" />
                  <circle cx="320" cy="212" r="40" fill="#0084C2" fillOpacity="0.09" />
                  <circle cx="320" cy="212" r="22" fill="#0084C2" fillOpacity="0.16" />
                </svg>

                <div className="location-map-overlay-card">
                  <div className="location-map-pin-badge" aria-hidden="true">
                    <MapPinIcon size={22} />
                  </div>

                  <p className="location-map-kicker">Clinic Location Map</p>
                  <h3 className="location-map-title">{CLINIC_INFO.name}</h3>
                  <p className="location-map-address">
                    {CLINIC_INFO.addressLines.join(', ')}
                  </p>

                  <a
                    href={CLINIC_INFO.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary location-map-btn"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLinkIcon size={17} />
                  </a>

                  <p className="location-map-caption">
                    Google Maps embed ready — add verified Maps embed URL in{' '}
                    <code>clinic.ts</code>
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default LocationContact;
