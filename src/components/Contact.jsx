import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Twitter, ArrowUpRight, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-32 px-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h2 className="text-6xl sm:text-8xl font-bold mb-8 leading-tight tracking-tight">
            Let's build <br />
            <span className="text-text">together.</span>
          </h2>
          
          <p className="text-text text-xl mb-12 max-w-lg leading-relaxed">
            I'm currently looking for new opportunities and collaborations. Feel free to reach out for a project or just to say hi.
          </p>

          <div className="flex gap-4">
            {[
              { icon: <Github size={20} />, href: 'https://github.com/AKMHZJ' },
              { icon: <Linkedin size={20} />, href: 'https://www.linkedin.com/in/mohamed-ghdaigui-5b959329a/' },
              { icon: <Twitter size={20} />, href: '#' },
            ].map((social, i) => (
              <a
                key={i}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-text hover:text-heading p-4 rounded-2xl border border-border hover:bg-heading/5 transition-all"
              >
                {social.icon}
              </a>
            ))}
          </div>
          
          <div className="mt-12">
            <p className="text-text/70 text-sm font-medium uppercase tracking-widest mb-2">Email Me</p>
            <a href="mailto:akmhzj@gmail.com" className="text-heading text-2xl font-bold hover:text-accent transition-colors">
              akmhzj@gmail.com
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-card border border-border rounded-[2.5rem] p-8 sm:p-12 shadow-2xl"
        >
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-text ml-1">Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full bg-bg border border-border rounded-2xl px-6 py-4 text-heading focus:outline-none focus:border-accent/50 transition-colors placeholder:text-text/60"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-text ml-1">Email</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full bg-bg border border-border rounded-2xl px-6 py-4 text-heading focus:outline-none focus:border-accent/50 transition-colors placeholder:text-text/60"
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-text ml-1">Message</label>
              <textarea 
                rows="5" 
                placeholder="Tell me about your project..."
                className="w-full bg-bg border border-border rounded-2xl px-6 py-4 text-heading focus:outline-none focus:border-accent/50 transition-colors resize-none placeholder:text-text/60"
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full group bg-heading text-bg py-5 rounded-2xl text-lg font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2"
            >
              Send Message
              <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
