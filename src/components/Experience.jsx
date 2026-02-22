import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  const experiences = [
    {
      company: 'Design Studio',
      role: 'Senior Product Designer',
      period: '2023 — Present',
      description: 'Leading the design of next-generation creative tools used by millions of artists worldwide.',
    },
    {
      company: 'Tech Giants Inc.',
      role: 'Frontend Engineer',
      period: '2021 — 2023',
      description: 'Developed and maintained complex design systems and high-performance web applications.',
    },
    {
      company: 'Creative Agency',
      role: 'UI/UX Developer',
      period: '2019 — 2021',
      description: 'Crafted bespoke digital experiences for global brands across various industries.',
    },
  ];

  return (
    <section id="experience" className="py-24 px-6 max-w-5xl mx-auto">
      <h2 className="text-4xl font-bold mb-16">Experience</h2>
      <div className="space-y-0 border-l border-border ml-4">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="relative pl-12 pb-16 last:pb-0"
          >
            <div className="absolute left-[-5px] top-2 w-[10px] h-[10px] rounded-full bg-accent border-4 border-bg box-content" />
            <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
              <div>
                <h3 className="text-2xl font-bold text-heading mb-1">{exp.role}</h3>
                <p className="text-accent font-medium mb-4">{exp.company}</p>
                <p className="text-text max-w-xl leading-relaxed">{exp.description}</p>
              </div>
              <span className="text-text/70 font-mono text-sm whitespace-nowrap pt-2">
                {exp.period}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
