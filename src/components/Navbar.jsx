import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Plus, Sun, Moon } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Sync state with actual theme
    const isDarkTheme = document.documentElement.classList.contains('dark');
    setIsDark(isDarkTheme);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => {
    const newDark = !isDark;
    setIsDark(newDark);
    if (newDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const links = [
    { name: 'About', href: '#about' },
    { name: 'Projects', href: '#projects' },
    { name: 'Connect', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 py-6 px-6`}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-heading font-semibold text-lg tracking-tight"
        >
          <a href="#">Mohamed G.</a>
        </motion.div>

        {/* Desktop Menu - Floating Pill style */}
        <div className={`hidden md:flex items-center space-x-1 px-1 py-1 rounded-full border border-border/40 backdrop-blur-xl bg-card/40 transition-shadow ${scrolled ? 'shadow-lg' : ''}`}>
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-text hover:text-heading px-4 py-2 text-sm font-medium rounded-full hover:bg-heading/5 transition-all"
            >
              {link.name}
            </a>
          ))}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full text-text hover:text-heading transition-colors"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href="https://cosmos.so"
            className="bg-heading text-bg px-4 py-2 rounded-full text-sm font-medium hover:opacity-90 transition-all ml-2"
          >
            Get Started
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 bg-card/60 rounded-full border border-border text-heading"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <div className="text-heading cursor-pointer p-2 bg-card/60 rounded-full border border-border" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="fixed inset-0 z-40 flex items-center justify-center p-6 md:hidden"
          >
            <div className="absolute inset-0 bg-bg/95 backdrop-blur-md" onClick={() => setIsOpen(false)} />
            <div className="relative w-full max-w-sm bg-card border border-border rounded-2xl p-8 flex flex-col items-center space-y-6">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-heading text-2xl font-medium hover:text-accent transition-colors"
                >
                  {link.name}
                </a>
              ))}
               <a
                href="#contact"
                className="bg-heading text-bg px-8 py-3 rounded-full text-lg font-medium w-full text-center hover:opacity-90 transition-opacity"
              >
                Let's talk
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
