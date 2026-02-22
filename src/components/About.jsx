import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-bold mb-8">About</h2>
          <div className="text-text space-y-6 text-lg leading-relaxed">
            <p>
              I'm a designer and developer focused on creating digital products that feel as good as they look. My work lives at the intersection of aesthetics and utility.
            </p>
            <p>
              With a background in both engineering and design, I bring a unique perspective to every project, ensuring that the final result is not only functional but also visually compelling.
            </p>
            <div className="pt-4">
              <p className="text-heading font-medium mb-3">Core Stack</p>
              <div className="flex flex-wrap gap-2 text-sm font-medium">
                {['React', 'Next.js', 'TypeScript', 'Tailwind', 'Framer Motion', 'Figma'].map(skill => (
                  <span key={skill} className="px-3 py-1 bg-card border border-border rounded-full text-text">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="relative aspect-square"
        >
          <div className="absolute inset-0 bg-accent/5 rounded-3xl -rotate-6 scale-95" />
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2574&auto=format&fit=crop"
            alt="Profile"
            className="relative w-full h-full object-cover rounded-3xl grayscale hover:grayscale-0 transition-all duration-700 shadow-xl border border-border"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default About;
