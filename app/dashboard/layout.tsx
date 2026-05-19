'use client';

import Aurora from '../ui/aurora';
import GooeyNav from '../ui/GooeyNav';

const navItems = [
  { label: 'Profile', href: '/dashboard/profile' },
  { label: 'Daily Life', href: '/dashboard/daily-life' },
  { label: 'Interest', href: '/dashboard/interest' },
  { label: 'Little Wins', href: '/dashboard/little-wins' },
  { label: 'Fun Fact', href: '/dashboard/fun-fact'} 
];

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col relative bg-black">
      {/* Aurora Background */}
      <div className="fixed inset-0 z-0">
        <Aurora
          colorStops={['#be38f3', '#B19EEF', '#371a94']}
          blend={0.5}
          amplitude={1.0}
          speed={1}
        />
      </div>

      {/* Gooey Navigation Bar */}
      <div className="fixed top-0 left-0 right-0 z-20 flex justify-center py-4">
        <GooeyNav
          items={navItems}
          animationTime={600}
          particleCount={15}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mt-20 flex-1">
        {children}
      </div>
    </div>
  );
}
