'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const SERVICES = [
  {
    n: '01',
    title: 'Feng Shui Spatial Audit',
    description:
      "A rigorous assessment of your property's energy flow (Chi), orientation, and spatial proportions. We prescribe precision design interventions rooted in ancient Bagua principles adapted for modern Abuja architecture.",
    tag: 'Foundation Service',
  },
  {
    n: '02',
    title: 'Full-Scope Interior Architecture',
    description:
      'From bare carcass to bespoke completion — material specification, custom millwork, bespoke furniture procurement, lighting choreography, and art curation. Every layer is intentional.',
    tag: 'Flagship Offering',
  },
  {
    n: '03',
    title: 'Project Management & Procurement',
    description:
      'A dedicated Uniq principal manages your entire build. We coordinate contractors, handle logistics, enforce quality benchmarks, and provide weekly reporting so you never have to.',
    tag: 'White-Glove',
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#0f2318] py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-8 lg:px-16">

        {/* Section label */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-[10px] tracking-[0.35em] uppercase text-[#567060] mb-16 lg:mb-20"
        >
          What We Do
        </motion.p>

        {/* Service rows — editorial list, no card chrome */}
        <div>
          {SERVICES.map(({ n, title, description, tag }, i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: i * 0.08 }}
              className="group grid grid-cols-1 lg:grid-cols-[80px_1fr_1fr_40px] gap-6 lg:gap-12 items-start py-10 border-t border-white/[0.07] hover:border-[#2f5240] transition-colors duration-500"
            >
              {/* Number */}
              <span className="font-serif font-normal text-[13px] text-[#3a5e48] pt-0.5">
                {n}
              </span>

              {/* Title */}
              <h3 className="font-serif font-medium text-[22px] lg:text-[25px] text-stone-100 leading-snug">
                {title}
              </h3>

              {/* Description */}
              <p className="text-[#90a898] text-[14px] leading-[1.75] font-light">
                {description}
              </p>

              {/* Arrow — appears on hover */}
              <div className="flex items-start justify-end pt-1">
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  className="text-[#3a5e48] opacity-0 group-hover:opacity-100 group-hover:text-[#c8a96e] transition-all duration-300"
                />
              </div>
            </motion.div>
          ))}
          {/* Closing border */}
          <div className="border-t border-white/[0.07]" />
        </div>
      </div>
    </section>
  );
}
