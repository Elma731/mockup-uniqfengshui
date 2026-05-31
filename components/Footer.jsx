'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Phone, Mail, MapPin } from 'lucide-react';
import PatternOverlay from './PatternOverlay';

const NAV_LINKS = ['Our Work', 'Services', 'Studio Intake', 'About the Studio', 'Client Testimonials'];

export default function Footer() {
  return (
    <footer className="relative bg-[#0a1a10]">
      <PatternOverlay />

      <div className="relative z-10">

        {/* CTA banner */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="border-t border-b border-white/[0.07]"
        >
          <div className="max-w-7xl mx-auto px-8 lg:px-16 py-20 lg:py-28 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-10">
            <h2 className="font-serif font-medium text-[clamp(2.4rem,5.5vw,5rem)] text-stone-50 leading-[1.05]">
              Ready to transform
              <br />
              <span className="text-[#c8a96e]">your space?</span>
            </h2>
            <a
              href="#consultation"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#f0ebe4] text-[#0d1f15] text-[10px] tracking-[0.22em] uppercase font-semibold hover:bg-[#c8a96e] transition-colors duration-300 group self-start lg:self-center"
            >
              Book Studio Intake
              <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </motion.div>

        {/* Footer body */}
        <div className="max-w-7xl mx-auto px-8 lg:px-16 py-16 lg:py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          <div className="lg:col-span-2">
            <p className="font-serif font-normal text-[14px] tracking-[0.22em] uppercase text-stone-100 mb-5">
              Uniq Feng Shui
            </p>
            <p className="text-[#90a898] text-[13px] leading-[1.75] max-w-[280px] font-light">
              Abuja's foremost spatial transformation studio — where ancient Feng Shui principles meet contemporary African luxury.
            </p>
          </div>

          <div>
            <p className="text-[9px] tracking-[0.35em] uppercase text-[#3a5e48] mb-5">Navigation</p>
            <ul className="space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item}>
                  <a href="#" className="text-[#90a898] text-[13px] hover:text-stone-100 transition-colors duration-200">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[9px] tracking-[0.35em] uppercase text-[#3a5e48] mb-5">Contact</p>
            <ul className="space-y-4">
              <li className="flex items-start gap-2.5 text-[#90a898] text-[13px]">
                <MapPin size={12} strokeWidth={1.5} className="mt-0.5 text-[#567060] shrink-0" />
                <span className="leading-relaxed">CBD, Abuja FCT<br />Nigeria</span>
              </li>
              <li>
                <a href="tel:+2349010000000" className="flex items-center gap-2.5 text-[#90a898] text-[13px] hover:text-stone-100 transition-colors">
                  <Phone size={12} strokeWidth={1.5} className="text-[#567060]" />
                  +234 901 000 0000
                </a>
              </li>
              <li>
                <a href="mailto:hello@uniqfengshui.com" className="flex items-center gap-2.5 text-[#90a898] text-[13px] hover:text-stone-100 transition-colors">
                  <Mail size={12} strokeWidth={1.5} className="text-[#567060]" />
                  hello@uniqfengshui.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="max-w-7xl mx-auto px-8 lg:px-16 py-5 border-t border-white/[0.05] flex items-center justify-between">
          <p className="text-[#3a5e48] text-[10px] tracking-wider">
            © {new Date().getFullYear()} Uniq Feng Shui Studio
          </p>
          <p className="text-[#3a5e48] text-[10px] tracking-wider hidden sm:block">
            Abuja FCT, Nigeria
          </p>
        </div>

      </div>
    </footer>
  );
}
