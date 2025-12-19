import { motion } from 'framer-motion';
import { MessageSquare, Palette, Rocket, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    number: '01',
    title: 'Discussion rapide',
    description: 'On échange sur vos besoins, votre vision et vos objectifs.',
  },
  {
    icon: Palette,
    number: '02',
    title: 'Design & contenu',
    description: 'Je crée un design unique qui reflète votre identité.',
  },
  {
    icon: Rocket,
    number: '03',
    title: 'Mise en ligne',
    description: 'Votre site est développé, testé et mis en ligne.',
  },
  {
    icon: CheckCircle,
    number: '04',
    title: 'Livraison + QR Code',
    description: 'Vous recevez votre site et votre QR Code personnalisé.',
  },
];

export function ProcessSection() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
            Processus
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Comment ça <span className="text-gradient-gold">marche</span> ?
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Un processus simple et transparent en 4 étapes.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-px bg-border -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className="relative text-center"
              >
                <div className="relative z-10 mx-auto mb-6">
                  <div className="w-20 h-20 rounded-full bg-card border border-border flex items-center justify-center mx-auto">
                    <step.icon size={32} className="text-primary" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary text-primary-foreground text-sm font-bold flex items-center justify-center">
                    {step.number}
                  </span>
                </div>

                <h3 className="font-serif text-xl font-bold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-muted-foreground text-sm">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
