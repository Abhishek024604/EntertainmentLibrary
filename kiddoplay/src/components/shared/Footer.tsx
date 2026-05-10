import { Cloud, Star, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="relative bg-muted/50 border-t border-border/50 overflow-hidden mt-auto">
      <div className="absolute top-4 left-[10%] opacity-20 animate-float">
        <Cloud className="w-12 h-12 text-secondary" />
      </div>
      <div className="absolute top-6 right-[15%] opacity-20 animate-float" style={{ animationDelay: '1s' }}>
        <Cloud className="w-8 h-8 text-secondary" />
      </div>
      <div className="absolute bottom-8 left-[25%] opacity-20 animate-sparkle">
        <Star className="w-5 h-5 text-primary fill-primary" />
      </div>
      <div className="absolute bottom-12 right-[30%] opacity-20 animate-sparkle" style={{ animationDelay: '0.7s' }}>
        <Star className="w-4 h-4 text-accent fill-accent" />
      </div>
      
      <div className="container max-w-7xl mx-auto px-4 md:px-6 py-12 relative z-10">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <Star className="w-6 h-6 text-primary fill-primary" />
              <span className="font-[Fredoka] text-xl font-bold text-foreground">
                <span>KiddoPlay</span>
              </span>
            </div>
            <p className="text-muted-foreground text-sm">Where imagination comes alive!</p>
          </div>
          
          <nav className="flex items-center gap-6">
            <Link className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium" to="/privacy">
              <span>Privacy</span>
            </Link>
            <Link className="text-sm text-muted-foreground hover:text-primary transition-colors font-medium" to="/terms">
              <span>Terms</span>
            </Link>
          </nav>
        </div>
        
        <div className="mt-8 pt-6 border-t border-border/50 flex items-center justify-center gap-1 text-sm text-muted-foreground">
          <span>© 2026 KiddoPlay. Made with</span>
          <Heart className="w-3.5 h-3.5 text-destructive fill-destructive inline-block mx-0.5" />
          <span>for kids</span>
        </div>
      </div>
    </footer>
  );
}
