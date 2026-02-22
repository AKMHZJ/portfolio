import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Plus } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Aura UI',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop',
      category: 'Interface',
      size: 'large',
    },
    {
      title: 'Lumina',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2670&auto=format&fit=crop',
      category: 'Design',
      size: 'medium',
    },
    {
      title: 'Echo Flow',
      image: 'https://images.unsplash.com/photo-1614850523296-d8c1af93d400?q=80&w=2670&auto=format&fit=crop',
      category: 'Interaction',
      size: 'small',
    },
    {
      title: 'Prism',
      image: 'https://images.unsplash.com/photo-1604076913837-52ab5629fba9?q=80&w=2574&auto=format&fit=crop',
      category: 'Mobile',
      size: 'medium',
    },
    {
      title: 'Cosmos App',
      image: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop',
      category: 'Platform',
      size: 'large',
    },
    {
      title: 'Nebula',
      image: 'https://images.unsplash.com/photo-1620121692029-d088224efc74?q=80&w=2532&auto=format&fit=crop',
      category: 'Identity',
      size: 'small',
    },
  ];

  return (
    <section id="projects" className="py-24 px-6 max-w-[1400px] mx-auto">
      <div className="flex justify-between items-end mb-12">
        <div>
          <h2 className="text-4xl font-bold mb-4">Latest Work</h2>
          <p className="text-text max-w-md">A curated selection of my recent projects and experiments.</p>
        </div>
        <button className="flex items-center gap-2 text-heading bg-card px-4 py-2 rounded-full border border-border hover:bg-heading/5 transition-all text-sm font-medium">
          <Plus size={16} /> Filter
        </button>
      </div>

      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card cursor-pointer break-inside-avoid"
          >
            <div className="relative aspect-[4/5] sm:aspect-auto">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-in-out"
              />
              {/* Overlay: Always dark for image readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-violet-400 text-xs font-bold uppercase tracking-widest mb-1 block">
                    {project.category}
                  </span>
                  <h3 className="text-white text-2xl font-bold">
                    {project.title}
                  </h3>
                </div>
                <div className="bg-white text-black p-2 rounded-full shadow-lg">
                  <ExternalLink size={18} />
                </div>
              </div>
            </div>
            
            {/* Standard label for non-hover state */}
             <div className="p-4 flex justify-between items-center group-hover:opacity-0 transition-opacity">
                <span className="text-heading font-semibold tracking-tight">{project.title}</span>
                <span className="text-text text-xs font-bold uppercase tracking-wider">{project.category}</span>
             </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
