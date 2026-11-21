import { useState, useEffect } from 'react';
import ShinyText from '../common/reactbits/ShinyText';
import BlurText from '../common/reactbits/BlurText';

/**
 * Festive devotional splash: fairy-light garlands with hanging temple polaroids.
 * Short (~1.3s), skippable by click, hidden from assistive tech.
 */

const VelIcon = () => (
  <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 1c3 3 4.5 6 4 9-.4 2-1.8 3.2-3 3.8V15h2v1.5h-2V23h-2v-6.5H9V15h2v-1.2C9.8 13.2 8.4 12 8 10c-.5-3 1-6 4-9z" />
  </svg>
);

const THUMB_SIZE = 120; // set to your real thumbnail size

const topGarland = [
  { src: '/images/splash-thumbs/temple-front.webp', caption: 'ക്ഷേത്രം', rot: -5 },
  { src: '/images/splash-thumbs/thaipusam-1.webp', caption: 'തൈപ്പൂയം', rot: 4 },
  { src: '/images/splash-thumbs/deity.webp', caption: 'ശ്രീ സുബ്രഹ്മണ്യൻ', rot: -3 },
  { src: '/images/splash-thumbs/VKP1.webp', caption: 'ശക്തിവേൽ', rot: 5 },
  { src: '/images/splash-thumbs/skanda-shasti.webp', caption: 'സ്കന്ദഷഷ്ഠി', rot: -4 },
];

const bottomGarland = [
  { src: '/images/splash-thumbs/AKP1.webp', caption: 'അഗ്നിക്കാവടി', rot: 4 },
  { src: '/images/splash-thumbs/uthram-pooja.webp', caption: 'ഉത്രം പൂജ', rot: -3 },
  { src: '/images/splash-thumbs/thaipusam-2.webp', caption: 'കാവടിയാട്ടം', rot: 5 },
  { src: '/images/splash-thumbs/VNP1.webp', caption: 'വെള്ളിനീരാട്ട്', rot: -4 },
  { src: '/images/splash-thumbs/temple-aerial.webp', caption: 'സന്നിധാനം', rot: 3 },
];

function Polaroid({ item, idx, base }) {
  return (
    <div
      className="hanging-polaroid"
      style={{
        transform: `rotate(${item.rot}deg)`,
        animationDelay: `${base + idx * 0.12}s`,
      }}
    >
      <div className="polaroid-pin" />
      <div className="polaroid-inner">
        <img
          src={item.src}
          alt=""
          width={THUMB_SIZE}
          height={THUMB_SIZE}
          decoding="async"
          fetchPriority="low"
          className="polaroid-img"
        />
        <span className="polaroid-caption">{item.caption}</span>
      </div>
    </div>
  );
}

export default function SplashScreen({ onFinish }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Respect prefers-reduced-motion: dismiss immediately
    if (
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      onFinish?.();
      return;
    }

    const fadeTimer = setTimeout(() => setFading(true), 900);
    const exitTimer = setTimeout(() => onFinish?.(), 1300);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(exitTimer);
    };
  }, [onFinish]);

  return (
    <div
      className={`devotional-splash-screen ${fading ? 'splash-fade-out' : ''}`}
      onClick={() => onFinish?.()}
      aria-hidden="true"
    >
      {/* Twilight Temple Background */}
      <div className="splash-fullscreen-bg" />

      {/* Atmospheric Festive Glow Overlay */}
      <div className="splash-gradient-overlay" />

      {/* TOP STRAND */}
      <div className="festive-garland-wrap garland-top">
        <svg className="garland-wire-svg" viewBox="0 0 1000 120" preserveAspectRatio="none">
          <path
            d="M 0,20 Q 250,90 500,40 T 1000,30"
            fill="none"
            stroke="rgba(255, 230, 160, 0.45)"
            strokeWidth="1.8"
          />
        </svg>

        <div className="fairy-bulbs-row">
          {[...Array(14)].map((_, i) => (
            <span
              key={`tb-${i}`}
              className="fairy-bulb"
              style={{
                animationDelay: `${(i % 5) * 0.35}s`,
                top: `${Math.sin(i * 0.45) * 12 + 18}px`,
              }}
            />
          ))}
        </div>

        <div className="polaroid-row polaroids-top">
          {topGarland.map((item, idx) => (
            <Polaroid key={`top-p-${idx}`} item={item} idx={idx} base={0.1} />
          ))}
        </div>
      </div>

      {/* Centered Temple Identity */}
      <div className="splash-center-content">
        <div className="d-flex align-items-center justify-content-center gap-2 mb-2 splash-mantra-row">
          <span className="splash-vel-badge">
            <VelIcon />
          </span>
          <div className="splash-mantra">
            <ShinyText text="ॐ ശരവണ ഭവ ॐ" speed={3.2} />
          </div>
          <span className="splash-vel-badge">
            <VelIcon />
          </span>
        </div>

        <div className="splash-hero-title mb-1">
          <span className="splash-place-label d-block">VETTIKKAVALA</span>
          <BlurText
            text="KANNAMCODU"
            delay={35}
            animateBy="letters"
            direction="bottom"
            className="splash-main-name"
          />
        </div>

        <div className="splash-hero-mal">
          <BlurText
            text="ശ്രീ സുബ്രഹ്മണ്യ സ്വാമി ക്ഷേത്രം"
            delay={30}
            animateBy="words"
            direction="top"
          />
        </div>

        <div className="splash-progress-track">
          <div className="splash-progress-bar"></div>
        </div>

        <p className="splash-welcome-tag">ഭക്തിസാന്ദ്രമായ ദർശനത്തിലേക്ക് സ്വാഗതം</p>
      </div>

      {/* BOTTOM STRAND */}
      <div className="festive-garland-wrap garland-bottom">
        <svg className="garland-wire-svg" viewBox="0 0 1000 120" preserveAspectRatio="none">
          <path
            d="M 0,35 Q 250,95 500,45 T 1000,40"
            fill="none"
            stroke="rgba(255, 230, 160, 0.4)"
            strokeWidth="1.8"
          />
        </svg>

        <div className="fairy-bulbs-row">
          {[...Array(14)].map((_, i) => (
            <span
              key={`bb-${i}`}
              className="fairy-bulb"
              style={{
                animationDelay: `${0.2 + (i % 5) * 0.3}s`,
                top: `${Math.sin(i * 0.5) * 14 + 18}px`,
              }}
            />
          ))}
        </div>

        <div className="polaroid-row polaroids-bottom">
          {bottomGarland.map((item, idx) => (
            <Polaroid key={`bot-p-${idx}`} item={item} idx={idx} base={0.25} />
          ))}
        </div>
      </div>
    </div>
  );
}