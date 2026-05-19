'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { gsap } from 'gsap';

export interface BentoCardProps {
  color?: string;
  title?: string;
  description?: string;
  label?: string;
  image?: string; // New field for hover photos
  textAutoHide?: boolean;
  disableAnimations?: boolean;
}

export interface BentoProps {
  textAutoHide?: boolean;
  enableStars?: boolean;
  enableSpotlight?: boolean;
  enableBorderGlow?: boolean;
  disableAnimations?: boolean;
  spotlightRadius?: number;
  particleCount?: number;
  enableTilt?: boolean;
  glowColor?: string;
  clickEffect?: boolean;
  enableMagnetism?: boolean;
}

const DEFAULT_PARTICLE_COUNT = 12;
const DEFAULT_SPOTLIGHT_RADIUS = 300;
const DEFAULT_GLOW_COLOR = '132, 0, 255';
const MOBILE_BREAKPOINT = 768;

const cardData: BentoCardProps[] = [
  {
    color: '#060010',
    title: 'Damn Right: Jennie Kim',
    description: 'Saw me whip my hair in the wind playing Beyoncé\nPutting that good work in like a fiancé',
    label: 'Favorite Song',
    image: '/funfact/ff1.jpg'
  },
  {
    color: '#060010',
    title: 'People We Meet on Vacation',
    description: 'Best Friends - Go on a vacation together once a year - They love each other but dont know it',
    label: 'Favorite Movie',
    image: '/funfact/ff2.jpg'
  },
  {
    color: '#060010',
    title: 'Things I love, but cant do',
    description: 'I love listening to music and seeing people dance but cant do both of them',
    label: 'Talentless',
    image: '/funfact/ff5.jpg'
  },
  {
    color: '#060010',
    title: 'Penguins',
    description: 'When I laugh I always clap my hands together like a penguin',
    label: 'Animal I resonate with',
    image: '/funfact/ff8.gif'
  },
  {
    color: '#060010',
    title: 'Basketball',
    description: 'I do everything with my right hand, but shoot with my left hand',
    label: 'Sports Fun Fact',
    image: '/funfact/ff7.jpeg'
  },
  {
    color: '#060010',
    title: 'Eye Glasses',
    description: 'Very poor eyesight but refuse to wear them, and only put them on during class',
    label: 'Personal Quirk',
    image: '/funfact/ff3.jpeg'
  }
];

const createParticleElement = (x: number, y: number, color: string = DEFAULT_GLOW_COLOR): HTMLDivElement => {
  const el = document.createElement('div');
  el.className = 'particle';
  el.style.cssText = `
    position: absolute;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: rgba(${color}, 1);
    box-shadow: 0 0 6px rgba(${color}, 0.6);
    pointer-events: none;
    z-index: 50;
    left: ${x}px;
    top: ${y}px;
  `;
  return el;
};

const calculateSpotlightValues = (radius: number) => ({
  proximity: radius * 0.5,
  fadeDistance: radius * 0.75
});

const updateCardGlowProperties = (card: HTMLElement, mouseX: number, mouseY: number, glow: number, radius: number) => {
  const rect = card.getBoundingClientRect();
  const relativeX = ((mouseX - rect.left) / rect.width) * 100;
  const relativeY = ((mouseY - rect.top) / rect.height) * 100;

  card.style.setProperty('--glow-x', `${relativeX}%`);
  card.style.setProperty('--glow-y', `${relativeY}%`);
  card.style.setProperty('--glow-intensity', glow.toString());
  card.style.setProperty('--glow-radius', `${radius}px`);
};

const ParticleCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  disableAnimations?: boolean;
  style?: React.CSSProperties;
  particleCount?: number;
  glowColor?: string;
  enableTilt?: boolean;
  clickEffect?: boolean;
  enableMagnetism?: boolean;
}> = ({
  children,
  className = '',
  disableAnimations = false,
  style,
  particleCount = DEFAULT_PARTICLE_COUNT,
  glowColor = DEFAULT_GLOW_COLOR,
  enableTilt = true,
  clickEffect = false,
  enableMagnetism = false
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const isHoveredRef = useRef(false);
  const memoizedParticles = useRef<HTMLDivElement[]>([]);
  const particlesInitialized = useRef(false);
  const magnetismAnimationRef = useRef<gsap.core.Tween | null>(null);

  const initializeParticles = useCallback(() => {
    if (particlesInitialized.current || !cardRef.current) return;
    const { width, height } = cardRef.current.getBoundingClientRect();
    memoizedParticles.current = Array.from({ length: particleCount }, () =>
      createParticleElement(Math.random() * width, Math.random() * height, glowColor)
    );
    particlesInitialized.current = true;
  }, [particleCount, glowColor]);

  const clearAllParticles = useCallback(() => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
    magnetismAnimationRef.current?.kill();
    particlesRef.current.forEach(particle => {
      gsap.to(particle, {
        scale: 0,
        opacity: 0,
        duration: 0.3,
        ease: 'back.in(1.7)',
        onComplete: () => particle.parentNode?.removeChild(particle)
      });
    });
    particlesRef.current = [];
  }, []);

  const animateParticles = useCallback(() => {
    if (!cardRef.current || !isHoveredRef.current) return;
    if (!particlesInitialized.current) initializeParticles();

    memoizedParticles.current.forEach((particle, index) => {
      const timeoutId = setTimeout(() => {
        if (!isHoveredRef.current || !cardRef.current) return;
        const clone = particle.cloneNode(true) as HTMLDivElement;
        cardRef.current.appendChild(clone);
        particlesRef.current.push(clone);
        gsap.fromTo(clone, { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, ease: 'back.out(1.7)' });
      }, index * 100);
      timeoutsRef.current.push(timeoutId);
    });
  }, [initializeParticles]);

  useEffect(() => {
    if (disableAnimations || !cardRef.current) return;
    const element = cardRef.current;
    const handleMouseEnter = () => { isHoveredRef.current = true; animateParticles(); };
    const handleMouseLeave = () => { isHoveredRef.current = false; clearAllParticles(); gsap.to(element, { rotateX: 0, rotateY: 0, x: 0, y: 0, duration: 0.3 }); };
    const handleMouseMove = (e: MouseEvent) => {
      if (!enableTilt && !enableMagnetism) return;
      const rect = element.getBoundingClientRect();
      const x = e.clientX - rect.left, y = e.clientY - rect.top;
      const centerX = rect.width / 2, centerY = rect.height / 2;
      if (enableTilt) gsap.to(element, { rotateX: ((y - centerY) / centerY) * -10, rotateY: ((x - centerX) / centerX) * 10, duration: 0.1 });
      if (enableMagnetism) gsap.to(element, { x: (x - centerX) * 0.05, y: (y - centerY) * 0.05, duration: 0.3 });
    };
    element.addEventListener('mouseenter', handleMouseEnter);
    element.addEventListener('mouseleave', handleMouseLeave);
    element.addEventListener('mousemove', handleMouseMove);
    return () => {
      element.removeEventListener('mouseenter', handleMouseEnter);
      element.removeEventListener('mouseleave', handleMouseLeave);
      element.removeEventListener('mousemove', handleMouseMove);
      clearAllParticles();
    };
  }, [animateParticles, clearAllParticles, disableAnimations, enableTilt, enableMagnetism]);

  return <div ref={cardRef} className={`${className} relative overflow-hidden`} style={style}>{children}</div>;
};

const GlobalSpotlight: React.FC<{ gridRef: React.RefObject<HTMLDivElement | null>; glowColor?: string; }> = ({ gridRef, glowColor = DEFAULT_GLOW_COLOR }) => {
  const spotlightRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const spotlight = document.createElement('div');
    spotlight.style.cssText = `position: fixed; width: 600px; height: 600px; border-radius: 50%; pointer-events: none; background: radial-gradient(circle, rgba(${glowColor}, 0.15) 0%, transparent 70%); z-index: 200; opacity: 0; transform: translate(-50%, -50%); mix-blend-mode: screen;`;
    document.body.appendChild(spotlight);
    spotlightRef.current = spotlight;
    const handleMouseMove = (e: MouseEvent) => {
      if (!spotlightRef.current || !gridRef.current) return;
      gsap.to(spotlightRef.current, { left: e.clientX, top: e.clientY, opacity: 1, duration: 0.2 });
      gridRef.current.querySelectorAll('.card').forEach(card => updateCardGlowProperties(card as HTMLElement, e.clientX, e.clientY, 1, 300));
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => { window.removeEventListener('mousemove', handleMouseMove); spotlight.remove(); };
  }, [gridRef, glowColor]);
  return null;
};

const MagicBento: React.FC<BentoProps> = ({
  textAutoHide = true,
  enableStars = true,
  enableSpotlight = true,
  enableBorderGlow = true,
  disableAnimations = false,
  glowColor = DEFAULT_GLOW_COLOR,
  particleCount = DEFAULT_PARTICLE_COUNT
}) => {
  const gridRef = useRef<HTMLDivElement>(null);

  return (
    <>
      <style>{`
        .bento-section {
          --glow-x: 50%; --glow-y: 50%; --glow-intensity: 0; --glow-radius: 200px;
          --glow-color: ${glowColor}; --border-color: #392e4e; --background-dark: #060010;
        }
        .card-responsive {
          display: grid; gap: 0.5rem; width: 90%; margin: 0 auto; padding: 0.5rem;
          grid-template-columns: 1fr;
        }
        @media (min-width: 600px) { .card-responsive { grid-template-columns: repeat(2, 1fr); } }
        @media (min-width: 1024px) { 
          .card-responsive { grid-template-columns: repeat(4, 1fr); }
          .card-responsive .card:nth-child(3) { grid-column: span 2; grid-row: span 2; }
          .card-responsive .card:nth-child(4) { grid-column: 1 / span 2; grid-row: 2 / span 2; }
          .card-responsive .card:nth-child(6) { grid-column: 4; grid-row: 3; }
        }
        .card--border-glow::after {
          content: ''; position: absolute; inset: 0; padding: 6px;
          background: radial-gradient(var(--glow-radius) circle at var(--glow-x) var(--glow-y), rgba(${glowColor}, calc(var(--glow-intensity) * 0.8)) 0%, transparent 60%);
          border-radius: inherit; -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          mask-composite: exclude; pointer-events: none; z-index: 1;
        }
        .text-clamp-1 { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 1; overflow: hidden; }
        .text-clamp-2 { display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
      `}</style>

      {enableSpotlight && <GlobalSpotlight gridRef={gridRef} glowColor={glowColor} />}

      <div ref={gridRef} className="bento-section w-full pt-4 px-4">
        <div className="card-responsive max-w-7xl mx-auto">
          {cardData.map((card, index) => (
            <ParticleCard
              key={index}
              className={`card group relative flex flex-col justify-between p-5 rounded-[20px] border border-solid border-[#392e4e] overflow-hidden min-h-[200px] aspect-[4/3] transition-all duration-300 ${enableBorderGlow ? 'card--border-glow' : ''}`}
              style={{ backgroundColor: card.color || '#060010' }}
              particleCount={particleCount}
              glowColor={glowColor}
            >
              {/* Image Layer (Arbitrary Photo) */}
              {card.image && (
                <div className="absolute inset-0 z-0 opacity-0 group-hover:opacity-40 transition-opacity duration-500 ease-in-out">
                  <img src={card.image} alt="" className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/30" />
                </div>
              )}

              {/* Content Header */}
              <div className="relative z-10 text-white">
                <span className="text-base font-light opacity-80">{card.label}</span>
              </div>

              {/* Content Footer */}
              <div className="relative z-10 text-white">
                <h3 className={`font-normal text-base mb-1 ${textAutoHide ? 'text-clamp-1' : ''}`}>{card.title}</h3>
                <p className={`text-xs opacity-90 leading-5 ${textAutoHide ? 'text-clamp-2' : ''}`}>{card.description}</p>
              </div>
            </ParticleCard>
          ))}
        </div>
      </div>
    </>
  );
};

export default MagicBento;