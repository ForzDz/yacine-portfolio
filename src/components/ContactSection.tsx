import { motion } from 'framer-motion';
import { MessageCircle, Mail, MapPin, Instagram, Linkedin, Facebook } from 'lucide-react';

export function ContactSection() {
  const whatsappNumber = '213556482798'; // WhatsApp number
  const whatsappMessage = encodeURIComponent('Bonjour, je souhaite discuter d\'un projet web pour mon établissement.');

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
            Contact
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Parlons de votre <span className="text-gradient-gold">projet</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Prêt à donner vie à votre projet ? Contactez-moi et recevez une réponse sous 24h.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 md:p-12 rounded-3xl glass-card text-center"
          >
            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
              <MessageCircle size={40} className="text-green-500" />
            </div>

            <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-4">
              Discutons sur WhatsApp
            </h3>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Le moyen le plus rapide de me contacter. Réponse garantie sous 24 heures.
            </p>

            <a
              href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-5 rounded-full bg-green-500 text-white font-semibold text-lg hover:bg-green-600 transition-all duration-300 shadow-lg hover:shadow-green-500/25"
            >
              <MessageCircle size={24} />
              Démarrer la discussion
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid md:grid-cols-3 gap-6 mt-8"
          >
            <div className="flex items-center gap-4 p-4 rounded-xl glass-card">
              <div className="p-3 rounded-lg bg-primary/10">
                <Mail size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <p className="text-sm font-medium text-foreground">yacinemed2020@gmail.com</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl glass-card">
              <div className="p-3 rounded-lg bg-primary/10">
                <MapPin size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Localisation</p>
                <p className="text-sm font-medium text-foreground">Oran Algeria</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-xl glass-card">
              <div className="p-3 rounded-lg bg-primary/10">
                <Instagram size={20} className="text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Réseaux</p>
                <div className="flex gap-2 mt-1">
                  <a href="https://www.instagram.com/yaacine_off/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <Instagram size={16} />
                  </a>
                  <a href="https://www.linkedin.com/in/yacine-med/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <Linkedin size={16} />
                  </a>
                  <a href="https://www.tiktok.com/@yacine.dev?lang=fr" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
                  </a>
                  <a href="https://www.facebook.com/yacine.ar.1" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                    <Facebook size={16} />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
