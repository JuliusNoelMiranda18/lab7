'use client';

export default function DailyLifePage() {
  const photos = [
    { id: 1, url: '/dailylife/Unknown-4.jpg', className: 'md:col-span-2 md:row-span-2' },
    { id: 2, url: '/dailylife/Unknown-5.jpg', className: '' },
    { id: 3, url: '/dailylife/Unknown-6.jpg', className: 'md:row-span-2' },
    { id: 4, url: '/dailylife/Unknown-7.jpg', className: 'md:col-span-2' },
    { id: 5, url: '/dailylife/Unknown-8.jpg', className: '' },
    { id: 6, url: '/dailylife/Unknown-9.jpg', className: '' },
    { id: 7, url: '/dailylife/Unknown-10.jpg', className: 'md:col-span-2 md:row-span-2' },
    { id: 8, url: '/dailylife/Unknown-11.jpg', className: '' },
    { id: 9, url: '/dailylife/Unknown-12.jpg', className: '' },
    { id: 10, url: '/dailylife/Unknown-13.jpg', className: 'md:col-span-2' },
    { id: 11, url: '/dailylife/Unknown-14.jpg', className: '' },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden pb-10">
      {/* 1. Added mt-24 to create space for the navbar 
          2. Removed grayscale from the img classes to keep full color
      */}
      <div className="grid grid-cols-2 md:grid-cols-4 grid-flow-dense gap-3 min-h-screen mt-8 px-1">
        {photos.map((photo) => (
          <div
            key={photo.id}
            className={`relative group overflow-hidden ${photo.className}`}
          >
            <img
              src={photo.url}
              alt="Daily life moment"
              className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110"
              style={{ minHeight: '100%' }}
              onError={(e) => { e.currentTarget.src = "https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=800"; }}
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
              <span className="text-white text-xs font-bold uppercase tracking-tighter">
                {photo.id}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}