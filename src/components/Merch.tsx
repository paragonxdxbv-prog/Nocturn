import { ShoppingBag, ArrowRight } from 'lucide-react';

const products = [
  {
    id: 1,
    name: "NOCTURN HOODIE",
    price: "$85.00",
    image: "https://w0.peakpx.com/wallpaper/416/579/HD-wallpaper-red-rapping-hood-alone-amoled-black-dark-hoodie-hq-music-night-person-red.jpg",
    tag: "LIMITED"
  },
  {
    id: 2,
    name: "MIDNIGHT THEORY VINYL",
    price: "$45.00",
    image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?auto=format&fit=crop&q=80&w=1000",
    tag: "PRE-ORDER"
  },
  {
    id: 3,
    name: "STILLNESS OVERSIZE TEE",
    price: "$40.00",
    image: "https://www.thebtclub.com/cdn/shop/files/tee-mockup-of-a-man-holding-two-video-game-controllers-m28455_1.jpg?v=1748242712&width=375",
    tag: "NEW"
  }
];

export default function Merch() {
  return (
    <section id="merch" className="py-24 px-6 md:px-12 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 animate-on-scroll">
          <div className="max-w-md">
            <div className="text-accent text-[10px] uppercase tracking-[0.4em] font-bold mb-4 font-sans">WEAR THE DARKNESS</div>
            <h2 className="text-4xl md:text-6xl font-serif tracking-tight uppercase leading-none">Merchandise</h2>
          </div>
          <button className="hidden md:flex items-center gap-2 group text-[10px] uppercase tracking-[0.4em] font-bold text-white/40 hover:text-white transition-colors border-b border-white/10 pb-2 mb-2">
            Visit Online Store
            <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <div 
              key={product.id} 
              className="group animate-on-scroll flex flex-col h-full bg-white/[0.02] border border-white/5 p-4 rounded-sm hover:border-accent/40 transition-colors duration-500"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-sm mb-6 bg-zinc-900 border border-white/5">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-cover grayscale brightness-75 transition-all duration-700 group-hover:grayscale-0 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-accent/90 backdrop-blur-sm px-3 py-1 rounded-sm text-[9px] font-bold tracking-[0.2em] text-white">
                  {product.tag}
                </div>
                <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500" />
                
                {/* Shop Now Overlay */}
                <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-black to-transparent">
                  <button className="w-full py-4 bg-white text-black text-[9px] font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:bg-accent hover:text-white transition-all">
                    <ShoppingBag size={14} />
                    Add to Cart
                  </button>
                </div>
              </div>

              <div className="flex flex-col flex-1">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-base font-serif tracking-wide uppercase group-hover:text-accent transition-colors leading-tight max-w-[70%] text-left">
                    {product.name}
                  </h3>
                  <span className="text-[11px] font-bold tracking-widest font-sans text-white/50">{product.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
