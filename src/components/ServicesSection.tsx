import { motion } from 'framer-motion';
import { Globe, QrCode, MessageCircle, Smartphone } from 'lucide-react';

const services = [
  {
    icon: Globe,
    title: 'Site Vitrine Premium',
    description: 'Un site élégant qui présente votre activité et attire des clients qualifiés.',
    features: ['Design sur-mesure', 'Optimisé SEO', 'Responsive'],
  },
  {
    icon: QrCode,
    title: 'Menu Digital + QR Code',
    description: 'Vos clients scannent et découvrent votre carte instantanément.',
    features: ['Mise à jour facile', 'Sans app à télécharger', 'QR personnalisé'],
  },
  {
    icon: MessageCircle,
    title: 'Réservation WhatsApp',
    description: 'Permettez à vos clients de réserver en un clic via WhatsApp.',
    features: ['Zéro commission', 'Contact direct', 'Simple et efficace'],
  },
  {
    icon: Smartphone,
    title: 'Optimisation Mobile',
    description: 'Un site parfait sur tous les écrans, surtout sur mobile.',
    features: ['Mobile-first', 'Chargement rapide', 'Navigation fluide'],
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-12 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
            Services
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Ce que je <span className="text-gradient-gold">propose</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Des solutions digitales adaptées aux besoins des restaurateurs et commerçants.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group p-6 rounded-2xl glass-card hover:border-primary/30 transition-all duration-500"
            >
              <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 w-fit mb-5 group-hover:bg-primary/20 transition-colors duration-300">
                <service.icon size={28} className="text-primary" />
              </div>

              <h3 className="font-serif text-xl font-bold text-foreground mb-3">
                {service.title}
              </h3>

              <p className="text-muted-foreground text-sm mb-5">
                {service.description}
              </p>

              <ul className="space-y-2">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
