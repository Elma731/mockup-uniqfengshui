'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Work',         href: '#work'         },
  { label: 'Services',     href: '#services'     },
  { label: 'Consultation', href: '#consultation' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.1 }}
      className="fixed top-0 inset-x-0 z-50"
    >
      <div
        className={`transition-all duration-500 ${
          scrolled ? 'bg-[#0d1f15]/85 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-8 lg:px-16 flex items-center justify-between h-16 lg:h-20">

          {/* Wordmark — clean, no decorative chrome */}
          <a
            href="#"
            className="font-serif font-normal text-[15px] tracking-[0.22em] uppercase text-stone-100 hover:text-[#c8a96e] transition-colors duration-300"
          >
            Uniq Feng Shui
          </a>

          {/* Desktop links */}
          <nav className="hidden md:flex items-center gap-10">
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-[11px] tracking-[0.2em] uppercase text-[#90a898] hover:text-stone-100 transition-colors duration-300"
              >
                {label}
              </a>
            ))}
          </nav>

          {/* CTA — no border box, just a clean underline link */}
          <a
            href="#consultation"
            className="hidden md:block text-[11px] tracking-[0.2em] uppercase text-stone-100 underline underline-offset-4 decoration-[#c8a96e]/40 hover:decoration-[#c8a96e] transition-all duration-300"
          >
            Book Intake
          </a>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="md:hidden text-stone-300 hover:text-stone-100 transition-colors"
          >
            {menuOpen ? <X size={18} strokeWidth={1.5} /> : <Menu size={18} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-[#0d1f15] border-b border-white/[0.07] px-8 pb-8 pt-2 space-y-5"
          >
            {NAV_LINKS.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="block text-[11px] tracking-[0.2em] uppercase text-[#90a898] hover:text-stone-100 transition-colors pt-4 border-t border-white/[0.07]"
              >
                {label}
              </a>
            ))}
            <a
              href="#consultation"
              onClick={() => setMenuOpen(false)}
              className="block pt-4 border-t border-white/[0.07] text-[11px] tracking-[0.2em] uppercase text-stone-100"
            >
              Book Studio Intake
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
