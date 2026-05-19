'use client';

export default function ProfilePage() {
  const techIcons = [
    { name: 'JavaScript', color: '#F7DF1E', bg: '#000', letter: 'JS' },
    { name: 'Python', color: '#3776AB', bg: '#FFD43B', letter: 'Py' },
    { name: 'Java', color: '#ED8B00', bg: '#fff', letter: 'Ja' },
    { name: 'C++', color: '#00599C', bg: '#fff', letter: 'C++' },
    { name: 'HTML', color: '#E34F26', bg: '#fff', letter: '</>' },
    { name: 'CSS', color: '#1572B6', bg: '#fff', letter: 'CSS' },
    { name: 'Next.js', color: '#fff', bg: '#000', letter: 'N' },
    { name: 'TypeScript', color: '#3178C6', bg: '#fff', letter: 'TS' },
  ];
  

  const doubled = [...techIcons, ...techIcons];

  return ( 
    <div className="min-h-screen text-white flex flex-col">
      {/* Hero Section - Adjusted py-12 to pt-4 (moves it up) and gap-10 to gap-4 (brings elements closer) */}
      <div className="flex flex-col md:flex-row items-start justify-center flex-1 px-4 md:px-32 pt-12 pb-12 gap-5 md:gap-60">
        
        {/* Left - Text & Tech Stack */}
        <div className="flex-1 max-w-xl mt-8 md:mt-16"> {/* Added mt to align better with the photo top */}
          <p className="text-gray-400 text-lg mb-2 tracking-wide">Hi, I'm</p>
          <h1 className="text-6xl md:text-8xl font-black leading-none mb-6 bg-gradient-to-br from-white via-purple-200 to-purple-500 bg-clip-text text-transparent">
            Julius Noel<br />Miranda
          </h1>
          <p className="text-gray-300 text-xl mb-1 font-light">
            BS Computer Science
          </p>
          <p className="text-gray-400 text-base mb-8 max-w-md">
            Aspiring Data Scientist | 2nd Year BSCS Statistical Computing Track @ UP Manila | 
            DOST-SEI Scholar | Learning Data Science & AI
          </p>

          {/* Tech Icons Scrolling Ticker */}
          <div className="w-full max-w-md overflow-hidden py-4 border-t border-white/5">
            <p className="text-gray-500 text-[10px] mb-4 uppercase tracking-[0.2em] font-semibold">Tech Stack</p>
            <style>{`
              @keyframes scrollLeft {
                from { transform: translateX(0); }
                to { transform: translateX(-50%); }
              }
              .ticker-track {
                display: flex;
                gap: 1.5rem;
                animation: scrollLeft 25s linear infinite;
                width: max-content;
              }
            `}</style>
            <div className="overflow-hidden">
              <div className="ticker-track">
                {doubled.map((tech, i) => (
                  <div key={i} className="flex items-center gap-2 flex-shrink-0">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-[10px] shadow-lg border border-white/10"
                      style={{ background: tech.bg, color: tech.color }}
                    >
                      {tech.letter}
                    </div>
                    <span className="text-[11px] text-gray-400 whitespace-nowrap font-medium">{tech.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right - Photo - Adjusted size slightly to keep things tight */}
        <div className="flex-shrink-0 mt-12 md:mt-16">
          <div className="relative w-64 h-72 md:w-80 md:h-[400px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl shadow-purple-900/40">
            <img
              src="/profile-photo.jpg"
              alt="Profile"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}