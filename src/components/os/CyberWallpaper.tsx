import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { portfolioData } from '../../data/portfolioData';

/**
 * Pure Cyber OS Backdrop with continuous emerald/cyan binary (0 & 1) scrolling streams
 * and GPU-only radial aurora glows (zero expensive CSS filter: blur repaints on mobile).
 */
export function CyberWallpaper() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [wallpaperError, setWallpaperError] = useState(false);

  useEffect(() => {
    if (shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let lastTime = 0;
    let scrollBoost = 0;
    let lastScrollY = window.scrollY;
    let lastWidth = 0;
    let lastHeight = 0;

    const isTouchDevice = window.matchMedia('(hover: none) and (pointer: coarse)').matches;

    interface BinaryStream {
      y: number;
      speed: number;
      length: number;
      isCyan: boolean;
      bits: string[];
    }

    let fontSize = 14;
    let colSpacing = 28;
    let frameInterval = 36;
    let streams: BinaryStream[] = [];

    const initStreams = (force = false) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      // Ignore small mobile browser URL-bar height changes during scrolling
      if (!force && Math.abs(w - lastWidth) < 12 && Math.abs(h - lastHeight) < 180) {
        return;
      }

      lastWidth = w;
      lastHeight = h;

      const isMobile = w < 768;
      fontSize = isMobile ? 13 : 14;
      colSpacing = isMobile ? 44 : 28;
      frameInterval = isMobile ? 52 : 36;

      canvas.width = w;
      canvas.height = h;
      const columns = Math.ceil(w / colSpacing);

      streams = Array.from({ length: columns }, (_, i) => {
        const len = isMobile ? 7 + Math.floor(Math.random() * 8) : 10 + Math.floor(Math.random() * 14);
        return {
          y: Math.random() * (h + 320) - 240,
          speed: (isMobile ? 0.9 : 0.75) + Math.random() * 1.2,
          length: len,
          isCyan: i % 3 === 0,
          bits: Array.from({ length: len }, () => (Math.random() > 0.5 ? '1' : '0')),
        };
      });
    };

    const handleScroll = () => {
      const delta = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      scrollBoost = Math.min(3.5, scrollBoost + delta * 0.035);
    };

    const handleResize = () => initStreams(false);

    initStreams(true);
    window.addEventListener('resize', handleResize, { passive: true });
    if (!isTouchDevice) {
      window.addEventListener('scroll', handleScroll, { passive: true });
    }

    const render = (now: number) => {
      rafId = requestAnimationFrame(render);
      if (document.hidden || now - lastTime < frameInterval) return;
      lastTime = now;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = `500 ${fontSize}px "JetBrains Mono", monospace`;

      scrollBoost *= 0.88;

      for (let i = 0; i < streams.length; i++) {
        const stream = streams[i];
        const x = i * colSpacing + 8;

        for (let j = 0; j < stream.length; j++) {
          const charY = stream.y - j * (fontSize + 4);
          if (charY < -fontSize || charY > canvas.height + fontSize) continue;

          if (Math.random() > 0.985) {
            stream.bits[j] = stream.bits[j] === '1' ? '0' : '1';
          }

          const fade = 1 - j / stream.length;
          if (j === 0) {
            ctx.fillStyle = stream.isCyan
              ? 'rgba(0, 229, 255, 0.68)'
              : 'rgba(0, 255, 156, 0.74)';
          } else {
            const alpha = (fade * 0.32).toFixed(2);
            ctx.fillStyle = stream.isCyan
              ? `rgba(0, 229, 255, ${alpha})`
              : `rgba(0, 255, 156, ${alpha})`;
          }

          ctx.fillText(stream.bits[j], x, charY);
        }

        stream.y += stream.speed + scrollBoost * 0.55;

        if (stream.y - stream.length * (fontSize + 4) > canvas.height) {
          stream.y = -Math.random() * 140;
          stream.speed = 0.8 + Math.random() * 1.25;
        }
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      if (!isTouchDevice) {
        window.removeEventListener('scroll', handleScroll);
      }
    };
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-20 overflow-hidden bg-[#050912] pointer-events-none select-none"
      style={{ contain: 'strict' }}
    >
      {/* Generated Pure Cyber topographic wallpaper */}
      {!wallpaperError && (
        <img
          src={portfolioData.os.wallpaper}
          alt=""
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setWallpaperError(true)}
          className="h-full w-full object-cover opacity-26"
        />
      )}

      {/* Smooth scrolling binary (0 & 1) streams */}
      {!shouldReduceMotion && (
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-78" />
      )}

      {/* Pure radial-gradient liquid aurora glows (zero CSS filter: blur overhead) */}
      <div
        className="animate-liquid-a absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(circle, rgba(0,255,156,0.16) 0%, rgba(0,229,255,0.08) 42%, transparent 72%)',
        }}
      />
      <div
        className="animate-liquid-b absolute top-[32%] -right-40 h-[560px] w-[560px] rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(circle, rgba(0,229,255,0.16) 0%, rgba(56,189,248,0.07) 44%, transparent 72%)',
        }}
      />
      <div
        className="animate-liquid-a hidden md:block absolute -bottom-44 left-[20%] h-[500px] w-[500px] rounded-full opacity-80"
        style={{
          background:
            'radial-gradient(circle, rgba(0,255,156,0.13) 0%, rgba(0,229,255,0.06) 45%, transparent 72%)',
        }}
      />

      {/* Subtle radial dark vignette for high-contrast readability */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,9,18,0.34)_0%,rgba(5,9,18,0.82)_100%)]" />

      {/* Ultra-light architectural grid */}
      <div className="absolute inset-0 cyber-grid-mesh opacity-35" />
    </div>
  );
}
