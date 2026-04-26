export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-secondary/50 border-t border-white/5 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-20">
        <div className="w-full lg:w-1/2">
            <span className="text-[10px] text-accent font-bold uppercase tracking-[0.4em] block mb-2 font-bold">Connect</span>
            <h2 className="text-5xl md:text-7xl font-serif italic mb-12">Bookings &<br />Inquiries</h2>
            <div className="space-y-12">
                <div>
                    <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-4 font-bold">General Management</h4>
                    <p className="text-xl md:text-2xl font-light hover:text-accent transition-colors cursor-pointer font-serif italic">mgmt@nocturn.fm</p>
                </div>
                <div>
                    <h4 className="text-[10px] uppercase tracking-[0.3em] text-white/40 mb-4 font-bold">Press & Publicity</h4>
                    <p className="text-xl md:text-2xl font-light hover:text-accent transition-colors cursor-pointer font-serif italic">press@nocturn.fm</p>
                </div>
            </div>
        </div>
        <div className="w-full lg:w-1/2">
            <form className="bg-white/[0.03] backdrop-blur-xl border border-white/10 p-8 md:p-12 rounded-2xl shadow-3xl flex flex-col gap-8 text-white">
                <input className="bg-transparent border-b border-white/10 py-3 focus:border-accent outline-none transition-all" placeholder="Full Name" />
                <input className="bg-transparent border-b border-white/10 py-3 focus:border-accent outline-none transition-all" placeholder="Email" />
                <textarea rows={4} className="bg-transparent border-b border-white/10 py-3 focus:border-accent outline-none transition-all resize-none" placeholder="Message" />
                <button className="w-full py-4 bg-accent hover:bg-[#A020F0] text-white text-[10px] uppercase tracking-[0.3em] font-bold rounded-sm transition-all">
                    Send Message
                </button>
            </form>
        </div>
      </div>
    </section>
  );
}
