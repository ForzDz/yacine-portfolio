import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

const faqs = [
  {
    question: 'Combien ça coûte ?',
    answer: 'Les tarifs varient selon vos besoins. Un site vitrine basique commence à partir de 20000 DA. Contactez-moi pour un devis personnalisé gratuit.',
  },
  {
    question: 'C\'est livré en combien de temps ?',
    answer: 'En général, un site est livré en 1 à 2 semaines selon sa complexité. Je m\'engage à respecter les délais convenus.',
  },
  {
    question: 'Est-ce que ça marche sur mobile ?',
    answer: 'Absolument ! Tous mes sites sont conçus "mobile-first" et s\'adaptent parfaitement à tous les écrans (smartphone, tablette, ordinateur).',
  },
  {
    question: 'Puis-je modifier le site plus tard ?',
    answer: 'Oui, je vous forme à utiliser votre site et reste disponible pour les modifications. Des forfaits de maintenance sont aussi disponibles.',
  },
  {
    question: 'Qu\'est-ce qui est inclus ?',
    answer: 'Chaque projet inclut : design personnalisé, développement, hébergement 1ère année, certificat SSL, et formation à l\'utilisation.',
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
            FAQ
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Questions <span className="text-gradient-gold">fréquentes</span>
          </h2>
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="rounded-xl glass-card overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-semibold text-foreground">{faq.question}</span>
                <ChevronDown
                  size={20}
                  className={`text-primary transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? 'auto' : 0,
                  opacity: openIndex === index ? 1 : 0,
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <p className="px-5 pb-5 text-muted-foreground">
                  {faq.answer}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
