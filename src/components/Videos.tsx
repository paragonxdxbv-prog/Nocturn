import { Play } from 'lucide-react';

const videos = [
  {
    id: 1,
    title: "Ghost City (Official Music Video)",
    views: "2.4M Views",
    image: "https://videocdn.cdnpk.net/videos/a359f0cf-db03-559c-ba0e-e04784867765/horizontal/thumbnails/large.jpg?semt=ais_hybrid&item_id=6400173&w=740&q=80"
  },
  {
    id: 2,
    title: "Midnight Theory (Visualizer)",
    views: "850K Views",
    image: "https://c4.wallpaperflare.com/wallpaper/827/325/144/journey-4k-image-desktop-wallpaper-preview.jpg"
  },
  {
    id: 3,
    title: "Static Dreams (Live from Toronto)",
    views: "1.2M Views",
    image: "https://videocdn.cdnpk.net/videos/e03c3bb7-1af0-5743-89e5-a4a14eefd37d/horizontal/thumbnails/large.jpg?semt=ais_hybrid&item_id=6394084&w=740&q=80"
  }
];

export default function Videos() {
  return (
    <section id="video" className="py-24 px-6 md:px-12 bg-secondary-bg relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 animate-on-scroll">
          <div className="max-w-md">
            <div className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-4 font-sans">CINEMATICS</div>
            <h2 className="text-4xl md:text-6xl font-serif tracking-tight uppercase leading-none">Visual Journeys</h2>
          </div>
          <button className="hidden md:block text-[10px] uppercase tracking-[0.4em] font-bold text-white/40 hover:text-white transition-colors border-b border-white/10 pb-2 mb-2">
            Watch All on YouTube
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, i) => (
            <div 
              key={video.id} 
              className="group cursor-pointer animate-on-scroll flex flex-col h-full"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="relative aspect-video overflow-hidden rounded-sm border border-white/5 mb-6">
                <img 
                  src={video.image} 
                  alt={video.title} 
                  className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:grayscale-0 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors" />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-accent group-hover:border-accent group-hover:shadow-[0_0_20px_rgba(139,0,255,0.4)] transition-all duration-500">
                    <Play fill="white" size={20} className="ml-1" />
                  </div>
                </div>
              </div>

              <div className="flex flex-col flex-1">
                <h3 className="text-lg font-serif tracking-wide mb-2 group-hover:text-accent transition-colors leading-tight">
                  {video.title}
                </h3>
                <div className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-sans mt-auto">
                  {video.views}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
