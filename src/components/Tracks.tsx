import { Play, Share2, MoreHorizontal } from 'lucide-react';

const tracks = [
  { id: "01", name: "Shattered Glass", duration: "03:42" },
  { id: "02", name: "Ghost City", duration: "04:15" },
  { id: "03", name: "Midnight Theory", duration: "05:10" },
  { id: "04", name: "Neon Rain", duration: "03:55" },
  { id: "05", name: "Vanta Black Outro", duration: "02:18" },
];

export default function Tracks() {
  return (
    <section className="py-24 px-6 md:px-12 bg-black relative">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-16 animate-on-scroll">
          <h2 className="text-4xl md:text-5xl uppercase font-serif tracking-tight">Tracklist</h2>
          <div className="text-[10px] uppercase tracking-[0.4em] text-white/30 hidden md:block">05 / 12 Selected</div>
        </div>

        <div className="flex flex-col border-t border-white/5">
          {tracks.map((track, i) => (
            <div 
              key={track.id}
              className="flex items-center gap-6 py-6 border-b border-white/5 group hover:bg-white/[0.02] px-4 transition-all duration-300 animate-on-scroll"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="w-8 text-[10px] font-medium text-white/20 group-hover:text-accent font-sans">
                {track.id}
              </div>
              
              <div className="relative overflow-hidden">
                <button className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center transition-all duration-300 group-hover:bg-accent group-hover:border-accent group-hover:shadow-[0_0_15px_rgba(139,0,255,0.4)]">
                  <Play size={14} fill="currentColor" className="text-white ml-0.5" />
                </button>
              </div>

              <div className="flex-1">
                <div className="text-sm md:text-base font-light tracking-[0.1em] group-hover:text-accent transition-colors">
                  {track.name}
                </div>
              </div>

              <div className="text-[10px] text-white/30 tracking-widest font-sans uppercase">
                {track.duration}
              </div>

              <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="text-white/40 hover:text-white transition-colors">
                  <Share2 size={14} />
                </button>
                <button className="text-white/40 hover:text-white transition-colors">
                  <MoreHorizontal size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center animate-on-scroll">
          <button className="text-[10px] uppercase tracking-[0.4em] font-bold text-white/40 hover:text-accent transition-colors border-b border-white/10 pb-2">
            View All 12 Tracks
          </button>
        </div>
      </div>
    </section>
  );
}
