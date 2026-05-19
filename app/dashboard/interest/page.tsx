'use client';

import { useRef, useEffect, useCallback, useState } from 'react';

interface Team {
  name: string;
  league: string;
  color: string;
  accent: string;
  logo: string;
  fact: string;
  fact2: string;
  wins: string;
  label: string;
  span?: string;
}

const teams: Team[] = [
  {
    name: 'Miami Heat',
    league: 'NBA',
    color: '#98002E',
    accent: '#F9A01B',
    logo: '🔥',
    fact: '3x NBA Champions (2006, 2012, 2013)',
    fact2: 'Home of the famous "Heat Culture" — one of the most resilient teams in the league.',
    wins: '3 Rings',
    label: 'Fan Fave',
    span: 'md:col-span-2',
  },
  {
    name: 'Kansas City Chiefs',
    league: 'NFL',
    color: '#E31837',
    accent: '#FFB81C',
    logo: '🏈',
    fact: '4x Super Bowl Champions including back-to-back in 2023-2024',
    fact2: 'Patrick Mahomes leads one of the greatest dynasties in modern NFL history.',
    wins: '4 Rings',
    label: 'Dynasty',
  },
  {
    name: 'Gilas Pilipinas',
    league: 'Basketball',
    color: '#0038A8',
    accent: '#CE1126',
    logo: '🇵🇭',
    fact: 'Heart of Philippine basketball — representing the nation with pride.',
    fact2: 'FIBA Asia Cup competitors, bringing Filipino passion to the global stage.',
    wins: 'National Pride',
    label: 'Heart',
  },
  {
    name: 'Karasuno',
    league: 'Anime · Haikyuu!!',
    color: '#1a1a2e',
    accent: '#F97316',
    logo: '🏐',
    fact: '"Fallen Powerhouse" rising again under Hinata & Kageyama',
    fact2: '"The little giant" spirit — small in stature, limitless in heart and determination.',
    wins: 'Spring High',
    label: 'Iconic',
    span: 'md:col-span-2',
  },
  {
    name: 'Barangay Ginebra',
    league: 'PBA',
    color: '#E31837',
    accent: '#FFFFFF',
    logo: '🍺',
    fact: 'The most popular team in the PBA with 15 championships.',
    fact2: 'Famous for the "Never Say Die" spirit that captures the heart of every Filipino fan.',
    wins: '15 Titles',
    label: 'NSD Spirit',
    span: 'md:col-span-2',
  },
];

function BentoCard({ team }: { team: Team }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative overflow-hidden rounded-3xl p-6 flex flex-col justify-between cursor-default transition-transform duration-300 ${isHovered ? '-translate-y-1' : ''} ${team.span || ''}`}
      style={{
        background: team.color,
        minHeight: '220px',
        border: `1px solid ${team.accent}22`,
        boxShadow: isHovered ? `0 20px 60px ${team.color}88, 0 0 30px ${team.accent}33` : '0 4px 20px rgba(0,0,0,0.4)',
      }}
    >
      {/* Glow Effect */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 300px at ${glowPos.x}% ${glowPos.y}%, ${team.accent}22, transparent 70%)`,
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Border Glow */}
      <div
        className="absolute inset-0 rounded-3xl pointer-events-none transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 200px at ${glowPos.x}% ${glowPos.y}%, ${team.accent}55, transparent 60%)`,
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          padding: '1.5px',
          opacity: isHovered ? 1 : 0,
        }}
      />

      {/* Top Row */}
      <div className="flex items-start justify-between relative z-10">
        <div>
          <span
            className="text-xs font-semibold px-3 py-1 rounded-full uppercase tracking-wider"
            style={{ background: `${team.accent}33`, color: team.accent }}
          >
            {team.label}
          </span>
          <p className="text-white/50 text-xs mt-2 uppercase tracking-widest">{team.league}</p>
        </div>
        <span className="text-5xl">{team.logo}</span>
      </div>

      {/* Bottom Row */}
      <div className="relative z-10 mt-4">
        <h2 className="text-2xl font-black text-white mb-1">{team.name}</h2>
        <p className="text-white/60 text-sm leading-relaxed">{team.fact}</p>
        {isHovered && (
          <p className="text-white/40 text-xs mt-2 leading-relaxed transition-all">{team.fact2}</p>
        )}
        <div className="mt-3">
          <span
            className="text-sm font-bold px-3 py-1 rounded-full"
            style={{ background: `${team.accent}44`, color: team.accent }}
          >
            {team.wins}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function InterestPage() {
  return (
    <div className="min-h-screen text-white px-4 py-4 mt-2 max-w-7xl mx-auto">
      <div className="mb-8">
        {/* Header space */}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-min">
        {teams.map((team) => (
          <BentoCard key={team.name} team={team} />
        ))}
      </div>

      {/* Extra fun facts section */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 pb-12">
        <div className="rounded-3xl p-5 border border-white/10 bg-white/5 backdrop-blur-sm">
          <p className="text-purple-300 text-xs uppercase tracking-widest mb-2">Fandom Level</p>
          <p className="text-white font-bold text-xl">Ride or Die 🔥</p>
          <p className="text-gray-400 text-sm mt-1">Through every win and heartbreak</p>
        </div>
        <div className="rounded-3xl p-5 border border-white/10 bg-white/5 backdrop-blur-sm">
          <p className="text-purple-300 text-xs uppercase tracking-widest mb-2">Favorite Sport</p>
          <p className="text-white font-bold text-xl">Basketball 🏀</p>
          <p className="text-gray-400 text-sm mt-1">Hoops is life, always and forever</p>
        </div>
        <div className="rounded-3xl p-5 border border-white/10 bg-white/5 backdrop-blur-sm">
          <p className="text-purple-300 text-xs uppercase tracking-widest mb-2">Also watching</p>
          <p className="text-white font-bold text-xl">Anime + NFL 🏈</p>
          <p className="text-gray-400 text-sm mt-1">Haikyuu inspired my love for volleyball</p>
        </div>
      </div>
    </div>
  );
}