'use client';

import { useEffect, useRef } from 'react';

/**
 * Linear Interpolation for smooth motion
 * $$p1 + (p2 - p1) * t$$
 */
function lerp(p1: number, p2: number, t: number): number {
  return p1 + (p2 - p1) * t;
}

interface Item {
  image: string;
  title: string;
}

const items: Item[] = [
  { image: '/littlewins/littlewins1.jpg', title: 'Win 1' },
  { image: '/littlewins/littlewins2.jpg', title: 'Win 2' },
  { image: '/littlewins/littlewins3.jpg', title: 'Win 3' },
  { image: '/littlewins/littlewins4.jpg', title: 'Win 4' },
  { image: '/littlewins/littlewins5.jpg', title: 'Win 5' },
  { image: '/littlewins/littlewins6.jpg', title: 'Win 6' },
  { image: '/littlewins/littlewins7.jpg', title: 'Win 7' },
];

export default function LittleWinsPage() {
  return (
    /* Updated the main wrapper:
       - 'pt-4': Minimum top padding.
       - 'justify-start': Keeps items at the top.
    */
    <main className="min-h-screen text-white flex flex-col items-center justify-start pt-20 md:pt-20 overflow-hidden">
      <div className="w-full">
        <CircularGallery items={items} />
      </div>
    </main>
  );
}

function CircularGallery({ items }: { items: Item[] }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  
  const xRef = useRef(0);
  const targetXRef = useRef(0);
  const rafRef = useRef<number>(0);
  
  const isDragging = useRef(false);
  const lastX = useRef(0);

  const displayItems = [...items, ...items, ...items];

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const setWidth = track.scrollWidth / 3;
    xRef.current = setWidth;
    targetXRef.current = setWidth;

    const animate = () => {
      xRef.current = lerp(xRef.current, targetXRef.current, 0.08);

      if (targetXRef.current > setWidth * 2) {
        const excess = targetXRef.current - setWidth * 2;
        targetXRef.current = setWidth + excess;
        xRef.current -= setWidth;
      }
      
      if (targetXRef.current < setWidth) {
        const excess = setWidth - targetXRef.current;
        targetXRef.current = (setWidth * 2) - excess;
        xRef.current += setWidth;
      }

      track.style.transform = `translateX(${-xRef.current}px)`;
      rafRef.current = requestAnimationFrame(animate);
    };
    
    rafRef.current = requestAnimationFrame(animate);

    const onStart = (clientX: number) => {
      isDragging.current = true;
      lastX.current = clientX;
      if (track) track.style.cursor = 'grabbing';
    };

    const onMove = (clientX: number) => {
      if (!isDragging.current) return;
      const deltaX = clientX - lastX.current;
      targetXRef.current -= deltaX * 1.5;
      lastX.current = clientX;
    };

    const onEnd = () => {
      isDragging.current = false;
      if (track) track.style.cursor = 'grab';
    };

    const onMouseDown = (e: MouseEvent) => onStart(e.clientX);
    const onMouseMove = (e: MouseEvent) => onMove(e.clientX);
    const onMouseUp = () => onEnd();

    const onTouchStart = (e: TouchEvent) => onStart(e.touches[0].clientX);
    const onTouchMove = (e: TouchEvent) => onMove(e.touches[0].clientX);
    const onTouchEnd = () => onEnd();

    const onWheel = (e: WheelEvent) => {
      targetXRef.current += e.deltaY * 0.5;
    };

    const el = scrollRef.current;
    el?.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    el?.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd);
    el?.addEventListener('wheel', onWheel, { passive: true });

    return () => {
      cancelAnimationFrame(rafRef.current);
      el?.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      el?.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      el?.removeEventListener('wheel', onWheel);
    };
  }, [items.length]);

  return (
    /* Updated the Gallery Wrapper:
       - '-mt-4 md:-mt-10': Negative margin to physically pull the photos higher.
       - 'py-4': Reduced vertical padding to avoid pushing the photos down.
    */
    <div 
      ref={scrollRef} 
      className="overflow-hidden cursor-grab select-none w-full flex items-center py-4 -mt-4 md:-mt-10" 
      style={{ perspective: '1200px' }}
    >
      <div
        ref={trackRef}
        className="flex gap-8 md:gap-16" 
        style={{ willChange: 'transform' }}
      >
        {displayItems.map((item, i) => (
          <div
            key={i}
            className="relative flex-shrink-0 w-64 h-96 md:w-96 md:h-[600px] rounded-[2.5rem] overflow-hidden group shadow-2xl transition-opacity duration-500"
            style={{
              transform: `rotate(${( (i % items.length) - (items.length - 1) / 2) * 1.5}deg)`,
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
              draggable={false}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
               <span className="text-xl font-medium tracking-tight">{item.title}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}