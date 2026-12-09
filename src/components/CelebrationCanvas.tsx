import { useEffect, useRef } from 'react';

interface CelebrationCanvasProps {
  burstKey: number;
}

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  rotation: number;
  vRot: number;
  alpha: number;
}

interface AmbientMote {
  x: number;
  y: number;
  radius: number;
  vy: number;
  vx: number;
  alpha: number;
  color: string;
}

const CONFETTI_COLORS = ['#f4b8da', '#f7d694', '#d8b4fe', '#fff1f8', '#9ee8ff'];
const MOTE_COLORS = ['rgba(244, 184, 218, 0.45)', 'rgba(247, 214, 148, 0.42)', 'rgba(216, 180, 254, 0.35)'];

export function CelebrationCanvas({ burstKey }: CelebrationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const confettiRef = useRef<ConfettiPiece[]>([]);
  const motesRef = useRef<AmbientMote[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || burstKey === 0) return;

    const width = window.innerWidth;
    const pieces: ConfettiPiece[] = [];
    const count = burstKey === 1 ? 65 : 95;

    for (let i = 0; i < count; i += 1) {
      const fromCenter = burstKey > 1 && i % 2 === 0;
      pieces.push({
        x: fromCenter ? width * (0.3 + Math.random() * 0.4) : Math.random() * width,
        y: fromCenter ? window.innerHeight * 0.32 + (Math.random() - 0.5) * 80 : -20 - Math.random() * 140,
        vx: fromCenter ? (Math.random() - 0.5) * 7 : (Math.random() - 0.5) * 2.4,
        vy: fromCenter ? -4 - Math.random() * 6 : 2.2 + Math.random() * 2.8,
        w: 6 + Math.random() * 5,
        h: 10 + Math.random() * 6,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        alpha: 0.95,
      });
    }

    confettiRef.current = [...confettiRef.current.slice(-120), ...pieces];
  }, [burstKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Seed gentle ambient floating motes
    const moteCount = prefersReducedMotion ? 0 : 22;
    motesRef.current = Array.from({ length: moteCount }, (_, i) => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: 1.2 + Math.random() * 2.2,
      vy: -(0.18 + Math.random() * 0.35),
      vx: (Math.random() - 0.5) * 0.25,
      alpha: 0.25 + Math.random() * 0.45,
      color: MOTE_COLORS[i % MOTE_COLORS.length],
    }));

    let rafId = 0;

    const render = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      // Draw ambient drifting starlight motes
      for (const mote of motesRef.current) {
        mote.x += mote.vx;
        mote.y += mote.vy;
        if (mote.y < -12) {
          mote.y = h + 12;
          mote.x = Math.random() * w;
        }
        if (mote.x < -12) mote.x = w + 12;
        if (mote.x > w + 12) mote.x = -12;

        ctx.beginPath();
        ctx.arc(mote.x, mote.y, mote.radius, 0, Math.PI * 2);
        ctx.fillStyle = mote.color;
        ctx.fill();
      }

      // Update and render confetti
      const remaining: ConfettiPiece[] = [];
      for (const p of confettiRef.current) {
        p.vy += 0.11; // subtle gravity
        p.vx *= 0.992;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.vRot;

        if (p.y > h * 0.8) {
          p.alpha -= 0.018;
        }

        if (p.y < h + 40 && p.alpha > 0.02) {
          remaining.push(p);
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
          ctx.restore();
        }
      }
      confettiRef.current = remaining;

      rafId = window.requestAnimationFrame(render);
    };

    if (!prefersReducedMotion) {
      rafId = window.requestAnimationFrame(render);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40"
    />
  );
}
