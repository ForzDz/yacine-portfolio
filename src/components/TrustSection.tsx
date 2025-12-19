import { motion } from 'framer-motion';
import { Smartphone, QrCode, Calendar, Zap } from 'lucide-react';

const trustItems = [
  { icon: Smartphone, text: 'Mobile-first' },
  { icon: QrCode, text: 'QR Menu' },
  { icon: Calendar, text: 'Réservation WhatsApp' },
  { icon: Zap, text: 'Sites ultra-rapides' },
];

export function TrustSection() {
  return (
    <section className="py-16 border-y border-border/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {trustItems.map((item, index) => (
            <motion.div
              key={item.text}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center gap-3 text-center"
            >
              <div className="p-3 rounded-xl bg-primary/10 border border-primary/20">
                <item.icon size={24} className="text-primary" />
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                {item.text}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
