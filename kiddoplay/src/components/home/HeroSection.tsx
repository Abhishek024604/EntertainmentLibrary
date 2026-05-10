

export default function HeroSection() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
      <img 
        alt="Playroom hero background" 
        width="1920" 
        height="1080" 
        className="absolute inset-0 w-full h-full object-cover" 
        src="https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/hero-playroom.png?w=1920&q=85&fit=cover&f=auto&dpr=2" 
        style={{ objectFit: 'cover' }} 
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/30"></div>
      
      <div className="absolute top-[10%] left-[8%] text-5xl animate-bounce" style={{ animationDuration: '3s' }}>⭐</div>
      <div className="absolute top-[15%] right-[12%] text-4xl animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>☁️</div>
      <div className="absolute bottom-[20%] left-[15%] text-3xl animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}>✨</div>
      <div className="absolute bottom-[25%] right-[10%] text-5xl animate-bounce" style={{ animationDuration: '4.5s', animationDelay: '1.5s' }}>🌈</div>
      <div className="absolute top-[40%] left-[5%] text-3xl animate-bounce" style={{ animationDuration: '5s', animationDelay: '2s' }}>☁️</div>
      
      <div className="relative z-10 text-center px-6 max-w-3xl">
        <div>
          <h1 className="font-[Fredoka] text-5xl md:text-7xl text-white drop-shadow-lg leading-tight">Welcome to the Playroom!</h1>
        </div>
        <div>
          <p className="mt-6 text-xl md:text-2xl text-white/90 font-medium drop-shadow">Watch magical videos and read amazing storybooks!</p>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a className="squish inline-flex items-center gap-2 rounded-2xl bg-amber-400 hover:bg-amber-300 text-amber-950 font-[Fredoka] text-lg px-8 py-4 shadow-lg transition-colors" href="/videos">
            <span>🎬</span>
            <span>Watch Videos</span>
          </a>
          <a className="squish inline-flex items-center gap-2 rounded-2xl bg-rose-400 hover:bg-rose-300 text-white font-[Fredoka] text-lg px-8 py-4 shadow-lg transition-colors" href="/storybooks">
            <span>📚</span>
            <span>Read Stories</span>
          </a>
        </div>
      </div>
    </section>
  );
}
