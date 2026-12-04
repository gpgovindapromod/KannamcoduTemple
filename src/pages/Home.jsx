import React, { useState, useEffect, useRef, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import DarshanBar from '../components/features/DarshanBar';
import SectionHeader from '../components/common/SectionHeader';
import GalleryGrid from '../components/cards/GalleryGrid';
import EventFeatureCard from '../components/cards/EventFeatureCard';
import ShinyText from '../components/common/reactbits/ShinyText';
import AnimatedContent from '../components/common/reactbits/AnimatedContent';
import usePageMeta from '../hooks/usePageMeta';
import { TEMPLE_INFO } from '../utils/constants';
import { buildTelLink } from '../utils/helpers';

// Below-the-fold / decorative: kept out of the initial bundle
const InteractiveDevotion = lazy(() => import('../components/features/InteractiveDevotion'));
const GoldenParticles = lazy(() => import('../components/features/GoldenParticles'));

const TEMPLE_YEARS = 125;

// TODO: replace each alt with a real description of the photo
const CAROUSEL = [
  { src: '/images/1.webp', alt: 'Kannamcodu Subrahmanya Swami Temple, view 1' },
  { src: '/images/2.webp', alt: 'Kannamcodu Subrahmanya Swami Temple, view 2' },
  { src: '/images/3.webp', alt: 'Kannamcodu Subrahmanya Swami Temple, view 3' },
  { src: '/images/4.webp', alt: 'Kannamcodu Subrahmanya Swami Temple, view 4' },
  { src: '/images/5.webp', alt: 'Kannamcodu Subrahmanya Swami Temple, view 5' },
  { src: '/images/6.webp', alt: 'Kannamcodu Subrahmanya Swami Temple, view 6' },
];

const TEMPLE_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'HinduTemple',
  name: 'Kannamcodu Sree Subrahmanya Swami Temple',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Vettikkavala, Kottarakkara',
    addressRegion: 'Kerala',
    addressCountry: 'IN',
  },
  telephone: TEMPLE_INFO.phones[0].display,
};

/** Mounts children only once the placeholder nears the viewport. */
function LazyOnView({ children, minHeight = 700 }) {
  const ref = useRef(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: '600px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ minHeight: show ? undefined : minHeight }}>
      {show && <Suspense fallback={null}>{children}</Suspense>}
    </div>
  );
}

/** Mounts children when the browser is idle, so decoration never competes with LCP. */
function IdleMount({ children }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let id;
    if ('requestIdleCallback' in window) {
      id = window.requestIdleCallback(() => setReady(true), { timeout: 1500 });
      return () => window.cancelIdleCallback(id);
    }
    id = setTimeout(() => setReady(true), 800);
    return () => clearTimeout(id);
  }, []);

  return ready ? <Suspense fallback={null}>{children}</Suspense> : null;
}

export default function Home() {
  usePageMeta(
    'Kannamcodu Sree Subrahmanya Swami Temple | Official Portal',
    'Official website of Kannamcodu Sree Subrahmanya Swami Temple, Vettikkavala, Kottarakkara, Kollam, Kerala. 125+ years of divine sanctity, rituals, festivals, and darshan.'
  );

  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(
    () =>
      typeof window !== 'undefined' &&
      !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
  const [carouselInView, setCarouselInView] = useState(false);
  const carouselRef = useRef(null);

  const total = CAROUSEL.length;
  const goToSlide = (idx) => setActiveSlide(idx);
  const prevSlide = () => setActiveSlide((p) => (p - 1 + total) % total);
  const nextSlide = () => setActiveSlide((p) => (p + 1) % total);

  // Track whether the carousel is on screen
  useEffect(() => {
    const el = carouselRef.current;
    if (!el || !('IntersectionObserver' in window)) {
      setCarouselInView(true);
      return;
    }
    const io = new IntersectionObserver(([e]) => setCarouselInView(e.isIntersecting), {
      threshold: 0.2,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-advance only when visible, tab active, and not paused
  useEffect(() => {
    if (paused || !carouselInView) return;
    const timer = setInterval(() => {
      if (!document.hidden) setActiveSlide((p) => (p + 1) % total);
    }, 3500);
    return () => clearInterval(timer);
  }, [paused, carouselInView, total]);

  // Prefetch the next slide so the fade never shows an unloaded image
  useEffect(() => {
    const img = new Image();
    img.src = CAROUSEL[(activeSlide + 1) % total].src;
  }, [activeSlide, total]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(TEMPLE_JSON_LD) }}
      />

      {/* ── HERO SECTION ── */}
      <section className="hero-section position-relative overflow-hidden" id="hero">
        <picture className="hero-bg-picture">
          <source media="(max-width: 768px)" srcSet="/images/intro-mobile.webp" type="image/webp" />
          <img
            src="/images/intro.webp"
            alt="Kannamcodu Temple"
            className="hero-bg-img"
            fetchPriority="high"
            decoding="async"
            width="1280"
            height="853"
          />
        </picture>
        <div className="hero-bg-overlay"></div>
        <IdleMount>
          <GoldenParticles />
        </IdleMount>
        <div className="hero-content">
          {/* Vel (spear) icon */}
          <div className="hero-vel-icon" aria-hidden="true">
            <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 1c3 3 4.5 6 4 9-.4 2-1.8 3.2-3 3.8V15h2v1.5h-2V23h-2v-6.5H9V15h2v-1.2C9.800 13.200 8.400 12 8 10c-.5-3 1-6 4-9z" />
            </svg>
          </div>

          <div className="hero-subtitle-top" lang="ml">
            <ShinyText text="ॐ ശരവണ ഭവ ॐ" speed={3.5} />
          </div>

          <h1 className="hero-title">
            <span className="d-block hero-title-place">Vettikkavala</span>
            <span className="d-block hero-title-main">Kannamcodu</span>
            <span className="hero-title-mal d-block mt-2" lang="ml">
              ശ്രീ സുബ്രഹ്മണ്യ സ്വാമി ക്ഷേത്രം
            </span>
          </h1>

          <p className="hero-desc" lang="ml">
            കൊല്ലം കൊട്ടാരക്കര താലൂക്കിലെ ചരിത്രപ്രസിദ്ധമായ പുണ്യ സങ്കേതം · ശ്രീനാരായണ ഗുരുദേവ
            ശിഷ്യൻ കൊച്ചുനാരായണസ്വാമികളാൽ വേൽ പ്രതിഷ്ഠിതമായ പുണ്യഭൂമി
          </p>

          {/* Quick Contact & Direction Bar */}
          <div className="hero-contact-strip my-3">
            <a href={buildTelLink(TEMPLE_INFO.phones[0].raw)} className="hero-pill-btn">
              <i className="fas fa-phone-alt text-warning" aria-hidden="true"></i>
              {TEMPLE_INFO.phones[0].display}
            </a>
            <a href={buildTelLink(TEMPLE_INFO.phones[1].raw)} className="hero-pill-btn">
              <i className="fas fa-phone-alt text-warning" aria-hidden="true"></i>
              {TEMPLE_INFO.phones[1].display}
            </a>
          </div>

          {/* Main Action Buttons */}
          <div className="hero-actions" lang="ml">
            <a href="#about" className="btn-hero-primary">
              <i className="fas fa-landmark me-2" aria-hidden="true"></i>ക്ഷേത്ര ചരിത്രം
            </a>
            <Link to="/pooja" className="btn-hero-secondary">
              <i className="fas fa-hand-holding-heart me-2" aria-hidden="true"></i>വഴിപാടുകൾ
            </Link>
            <Link to="/events" className="btn-hero-secondary">
              <i className="fas fa-calendar-star me-2" aria-hidden="true"></i>ഉത്സവങ്ങൾ
            </Link>
          </div>
        </div>

        <div className="hero-scroll-indicator">
          <a href="#about" aria-label="Scroll down">
            <i className="fas fa-chevron-down" aria-hidden="true"></i>
          </a>
        </div>
      </section>

      {/* ── REUSABLE DARSHAN TIME BANNER ── */}
      <DarshanBar />

      {/* ── INTERACTIVE DEVOTIONAL HUB (lazy, mounts near viewport) ── */}
      <div className="container">
        <LazyOnView>
          <AnimatedContent distance={35} duration={0.7}>
            <InteractiveDevotion />
          </AnimatedContent>
        </LazyOnView>
      </div>

      {/* ── ABOUT SECTION ── */}
      <section className="py-5" id="about">
        <div className="container">
          <SectionHeader
            label="Heritage & Sanctity"
            title="About Our Temple"
            titleMal="ക്ഷേത്ര ഐതിഹ്യവും ചരിത്രവും"
            subtitle="Kannamcodu Sree Subrahmanya Swami Temple is a holistic spiritual place located in the heart of the Kannamcodu region of Kottarakara Thaluk at Kollam, Kerala, India."
          />

          <div className="row align-items-stretch g-4 g-lg-5">
            {/* Story & History Column */}
            <div className="col-lg-7">
              <AnimatedContent direction="horizontal" distance={25} duration={0.65}>
                <div className="about-history-card h-100 p-4 p-md-5 rounded-4 shadow-sm bg-white position-relative">
                  <div
                    className="d-flex align-items-center gap-3 mb-4 pb-3 border-bottom"
                    style={{ borderColor: 'rgba(212, 160, 23, 0.25)' }}
                  >
                    <div className="about-icon-badge">
                      <i className="fas fa-landmark text-warning fs-4" aria-hidden="true"></i>
                    </div>
                    <div>
                      <span className="text-uppercase fw-bold text-warning letter-spacing-1 small">
                        {TEMPLE_YEARS}+ Years of Sanctity
                      </span>
                      <h2
                        className="h4 mb-0 fw-bold text-maroon"
                        style={{ fontFamily: 'var(--font-heading)' }}
                        lang="ml"
                      >
                        ചരിത്രവും പവിത്രതയും
                      </h2>
                    </div>
                  </div>

                  <div
                    className="about-narrative text-dark"
                    lang="ml"
                    style={{
                      fontFamily: 'var(--font-malayalam)',
                      fontSize: '1.02rem',
                      lineHeight: '2',
                      textAlign: 'justify',
                      textJustify: 'inter-word',
                    }}
                  >
                    <p className="mb-3">
                      ശ്രീനാരായണ ഗുരുദേവന്റെ പാദമുദ്രയാൽ ധന്യമായ, സാധാരണക്കാരും കർഷകരും മാത്രം
                      വസിച്ചിരുന്ന കണ്ണംകോട് എന്ന കൊച്ചുഗ്രാമത്തിൽ{' '}
                      <span className="fw-bold text-maroon">
                        {TEMPLE_YEARS} വർഷങ്ങൾക്കു മുമ്പ്
                      </span>{' '}
                      ഗുരുദേവ ശിഷ്യനായ ശ്രീ കൊച്ചുനാരായണസ്വാമി എത്തിച്ചേർന്നു. ഇപ്പോൾ ക്ഷേത്രം
                      സ്ഥിതി ചെയ്യുന്ന പുണ്യഭൂമി ക്ഷേത്രനിർമ്മാണത്തിന് അനുയോജ്യമാണെന്ന ഗുരുദേവ
                      കൽപ്പന അദ്ദേഹം ഭക്തജനങ്ങളെ അറിയിച്ചു.
                    </p>

                    <div
                      className="my-3 p-3 rounded-3"
                      style={{
                        background: 'rgba(247, 208, 102, 0.12)',
                        borderLeft: '4px solid var(--gold-primary)',
                      }}
                    >
                      <p className="mb-0 fst-italic">
                        സ്ഥലത്തിന്റെ ഉടമസ്ഥതയുണ്ടായിരുന്ന{' '}
                        <strong className="text-maroon">കിഴക്കേക്കര കുടുംബം</strong> തൃപ്പാദ കൽപ്പന
                        ശിരസാ വഹിക്കുകയും ക്ഷേത്രനിർമ്മാണം ആരംഭിക്കുകയും ചെയ്തു.
                        കൊച്ചുനാരായണസ്വാമികൾ സുബ്രഹ്മണ്യസ്വാമിയുടെ ദിവ്യ പ്രതീകമായ{' '}
                        <strong>വേൽ</strong> പ്രതിഷ്ഠിക്കുകയും, അതിനു പിന്നിലായി ഗുരുദേവന്റെ
                        ചിത്രവും കന്നിമൂലയിൽ മഹാഗണപതി ഭഗവാന്റെ വിഗ്രഹവും പ്രതിഷ്ഠിച്ചു.
                      </p>
                    </div>

                    <p className="mb-0">
                      തുടക്കത്തിൽ ഭക്തർ ഗുരുമന്ദിരം എന്ന സങ്കൽപ്പത്തിലായിരുന്നു ആരാധിച്ചിരുന്നത്.
                      കാലപ്പഴക്കത്താൽ ജീർണ്ണത സംഭവിച്ചപ്പോൾ നടത്തിയ ദേവപ്രശ്ന വിധിപ്രകാരം പരമ്പരാഗത
                      കേരളീയ വാസ്തുവിദ്യയിൽ സുബ്രഹ്മണ്യസ്വാമി ക്ഷേത്രമായി പുനർനിർമ്മിക്കപ്പെട്ടു.
                    </p>
                  </div>
                </div>
              </AnimatedContent>
            </div>

            {/* Carousel & Temple Photos Column */}
            <div className="col-lg-5">
              <AnimatedContent direction="horizontal" reverse={true} distance={25} duration={0.65}>
                <div
                  ref={carouselRef}
                  className="about-visual-wrapper shadow-lg rounded-4 overflow-hidden position-relative"
                >
                  <div
                    id="aboutCarouselReact"
                    className="carousel slide carousel-fade"
                    role="region"
                    aria-roledescription="carousel"
                    aria-label="Temple photos"
                  >
                    <div className="carousel-indicators">
                      {CAROUSEL.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => goToSlide(idx)}
                          className={idx === activeSlide ? 'active' : ''}
                          aria-label={`Go to slide ${idx + 1}`}
                          aria-current={idx === activeSlide ? 'true' : undefined}
                        ></button>
                      ))}
                    </div>

                    <div
                      className="carousel-inner position-relative"
                      aria-live={paused ? 'polite' : 'off'}
                    >
                      {CAROUSEL.map((slide, idx) => (
                        <div
                          key={slide.src}
                          className={`carousel-item ${idx === activeSlide ? 'active' : ''}`}
                          role="group"
                          aria-roledescription="slide"
                          aria-label={`${idx + 1} of ${total}`}
                          aria-hidden={idx === activeSlide ? undefined : 'true'}
                          style={{
                            position: idx === 0 ? 'relative' : 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            display: 'block',
                            opacity: idx === activeSlide ? 1 : 0,
                            pointerEvents: idx === activeSlide ? 'auto' : 'none',
                            transition: 'opacity 0.6s ease-in-out',
                          }}
                        >
                          <img
                            src={slide.src}
                            width="600"
                            height="450"
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            decoding="async"
                            className="d-block w-100 home-carousel-img"
                            alt={slide.alt}
                          />
                        </div>
                      ))}
                    </div>

                    <button
                      className="carousel-control-prev"
                      type="button"
                      onClick={prevSlide}
                      aria-label="Previous image"
                    >
                      <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                    </button>
                    <button
                      className="carousel-control-next"
                      type="button"
                      onClick={nextSlide}
                      aria-label="Next image"
                    >
                      <span className="carousel-control-next-icon" aria-hidden="true"></span>
                    </button>
                  </div>

                  {/* Pause / play (WCAG 2.2.2) */}
                  <button
                    type="button"
                    className="btn btn-sm btn-dark rounded-pill position-absolute top-0 end-0 m-2"
                    style={{ zIndex: 5, opacity: 0.85 }}
                    onClick={() => setPaused((p) => !p)}
                    aria-label={paused ? 'Play slideshow' : 'Pause slideshow'}
                  >
                    <i className={`fas ${paused ? 'fa-play' : 'fa-pause'}`} aria-hidden="true"></i>
                  </button>
                </div>
              </AnimatedContent>
            </div>
          </div>
        </div>
      </section>

      {/* ── TEMPLE FESTIVALS SECTION ── */}
      <section className="home-festivals-section position-relative">
        <div className="container position-relative py-4" style={{ zIndex: 2 }}>
          <SectionHeader
            label="Festivals & Celebrations"
            title="Temple Festivals"
            titleMal="പ്രധാന ഉത്സവങ്ങൾ"
            subtitle="ഭക്തിസാന്ദ്രമായ ആട്ടവിശേഷങ്ങളും ഉത്സവങ്ങളും"
            light={true}
          />

          <div className="row g-3 g-lg-4">
            <div className="col-md-6 col-lg-4">
              <AnimatedContent delay={0.08} distance={20} className="h-100">
                <EventFeatureCard
                  icon="fa-fire"
                  titleMal="മഹാ തൈപൂയം"
                  titleEng="Maha Thaipooyam (10 Days Festival)"
                  desc="മകരമാസത്തിലെ പൂയം നക്ഷത്രത്തിൽ 10 ദിവസത്തെ കൊടിയേറ്റ ഉത്സവമായി ആഘോഷിക്കുന്നു. പള്ളിവേട്ട, ആറാട്ട്, ചന്ദ്രപ്പൊങ്കാലയും മഞ്ഞൾ നീരാട്ടും സമ്പൂർണ്ണ അന്നദാനവും നടക്കുന്നു."
                  badgeText="മകരമാസം · പൂയം നക്ഷത്രം →"
                  to="/events#thaipooyam"
                />
              </AnimatedContent>
            </div>

            <div className="col-md-6 col-lg-4">
              <AnimatedContent delay={0.16} distance={20} className="h-100">
                <EventFeatureCard
                  icon="fa-star-of-life"
                  titleMal="സ്കന്ദ ഷഷ്ഠി"
                  titleEng="Skanda Shashti Mahotsavam"
                  desc="ഭഗവാന്റെ യുദ്ധവിജയത്തിനായി പാർവ്വതീദേവി അനുഷ്ഠിച്ച 6 ദിവസത്തെ വ്രതാനുഷ്ഠാന സ്മരണയിൽ ഭക്തിസാന്ദ്രമായി ആചരിക്കുന്നു."
                  badgeText="തുലാമാസം · 6 ദിവസത്തെ വ്രതം →"
                  to="/events#skanda-shashti"
                />
              </AnimatedContent>
            </div>

            <div className="col-md-6 col-lg-4">
              <AnimatedContent delay={0.24} distance={20} className="h-100">
                <EventFeatureCard
                  icon="fa-moon"
                  titleMal="മാസ ഷഷ്ഠി വ്രതം"
                  titleEng="Monthly Shashti Pooja"
                  desc="വ്രതങ്ങളിൽ ഏറ്റവും ശ്രേഷ്ഠമായ ഷഷ്ഠിവ്രതം ഉദ്ദിഷ്ടകാര്യ സിദ്ധിക്കായി മാസംതോറും ഭക്തർ അനുഷ്ഠിക്കുന്നു. ഉച്ചയ്ക്ക് ഒരു നേരം വെള്ളനിവേദ്യം മാത്രം ഭുജിച്ച് ഭക്തിപൂർവ്വം സുബ്രഹ്മണ്യ ഭജനം നടത്തുന്നു."
                  badgeText="എല്ലാ മലയാള മാസവും →"
                  to="/events#shasti"
                />
              </AnimatedContent>
            </div>
          </div>

          <div className="text-center mt-4">
            <Link to="/events" className="btn-hero-primary d-inline-block text-decoration-none">
              <i className="fas fa-calendar-days me-2" aria-hidden="true"></i>View All Events /{' '}
              <span lang="ml">മുഴുവൻ ഉത്സവങ്ങളും കാണുക</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ── VIDEO SECTION ── */}
      <section className="py-5" id="video">
        <div className="container">
          <SectionHeader
            label="Witness the Divine"
            title="Temple Rituals & Festivals"
            titleMal="ക്ഷേത്ര ഉത്സവ ദൃശ്യങ്ങൾ"
            subtitle="കണ്ണംകോട് ശ്രീ സുബ്രഹ്മണ്യസ്വാമി ക്ഷേത്രത്തിലെ ഭക്തിസാന്ദ്രമായ ഉത്സവ ദൃശ്യങ്ങൾ"
          />

          <div className="row justify-content-center">
            <div className="col-lg-10">
              <AnimatedContent scale={0.97} distance={20}>
                <div
                  className="video-card bg-dark p-2 rounded-4 shadow-lg overflow-hidden border"
                  style={{ borderColor: 'var(--border-gold)' }}
                >
                  <video
                    className="w-100 rounded-3"
                    controls
                    preload="none"
                    width="1280"
                    height="720"
                    poster="/images/video-poster.webp"
                    style={{ maxHeight: '520px', background: '#000', objectFit: 'cover' }}
                  >
                    <source src="/video/video.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                  </video>
                </div>
              </AnimatedContent>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY PREVIEW SECTION ── */}
      <section className="py-5" id="gallery" style={{ background: '#FFFBF2' }}>
        <div className="container">
          <SectionHeader
            label="Visual Glimpses"
            title="Photo Gallery"
            titleMal="ഫോട്ടോ ഗ്യാലറി"
            subtitle="വേൽ കാവടി, മഞ്ഞൾ നീരാട്ട്, അഗ്നി കാവടി തുടങ്ങിയ പുണ്യ ദൃശ്യങ്ങൾ"
          />

          <AnimatedContent distance={30}>
            <GalleryGrid limit={9} showFilters={true} />
          </AnimatedContent>

          <div className="text-center mt-5">
            <Link to="/gallery" className="btn-temple btn btn-lg text-decoration-none">
              <i className="fas fa-images me-2" aria-hidden="true"></i>View Full Gallery /{' '}
              <span lang="ml">കൂടുതൽ ചിത്രങ്ങൾ</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}