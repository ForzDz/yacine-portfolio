import { MessageCircle, Instagram, Linkedin, Facebook } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-background border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <span className="font-serif text-xl font-bold text-foreground">
              <span className="text-gradient-gold">Yacine</span>Web
            </span>
            <p className="text-sm text-muted-foreground mt-1">
              Sites web premium pour restaurants et des entreprises 
            </p>
          </div>

          <a
            href="https://wa.me/213556482798"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <MessageCircle size={16} />
            +213 556 482 798
          </a>
        </div>

        <div className="mt-8 pt-8 border-t border-border/50 text-center flex flex-col items-center gap-4">
          <div className="flex gap-4">
            <a href="https://www.instagram.com/yaacine_off/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors">
              <Instagram size={20} />
            </a>
            <a href="https://www.linkedin.com/in/yacine-med/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="https://www.tiktok.com/@yacine.dev?lang=fr" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
            </a>
            <a href="https://www.facebook.com/yacine.ar.1" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary/80 transition-colors">
              <Facebook size={20} />
            </a>
          </div>
          <p className="text-xs text-muted-foreground">
            © {currentYear} YacineWeb. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
