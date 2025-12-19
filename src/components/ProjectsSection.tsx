import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const projects = [
  {
    id: 1,
    name: '7 Heavens',
    type: 'Restaurant italien ',
    image: '/7heavens.JPG',
    url: 'https://7-heavens.netlify.app/',
  },
  {
    id: 2,
    name: 'yacine portfolio',
    type: 'portfolio',
    image: '/portfolio.JPG',  
    url: 'https://my-portfolio-yacine.netlify.app/',  
  },
  {
    id: 3,
    name: 'Boutique ecommerce',
    type: 'cosmétique',
    image: '/e-commerce.JPG', 
    url: 'https://patch-face.netlify.app/',
  },
  {
    id: 4,
    name: 'Le Gourmet',
    type: 'Restaurant Gastronomique',
    image: '/mco.JPG',
    url: 'https://mouloudia.netlify.app/',  
  },
];

export function ProjectsSection() {
  return (
    <section id="projets" className="py-12 md:py-24">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-2 mb-4 text-sm font-medium text-primary bg-primary/10 rounded-full border border-primary/20">
            Portfolio
          </span>
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-foreground mb-4">
            Mes <span className="text-gradient-gold">réalisations</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Découvrez quelques-uns des sites web premium que j'ai créés pour mes clients.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.a
              key={project.id}
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl glass-card"
            >
              <div className="relative overflow-hidden aspect-[16/10]">
                <img
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="flex items-end justify-between">
                  <div>
                    <span className="text-xs font-medium text-primary uppercase tracking-wider">
                      {project.type}
                    </span>
                    <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mt-1">
                      {project.name}
                    </h3>
                  </div>
                  <div className="p-3 rounded-full bg-primary text-primary-foreground opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                    <ExternalLink size={20} />
                  </div>
                </div>
              </div>


            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
