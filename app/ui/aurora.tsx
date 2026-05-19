'use client';

import { useEffect, useRef } from 'react';

interface AuroraProps {
  colorStops?: string[];
  blend?: number;
  amplitude?: number;
  speed?: number;
}

export default function Aurora({
  colorStops = ['#be38f3', '#B19EEF', '#371a94'],
  blend = 0.5,
  amplitude = 1.0,
  speed = 1,
}: AuroraProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let t = 0;

    const resize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      if (!canvas || !ctx) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < 3; i++) {
        const grad = ctx.createLinearGradient(0, 0, w, h);
        const color = colorStops[i % colorStops.length];
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(
          0.5,
          color + Math.round(blend * 255).toString(16).padStart(2, '0')
        );
        grad.addColorStop(1, 'transparent');

        ctx.save();
        ctx.globalAlpha = 0.4;
        ctx.fillStyle = grad;

        const offsetX = Math.sin(t * 0.001 * speed + i * 2) * w * 0.15 * amplitude;
        const offsetY = Math.cos(t * 0.0015 * speed + i) * h * 0.1 * amplitude;

        ctx.beginPath();
        ctx.ellipse(
          w / 2 + offsetX,
          h / 2 + offsetY,
          w * 0.6,
          h * 0.4,
          t * 0.0005 * speed + i,
          0,
          Math.PI * 2
        );
        ctx.fill();
        ctx.restore();
      }

      t += 16;
      animRef.current = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animRef.current);
      window.removeEventListener('resize', resize);
    };
  }, [colorStops, blend, amplitude, speed]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: '100%', height: '100%', display: 'block' }}
    />
  );
}
