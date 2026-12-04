import { useState, useId } from 'react';
import PageHero from '../components/common/PageHero';
import DarshanBar from '../components/features/DarshanBar';
import SectionHeader from '../components/common/SectionHeader';
import usePageMeta from '../hooks/usePageMeta';
import { TEMPLE_INFO } from '../utils/constants';
import { buildWhatsAppLink, buildTelLink } from '../utils/helpers';

const linkStyle = { color: 'var(--medium-brown)', textDecoration: 'none' };

export default function Contact() {
  usePageMeta(
    'Contact Us & Location Map | Kannamcodu Sree Subrahmanya Swami Temple',
    'Get in touch with Kannamcodu Sree Subrahmanya Swami Temple, Vettikkavala, Kottarakkara. Phone helpline, WhatsApp, email, and Google Maps directions.'
  );

  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [opened, setOpened] = useState(false);

  const uid = useId();
  const ids = {
    name: `${uid}-name`,
    email: `${uid}-email`,
    subject: `${uid}-subject`,
    message: `${uid}-message`,
  };

  const update = (field) => (e) => setFormData((prev) => ({ ...prev, [field]: e.target.value }));

  // Opens WhatsApp with the message prefilled; the user taps Send themselves.
  const handleSubmit = (e) => {
    e.preventDefault();
    const text =
      `Namaskaram, I am contacting you from the temple website.\n` +
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Subject: ${formData.subject}\n\n` +
      `${formData.message}`;
    window.open(buildWhatsAppLink(text), '_blank', 'noopener,noreferrer');
    setOpened(true);
  };

  return (
    <>
      <PageHero
        title="Contact Us"
        subtitle="ഞങ്ങളെ ബന്ധപ്പെടുക"
        bgImage="/images/temple/temple-front.webp"
      />

      <DarshanBar />

      <section className="contact-section py-5">
        <div className="container">
          <SectionHeader
            label="Get in Touch"
            title="Contact Us"
            titleMal="ക്ഷേത്ര വിവരങ്ങളും വിലാസവും"
          />

          <div className="row g-5">
            <div className="col-lg-5">
              <div
                className="map-wrapper mb-4 rounded-4 overflow-hidden shadow-sm border"
                style={{ borderColor: 'var(--border-gold)' }}
              >
                <iframe
                  src={TEMPLE_INFO.location.mapsEmbedUrl}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="Temple location map"
                  style={{ border: 0, width: '100%', height: '320px' }}
                ></iframe>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon-wrap">
                  <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
                </div>
                <div className="contact-info-text">
                  <strong>
                    Address / <span lang="ml">വിലാസം</span>
                  </strong>
                  {TEMPLE_INFO.location.address}
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon-wrap">
                  <i className="fas fa-phone-alt" aria-hidden="true"></i>
                </div>
                <div className="contact-info-text">
                  <strong>
                    Phone / <span lang="ml">ഫോൺ</span>
                  </strong>
                  <a href={buildTelLink(TEMPLE_INFO.phones[0].raw)} style={linkStyle}>
                    {TEMPLE_INFO.phones[0].display}
                  </a>
                  <br />
                  <a href={buildTelLink(TEMPLE_INFO.phones[1].raw)} style={linkStyle}>
                    {TEMPLE_INFO.phones[1].display}
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon-wrap">
                  <i className="fas fa-envelope" aria-hidden="true"></i>
                </div>
                <div className="contact-info-text">
                  <strong>Email</strong>
                  <a href={`mailto:${TEMPLE_INFO.email}`} style={linkStyle}>
                    {TEMPLE_INFO.email}
                  </a>
                </div>
              </div>

              <div className="contact-info-item">
                <div className="contact-icon-wrap">
                  <i className="fas fa-clock" aria-hidden="true"></i>
                </div>
                <div className="contact-info-text">
                  <strong>
                    Darshan Timings / <span lang="ml">ദർശന സമയം</span>
                  </strong>
                  <span style={{ fontFamily: 'var(--font-malayalam)' }}>
                    {TEMPLE_INFO.darshan.morning.start} – {TEMPLE_INFO.darshan.morning.end}{' '}
                    &nbsp;|&nbsp; {TEMPLE_INFO.darshan.evening.start} –{' '}
                    {TEMPLE_INFO.darshan.evening.end}
                  </span>
                </div>
              </div>

              <div className="contact-info-item">
                <div
                  className="contact-icon-wrap"
                  style={{ background: 'linear-gradient(135deg,#25D366,#128C7E)' }}
                >
                  <i className="fab fa-whatsapp" aria-hidden="true"></i>
                </div>
                <div className="contact-info-text">
                  <strong>WhatsApp Helpline</strong>
                  <a
                    href={buildWhatsAppLink(
                      'Namaskaram, I am contacting you from the temple website.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={linkStyle}
                  >
                    {TEMPLE_INFO.whatsapp.display}
                  </a>
                </div>
              </div>
            </div>

            <div className="col-lg-7">
              <div
                className="contact-form-card shadow-sm p-4 p-md-5 rounded-4 bg-white border"
                style={{ borderColor: 'var(--border-gold)' }}
              >
                <h2
                  style={{
                    fontFamily: 'var(--font-heading)',
                    color: 'var(--dark-brown)',
                    marginBottom: '1.5rem',
                    fontSize: '1.15rem',
                  }}
                >
                  <i className="fas fa-paper-plane text-warning me-2" aria-hidden="true"></i>
                  Send a Message / <span lang="ml">സന്ദേശം അയക്കുക</span>
                </h2>

                {opened && (
                  <div className="alert alert-success p-3 rounded-3 mb-4" role="status">
                    <strong>WhatsApp has been opened with your message.</strong> Please tap Send
                    there to deliver it. If nothing opened, call the temple on{' '}
                    {TEMPLE_INFO.phones[0].display}.
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <label htmlFor={ids.name} className="form-label">
                        Your Name / <span lang="ml">പേര്</span>
                      </label>
                      <input
                        id={ids.name}
                        type="text"
                        className="form-control"
                        autoComplete="name"
                        required
                        value={formData.name}
                        onChange={update('name')}
                        placeholder="Enter your name"
                      />
                    </div>
                    <div className="col-md-6">
                      <label htmlFor={ids.email} className="form-label">
                        Email Address
                      </label>
                      <input
                        id={ids.email}
                        type="email"
                        className="form-control"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={update('email')}
                        placeholder="Enter your email"
                      />
                    </div>
                    <div className="col-12">
                      <label htmlFor={ids.subject} className="form-label">
                        Subject / <span lang="ml">വിഷയം</span>
                      </label>
                      <input
                        id={ids.subject}
                        type="text"
                        className="form-control"
                        required
                        value={formData.subject}
                        onChange={update('subject')}
                        placeholder="Message subject"
                      />
                    </div>
                    <div className="col-12">
                      <label htmlFor={ids.message} className="form-label">
                        Message / <span lang="ml">സന്ദേശം</span>
                      </label>
                      <textarea
                        id={ids.message}
                        className="form-control"
                        rows="6"
                        required
                        value={formData.message}
                        onChange={update('message')}
                        placeholder="Write your message here..."
                      ></textarea>
                    </div>
                    <div className="col-12">
                      <button type="submit" className="btn-temple btn w-100 py-3">
                        <i className="fab fa-whatsapp me-2" aria-hidden="true"></i>
                        Send via WhatsApp
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}