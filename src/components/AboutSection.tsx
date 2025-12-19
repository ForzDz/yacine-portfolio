import { motion } from 'framer-motion';
import { User, Award, Coffee } from 'lucide-react';

export function AboutSection() {
  return (
    <section id="apropos" className="py-24">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
              À propos
            </span>
            <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-6">
              Passionné par le
              <span className="text-gradient-gold"> digital</span>
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Je suis un web developer situé en algérie , spécialisé dans la création de sites web 
              professionnel pour les restaurants, boutiques et entreprises. Ma mission : transformer votre présence 
              en ligne en un véritable outil de croissance.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Chaque projet est une opportunité de créer quelque chose d'unique qui reflète 
              parfaitement l'identité de votre établissement et qui convertit vos visiteurs en clients.
            </p>

            <div className="grid grid-cols-3 gap-6">
              <div className="text-center">
                <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 w-fit mx-auto mb-3">
                  <User size={24} className="text-primary" />
                </div>
                <p className="font-serif text-2xl font-bold text-foreground">20+</p>
                <p className="text-xs text-muted-foreground">Clients satisfaits</p>
              </div>
              <div className="text-center">
                <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 w-fit mx-auto mb-3">
                  <Award size={24} className="text-primary" />
                </div>
                <p className="font-serif text-2xl font-bold text-foreground">30+</p>
                <p className="text-xs text-muted-foreground">Projets livrés</p>
              </div>
              <div className="text-center">
                <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 w-fit mx-auto mb-3">
                  <Coffee size={24} className="text-primary" />
                </div>
                <p className="font-serif text-2xl font-bold text-foreground">5+</p>
                <p className="text-xs text-muted-foreground">Ans d'expérience</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden glass-card p-2">
              <img
                src="photo.jpeg"
                alt="Portrait professionnel"
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 p-6 rounded-2xl glass glow-gold">
              <p className="font-serif text-lg font-bold text-foreground">
                "Le design est la clé
                <br />
                <span className="text-primary">du succès digital"</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
