import { motion } from 'framer-motion';
import { ArrowDown, MessageCircle } from 'lucide-react';
import { MorphingText } from './ui/morphing-text';

const morphTexts = [
  "professionnels",
  "élégants",
  "modernes",
  "performants",
  "uniques",
];

export function HeroSection() {
  return (
    <section id="accueil" className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* Content */}
      <div className="relative z-10 container mx-auto text-center px-4 pt-24 md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="inline-block px-4 py-2 mb-6 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
            Web developer professionnel
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: 'easeOut' }}
          className="font-serif text-3xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 leading-tight flex flex-col items-center"
        >
          <span>Je crée des sites web</span>
          <MorphingText 
            texts={morphTexts} 
            className="text-primary font-serif py-2 min-h-[60px] md:min-h-[100px] lg:min-h-[120px] text-[0.9em] leading-none" 
          />
          <span>pour restaurants et boutiques</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
        >
          Des sites élégants, rapides et optimisés mobile qui transforment 
          vos visiteurs en clients fidèles.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <a
            href="#projets"
            className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-all duration-300 glow-gold flex items-center gap-2"
          >
            Voir mes projets
            <ArrowDown size={18} />
          </a>
          <a
            href="https://wa.me/213556482798?text=Bonjour,%20je%20souhaite%20discuter%20d'un%20projet%20web"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-full border border-foreground/20 text-foreground font-semibold text-lg hover:bg-foreground/5 transition-all duration-300 flex items-center gap-2"
          >
            <MessageCircle size={18} />
            Me contacter
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2"
        >
          <motion.div
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-1.5 rounded-full bg-primary"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
