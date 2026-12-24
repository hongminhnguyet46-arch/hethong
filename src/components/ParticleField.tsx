import { useEffect, useRef } from 'react';

interface ParticleFieldProps {
  intensity?: 'calm' | 'radiant' | 'surge';
  positioned?: 'fixed' | 'absolute';
  tone?: 'violet' | 'black';
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  hue: 'violet' | 'silver' | 'magenta';
}

export function ParticleField({
  intensity = 'calm',
  positioned = 'fixed',
  tone = 'violet',
  className = '',
}: ParticleFieldProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const intensityRef = useRef(intensity);
  const toneRef = useRef(tone);
  intensityRef.current = intensity;
  toneRef.current = tone;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let animId = 0;
    let width = 0;
    let height = 0;
    const particles: Particle[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedParticles = () => {
      particles.length = 0;
      const count = 64;
      for (let i = 0; i < count; i++) {
        const roll = Math.random();
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.25,
          vy: -(0.18 + Math.random() * 0.55),
          size: 0.9 + Math.random() * 2.1,
          alpha: 0.22 + Math.random() * 0.65,
          phase: Math.random() * Math.PI * 2,
          hue: roll < 0.58 ? 'violet' : roll < 0.85 ? 'silver' : 'magenta',
        });
      }
    };

    resize();
    seedParticles();

    if (prefersReduced) {
      return;
    }

    const render = (time: number) => {
      const mode = intensityRef.current;
      const speedMult = mode === 'surge' ? 3.2 : mode === 'radiant' ? 1.85 : 1;
      const alphaMult = mode === 'surge' ? 1.25 : mode === 'radiant' ? 1.05 : 0.78;
      const centerX = width * 0.5;
      const centerY = height * 0.5;

      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        if (mode === 'surge') {
          const dx = p.x - centerX;
          const dy = p.y - centerY;
          const dist = Math.hypot(dx, dy) || 1;
          p.x += (dx / dist) * 2.8 + p.vx;
          p.y += (dy / dist) * 2.1 + p.vy * 0.6;
        } else {
          p.x += p.vx * speedMult + Math.sin(time * 0.0007 + p.phase) * 0.16;
          p.y += p.vy * speedMult;
        }

        if (p.y < -12 || p.x < -12 || p.x > width + 12 || p.y > height + 12) {
          if (mode === 'surge') {
            p.x = centerX + (Math.random() - 0.5) * 140;
            p.y = centerY + (Math.random() - 0.5) * 220;
          } else {
            p.x = Math.random() * width;
            p.y = height + 8;
          }
        }

        const twinkle = 0.65 + 0.35 * Math.sin(time * 0.002 + p.phase);
        const alpha = Math.min(1, p.alpha * twinkle * alphaMult);
        const isBlackTone = toneRef.current === 'black';
        const color = isBlackTone
          ? p.hue === 'silver'
            ? `rgba(42, 42, 54, ${alpha})`
            : p.hue === 'magenta'
              ? `rgba(18, 18, 26, ${alpha})`
              : `rgba(4, 4, 8, ${alpha})`
          : p.hue === 'silver'
            ? `rgba(235, 228, 255, ${alpha})`
            : p.hue === 'magenta'
              ? `rgba(217, 130, 255, ${alpha})`
              : `rgba(167, 108, 255, ${alpha})`;

        ctx.beginPath();
        ctx.fillStyle = color;
        ctx.shadowBlur = isBlackTone
          ? mode === 'calm'
            ? 10
            : 16
          : mode === 'calm'
            ? 8
            : 14;
        ctx.shadowColor = isBlackTone
          ? 'rgba(0,0,0,0.95)'
          : p.hue === 'silver'
            ? 'rgba(220,210,255,0.7)'
            : 'rgba(168,85,247,0.85)';
        ctx.arc(
          p.x,
          p.y,
          p.size * (mode === 'surge' ? 1.2 : 1) * (isBlackTone ? 1.25 : 1),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);
    window.addEventListener('resize', resize);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${positioned} inset-0 h-full w-full ${className}`}
    />
  );
}
