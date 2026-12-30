import { CLINIC_INFO } from '../data/clinic';
import {
  ArrowRightIcon,
  ExternalLinkIcon,
  QuoteIcon,
  ShieldIcon,
} from './Icons';
import './TestimonialsSection.css';

export function TestimonialsSection() {
  const { testimonials, googleReviewsUrl, name: clinicName } = CLINIC_INFO;
  const hasVerifiedTestimonials = testimonials.length > 0;
  const hasGoogleReviewsLink = googleReviewsUrl.trim().length > 0;

  return (
    <section
      id="testimonials"
      className="testimonials-section"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="testimonials-header" data-reveal>
          <span className="eyebrow">Patient Perspectives</span>
          <h2 id="testimonials-heading" className="section-heading">
            Verified <em>patient feedback</em>
          </h2>
        </div>

        <div
          className="testimonials-card"
          data-reveal
          data-reveal-delay="1"
        >
          {hasVerifiedTestimonials ? (
            <>
              <div className="testimonials-grid">
                {testimonials.map((item) => (
                  <article key={item.id} className="testimonial-item">
                    <div className="testimonial-top">
                      <span className="testimonial-quote-mark" aria-hidden="true">
                        <QuoteIcon size={20} />
                      </span>
                      <span className="testimonial-treatment">
                        {item.treatment}
                      </span>
                    </div>

                    <blockquote className="testimonial-quote">
                      <p>&ldquo;{item.quote}&rdquo;</p>
                    </blockquote>

                    <footer className="testimonial-meta">
                      <span className="testimonial-author">
                        {item.patientName}
                      </span>
                      <span className="testimonial-source">
                        {item.source}
                        {item.dateLabel ? ` · ${item.dateLabel}` : ''}
                      </span>
                    </footer>
                  </article>
                ))}
              </div>

              <div className="testimonials-actions testimonials-actions--footer">
                <a href="#appointment" className="btn btn-primary">
                  <span>Schedule Your Visit</span>
                  <ArrowRightIcon size={16} />
                </a>
                {hasGoogleReviewsLink && (
                  <a
                    href={googleReviewsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    <span>Read Verified Google Reviews</span>
                    <ExternalLinkIcon size={16} />
                  </a>
                )}
              </div>
            </>
          ) : (
            <div className="testimonials-empty">
              <div className="testimonials-empty-main">
                <div className="testimonials-empty-badge-row">
                  <span className="testimonials-empty-icon" aria-hidden="true">
                    <QuoteIcon size={22} />
                  </span>
                  <span className="testimonials-empty-tag">
                    <ShieldIcon size={14} />
                    <span>Authenticity First</span>
                  </span>
                </div>

                <h3 className="testimonials-empty-title">
                  Verified Patient Reviews
                </h3>

                <p className="testimonials-empty-copy">
                  {clinicName} publishes only authentic, verified feedback
                  shared by real patients — never placeholder quotes or
                  invented ratings. Genuine patient reviews will appear here
                  once the clinic&apos;s verified review profile is connected.
                </p>
              </div>

              <div className="testimonials-empty-aside">
                <p className="testimonials-empty-prompt">
                  Have a question before your first visit, or ready to book a
                  consultation?
                </p>
                <div className="testimonials-actions">
                  <a href="#appointment" className="btn btn-primary">
                    <span>Schedule Your Visit</span>
                    <ArrowRightIcon size={16} />
                  </a>
                  {hasGoogleReviewsLink && (
                    <a
                      href={googleReviewsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                    >
                      <span>Read Verified Google Reviews</span>
                      <ExternalLinkIcon size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
