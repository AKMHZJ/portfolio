import React from 'react';
import { Github, Linkedin, Twitter, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 px-6 border-t border-border mt-32">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-2">
          <span className="text-heading font-bold text-xl tracking-tight">Mohamed Ghdaigui.</span>
          <p className="text-text/70 text-sm">Crafting digital beauty since 2019.</p>
        </div>

        <div className="flex gap-8 text-sm font-semibold text-text">
          <a href="#projects" className="hover:text-heading transition-colors">Projects</a>
          <a href="#about" className="hover:text-heading transition-colors">About</a>
          <a href="#contact" className="hover:text-heading transition-colors">Connect</a>
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={scrollToTop}
            className="p-3 rounded-full border border-border hover:bg-heading/5 transition-all text-text hover:text-heading"
          >
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-border/30 text-center md:text-left text-xs text-text/60">
        &copy; {new Date().getFullYear()} All rights reserved. Built with React & Tailwind.
      </div>
    </footer>
  );
};

export default Footer;
