import { Music, Play, ExternalLink } from 'lucide-react';

export default function LatestRelease() {
  return (
    <section id="music" className="py-32 px-6 md:px-12 bg-secondary-bg relative overflow-hidden animate-on-scroll">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          {/* Album Artwork */}
          <div className="w-full lg:w-1/2">
            <div className="relative group">
              <div className="aspect-square bg-zinc-900 overflow-hidden rounded-sm border border-white/10 shadow-2xl transition-transform duration-700 group-hover:scale-105 group-hover:rotate-1">
                <img 
                  src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=1000" 
                  alt="Midnight Theory Album Cover" 
                  className="w-full h-full object-cover opacity-60 mix-blend-overlay transition-opacity duration-700 group-hover:opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent pointer-events-none" />
                
                {/* Vinyl Effect */}
                <div className="absolute inset-0 flex items-center justify-center opacity-10 group-hover:opacity-20 transition-opacity duration-700">
                  <div className="w-4/5 h-4/5 border-[10px] border-white rounded-full" />
                </div>
              </div>
              
              {/* Play Button Overlay */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/40 backdrop-blur-sm">
                <div className="w-20 h-20 rounded-full bg-accent flex items-center justify-center shadow-[0_0_40px_rgba(139,0,255,0.6)] cursor-pointer hover:scale-110 transition-transform">
                  <Play fill="white" size={32} />
                </div>
              </div>
            </div>
          </div>

          {/* Album Info */}
          <div className="w-full lg:w-1/2">
            <div className="mb-4 text-accent text-[10px] uppercase tracking-[0.4em] font-bold font-sans">
              FEATURED ALBUM
            </div>
            
            <h2 className="text-5xl md:text-7xl mb-6 font-serif tracking-tight leading-tight uppercase">
              Midnight Theory
            </h2>
            
            <p className="text-white/40 text-sm md:text-base leading-relaxed mb-10 max-w-lg font-light tracking-wide">
              Produced by NOCTURN in collaboration with midnight sessions across London and Toronto. 12 tracks exploring the deep textures of electronic soul and cinematic R&B.
            </p>

            <div className="flex items-center gap-8 mb-12">
              <div className="flex flex-col">
                <span className="text-[10px] text-white/30 uppercase tracking-[0.2em] mb-1">Duration</span>
                <span className="text-sm font-medium tracking-widest uppercase">48:24</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div className="flex flex-col">
                <span className="text-[10px] text-white/30 uppercase tracking-[0.2em] mb-1">Release</span>
                <span className="text-sm font-medium tracking-widest uppercase">Nov 2026</span>
              </div>
              <div className="w-[1px] h-8 bg-white/10" />
              <div className="flex flex-col">
                <span className="text-[10px] text-white/30 uppercase tracking-[0.2em] mb-1">Tracks</span>
                <span className="text-sm font-medium tracking-widest uppercase font-sans">12</span>
              </div>
            </div>

            {/* Waveform */}
            <div className="flex gap-1.5 h-12 items-end mb-12 opacity-40">
              {[...Array(24)].map((_, i) => (
                <div 
                  key={i} 
                  className="waveform-bar h-[10px] bg-accent/40" 
                  style={{ animationDelay: `${i * 0.05}s` }} 
                />
              ))}
              <span className="ml-4 text-[9px] uppercase tracking-[0.2em] text-white/40 mt-auto pb-1">Previewing: Static Dreams</span>
            </div>

            <div className="flex flex-wrap gap-4">
              <a href="#" className="inline-flex items-center gap-3 px-6 py-3 bg-[#1DB954]/10 border border-[#1DB954]/30 rounded-full hover:bg-[#1DB954] transition-all duration-300 group">
                <Music size={14} className="text-[#1DB954] group-hover:text-white" />
                <span className="text-[9px] font-bold tracking-[0.2em] uppercase">Spotify</span>
              </a>
              <a href="#" className="inline-flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all duration-300 group">
                <img src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" alt="Apple Music" className="w-3 invert group-hover:invert-0" />
                <span className="text-[9px] font-bold tracking-[0.2em] uppercase">Apple Music</span>
              </a>
              <a href="#" className="inline-flex items-center gap-3 px-6 py-3 bg-red-600/10 border border-red-600/30 rounded-full hover:bg-red-600 transition-all duration-300 group">
                <ExternalLink size={14} className="text-red-600 group-hover:text-white" />
                <span className="text-[9px] font-bold tracking-[0.2em] uppercase">YouTube</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
