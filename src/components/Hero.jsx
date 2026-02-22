import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="min-h-[85vh] flex flex-col justify-center items-center text-center max-w-5xl mx-auto px-6 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <h1 className="text-heading text-5xl sm:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
          Curating digital <br />
          <span className="text-text">experiences.</span>
        </h1>
        <p className="text-text text-lg sm:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-medium">
          I'm Mohamed Ghdaigui, a software engineer and designer. I build products that are fast, accessible, and aesthetically pleasing.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#projects"
            className="bg-heading text-bg px-8 py-3 rounded-full text-lg font-semibold hover:opacity-90 transition-all shadow-xl"
          >
            Explore Work
          </a>
          <a
            href="#contact"
            className="text-heading px-8 py-3 rounded-full text-lg font-medium border border-border hover:bg-heading/5 transition-all"
          >
            Get in touch
          </a>
        </div>
      </motion.div>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="mt-20 w-px h-24 bg-gradient-to-b from-border to-transparent"
      />
    </section>
  );
};

export default Hero;
