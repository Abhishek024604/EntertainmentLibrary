import { Star, Sparkles, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;
  
  return (
    <header className="sticky top-0 z-50 w-full bg-white/70 backdrop-blur-xl border-b border-border/50">
      <div className="container max-w-7xl mx-auto flex items-center justify-between h-16 px-4 md:px-6">
        <Link className="flex items-center gap-2 group" to="/">
          <Star className="w-7 h-7 text-primary fill-primary animate-wiggle" />
          <span className="font-[Fredoka] text-2xl font-bold text-foreground tracking-tight">
            <span>KiddoPlay</span>
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-1">
          <Link aria-current={isActive('/') ? 'page' : undefined} className={`px-4 py-2 rounded-2xl text-sm font-semibold transition-all duration-200 squish ${isActive('/') ? 'bg-primary text-primary-foreground shadow-md' : 'text-foreground hover:bg-accent/60'}`} to="/">
            <span>Home</span>
          </Link>
          <Link aria-current={isActive('/videos') ? 'page' : undefined} className={`px-4 py-2 rounded-2xl text-sm font-semibold transition-all duration-200 squish ${isActive('/videos') ? 'bg-primary text-primary-foreground shadow-md' : 'text-foreground hover:bg-accent/60'}`} to="/videos">
            <span>Videos</span>
          </Link>
          <Link aria-current={isActive('/storybooks') ? 'page' : undefined} className={`px-4 py-2 rounded-2xl text-sm font-semibold transition-all duration-200 squish ${isActive('/storybooks') ? 'bg-primary text-primary-foreground shadow-md' : 'text-foreground hover:bg-accent/60'}`} to="/storybooks">
            <span>Storybooks</span>
          </Link>
          <Link aria-current={isActive('/creators') ? 'page' : undefined} className={`px-4 py-2 rounded-2xl text-sm font-semibold transition-all duration-200 squish ${isActive('/creators') ? 'bg-primary text-primary-foreground shadow-md' : 'text-foreground hover:bg-accent/60'}`} to="/creators">
            <span>Creators</span>
          </Link>
        </nav>
        
        <div className="flex items-center gap-2">
          <Link to="/become-a-creator">
            <button className="shrink-0 justify-center text-sm whitespace-nowrap outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 hover:bg-primary/90 h-9 py-2 hidden sm:flex items-center gap-2 rounded-2xl bg-gradient-to-r from-primary to-secondary text-white font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-200 squish border-0 px-5">
              <Sparkles className="w-4 h-4" />
              <span>Become a Creator</span>
            </button>
          </Link>
          
          <div className="md:hidden">
            <button className="inline-flex shrink-0 items-center justify-center gap-2 text-sm font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 hover:bg-accent hover:text-accent-foreground size-9 rounded-2xl">
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
