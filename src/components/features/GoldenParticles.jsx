import { useEffect, useRef } from 'react';

// Pre-render one soft golden glow so each frame only needs drawImage()
function createGlowSprite(size) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const r = size / 2;
  const grad = g.createRadialGradient(r, r, 0, r, r, r);
  grad.addColorStop(0, 'rgba(255, 230, 150, 1)');
  grad.addColorStop(0.4, 'rgba(212, 160, 23, 0.6)');
  grad.addColorStop(1, 'rgba(212, 160, 23, 0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

export default function GoldenParticles() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const isMobile = window.innerWidth < 768;
    let width = isMobile ? window.innerWidth || 360 : 1000;
    let height = isMobile ? 650 : 600;
    canvas.width = width;
    canvas.height = height;

    const sprite = createGlowSprite(64);
    const particleCount = isMobile ? 18 : 40;
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * (isMobile ? 1.8 : 2.5) + 0.8,
      speedY: -(Math.random() * 0.5 + 0.2),
      speedX: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.7 + 0.2,
      pulse: Math.random() * 0.04 + 0.01,
    }));

    let animationFrameId = null;
    let isVisible = false;
    let isTabVisible = !document.hidden;

    const render = () => {
      if (!isVisible || !isTabVisible) {
        animationFrameId = null;
        return;
      }

      ctx.clearRect(0, 0, width, height);
      const now = Date.now();

      for (const p of particles) {
        p.y += p.speedY;
        p.x += p.speedX;
        p.opacity += Math.sin(now * p.pulse * 0.05) * 0.01;
        p.opacity = Math.max(0.05, Math.min(1, p.opacity));

        if (p.y < 0) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }

        const size = p.radius * 5; // glow diameter (radius * 2.5 each side)
        ctx.globalAlpha = p.opacity;
        ctx.drawImage(sprite, p.x - size / 2, p.y - size / 2, size, size);
      }
      ctx.globalAlpha = 1;

      animationFrameId = requestAnimationFrame(render);
    };

    const start = () => {
      if (isVisible && isTabVisible && !animationFrameId) render();
    };

    const handleResize = () => {
      const parent = canvas.parentElement;
      const w = parent ? parent.clientWidth : window.innerWidth;
      const h = parent ? parent.clientHeight : 600;
      if (w && h) {
        width = canvas.width = w;
        height = canvas.height = h;
      }
    };
    window.addEventListener('resize', handleResize, { passive: true });

    const handleVisibilityChange = () => {
      isTabVisible = !document.hidden;
      start();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          isVisible = entry.isIntersecting;
          start();
        },
        { threshold: 0.05 }
      );
      observer.observe(canvas);
    } else {
      isVisible = true;
      start();
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (observer) observer.disconnect();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="golden-particles-canvas"
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 2,
      }}
    />
  );
}