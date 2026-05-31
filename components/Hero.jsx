'use client';

import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import PatternOverlay from './PatternOverlay';

export default function Hero() {
  return (
    <section className="relative min-h-screen lg:h-screen bg-[#0d1f15] flex flex-col lg:flex-row overflow-hidden">
      <PatternOverlay />

      {/* LEFT — text column (z-10 keeps it above the pattern) */}
      <div className="relative z-10 w-full lg:w-[44%] flex flex-col px-8 lg:pl-16 xl:pl-24 lg:pr-10 pt-36 lg:pt-44 pb-12 lg:pb-14">

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="text-[10px] tracking-[0.35em] uppercase text-[#567060] mb-10"
        >
          Interior Design · Abuja, Nigeria
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          className="font-serif font-medium text-[clamp(3.2rem,5.5vw,6rem)] leading-[1.05] text-stone-50 mb-8"
        >
          Spatial Harmony
          <br />
          <span className="text-[#c8a96e]">&</span> Modern Luxury
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="text-[#90a898] text-[14px] leading-[1.85] max-w-[340px] mb-12 font-light"
        >
          We transform Abuja's most distinguished residences into
          Feng Shui-aligned sanctuaries. Bespoke. Intentional. Enduring.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center gap-8"
        >
          <a
            href="#consultation"
            className="text-[11px] tracking-[0.2em] uppercase text-[#0d1f15] bg-[#f0ebe4] px-7 py-3.5 font-semibold hover:bg-[#c8a96e] transition-colors duration-300"
          >
            Begin Your Project
          </a>
          <a
            href="#work"
            className="text-[11px] tracking-[0.2em] uppercase text-[#90a898] hover:text-stone-200 transition-colors duration-300"
          >
            View Work
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.6 }}
          className="mt-auto flex items-center gap-2 text-[#3a5e48]"
        >
          <motion.div animate={{ y: [0, 5, 0] }} transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}>
            <ArrowDown size={12} strokeWidth={1.5} />
          </motion.div>
          <span className="text-[9px] tracking-[0.3em] uppercase">Scroll</span>
        </motion.div>
      </div>

      {/* RIGHT — full-height image; z-10 ensures it renders above the pattern */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="relative z-10 hidden lg:block lg:flex-1"
      >
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=90"
          alt="Luxury interior by Uniq Feng Shui — Project Pearl, Jahi Abuja"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          draggable={false}
        />
        <p className="absolute bottom-6 left-6 text-[9px] tracking-[0.3em] uppercase text-white/40">
          Project Pearl · Jahi, Abuja
        </p>
      </motion.div>

      {/* Mobile image strip */}
      <div className="relative z-10 lg:hidden h-64 w-full">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=85"
          alt="Luxury interior by Uniq Feng Shui"
          className="w-full h-full object-cover"
          loading="eager"
          draggable={false}
        />
      </div>
    </section>
  );
}
