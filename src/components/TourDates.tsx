import { Ticket } from 'lucide-react';

const dates = [
  { date: "JUL 14, 2026", city: "LONDON, UK", venue: "THE O2 ARENA", status: "SOLD OUT" },
  { date: "JUL 18, 2026", city: "PARIS, FR", venue: "ACCOR ARENA", status: "TICKETS" },
  { date: "JUL 22, 2026", city: "BERLIN, DE", venue: "MERCEDES-BENZ ARENA", status: "TICKETS" },
  { date: "JUL 28, 2026", city: "NEW YORK, NY", venue: "MADISON SQUARE GARDEN", status: "SOLD OUT" },
  { date: "AUG 02, 2026", city: "TORONTO, ON", venue: "SCOTIABANK ARENA", status: "TICKETS" },
];

export default function TourDates() {
  return (
    <section id="tour" className="py-24 px-6 md:px-12 bg-black relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20 animate-on-scroll">
          <div className="text-accent text-[10px] uppercase tracking-[0.6em] font-bold mb-4 font-sans leading-relaxed">ON THE ROAD</div>
          <h2 className="text-5xl md:text-7xl font-serif tracking-tight uppercase">Tour Dates</h2>
        </div>

        <div className="flex flex-col">
          {dates.map((item, i) => (
            <div 
              key={i}
              className="group flex flex-col md:flex-row md:items-center justify-between py-10 md:py-8 border-b border-white/5 hover:bg-white/[0.01] px-4 transition-all duration-300 animate-on-scroll"
            >
              <div className="flex flex-col mb-4 md:mb-0">
                <span className="text-accent text-[11px] font-bold tracking-[0.2em] mb-1 font-sans">{item.date}</span>
                <span className="text-2xl md:text-3xl font-serif tracking-wide uppercase group-hover:translate-x-2 transition-transform duration-500">{item.city}</span>
              </div>

              <div className="mb-6 md:mb-0">
                <span className="text-white/40 text-[10px] uppercase tracking-[0.3em] font-medium">{item.venue}</span>
              </div>

              <div>
                {item.status === "SOLD OUT" ? (
                  <button className="w-full md:w-32 py-3 bg-white/5 border border-white/10 rounded-sm text-[9px] uppercase tracking-[0.3em] font-bold text-red-500 cursor-not-allowed opacity-60">
                    SOLD OUT
                  </button>
                ) : (
                  <button className="w-full md:w-32 py-3 bg-white hover:bg-accent hover:border-accent text-black hover:text-white transition-all duration-300 rounded-sm text-[9px] uppercase tracking-[0.3em] font-bold flex items-center justify-center gap-2 group/btn">
                    <Ticket size={12} className="group-hover/btn:rotate-12 transition-transform" />
                    Buy Tickets
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
