export default function BookshelfBanner() {
  return (
    <section className="relative h-72 md:h-96 overflow-hidden rounded-b-[3rem]">
      <img 
        alt="Magic Bookshelf" 
        width="1600" 
        height="600" 
        className="absolute inset-0 w-full h-full object-cover" 
        src="https://interim-apricot-newt-ac165924cf.fimo.site/uploads/2026/04/15/bookshelf-banner.png?w=1600&q=85&fit=cover&f=auto&dpr=2" 
        style={{ objectFit: 'cover' }} 
      />
      <div className="absolute inset-0 bg-gradient-to-t from-amber-950/70 via-amber-900/30 to-transparent"></div>
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <div>
          <span className="text-5xl mb-3 block">📚</span>
          <h1 className="font-[Fredoka] text-4xl md:text-6xl text-white drop-shadow-lg">The Magic Bookshelf</h1>
          <p className="mt-3 text-lg md:text-xl text-white/90">Discover wonderful stories to read!</p>
        </div>
      </div>
    </section>
  );
}
