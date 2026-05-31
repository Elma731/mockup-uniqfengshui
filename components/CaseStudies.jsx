'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import PatternOverlay from './PatternOverlay';

const PROJECTS = [
  {
    id: 'santos',
    name: 'Project Santos',
    location: 'Maitama, Abuja',
    type: 'Full-Home Remodeling',
    year: '2024',
    src: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=85',
    wide: true,
  },
  {
    id: 'pearl',
    name: 'Project Pearl Estate',
    location: 'Jahi, Abuja',
    type: 'Penthouse Fit-Out',
    year: '2024',
    src: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=85',
    wide: false,
  },
  {
    id: 'karsana',
    name: 'Project Karsana',
    location: 'Karsana, Abuja',
    type: 'Executive Workspace',
    year: '2023',
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=85',
    wide: false,
  },
  {
    id: 'gwarinpa',
    name: 'Project Gwarinpa Villas',
    location: 'Gwarinpa, Abuja',
    type: 'Villa Conversion',
    year: '2023',
    src: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=900&q=85',
    wide: true,
  },
];

function ProjectCard({ project, index }) {
  const imgH = project.wide ? 'h-72 md:h-[400px]' : 'h-64 md:h-[300px]';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1], delay: index * 0.07 }}
      className={`group cursor-pointer ${project.wide ? 'md:col-span-2' : ''}`}
    >
      {/* Image — scale on hover, no overlay complexity */}
      <div className={`${imgH} overflow-hidden`}>
        <img
          src={project.src}
          alt={`${project.name} — ${project.location}`}
          className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
          loading="lazy"
          draggable={false}
        />
      </div>

      {/* Caption below image — always visible, clean */}
      <div className="pt-4 flex items-start justify-between">
        <div>
          <p className="font-serif font-normal text-[17px] text-stone-100 leading-snug">
            {project.name}
          </p>
          <p className="text-[10px] tracking-[0.2em] uppercase text-[#567060] mt-1">
            {project.location} · {project.year}
          </p>
        </div>
        <ArrowUpRight
          size={15}
          strokeWidth={1.5}
          className="text-[#3a5e48] opacity-0 group-hover:opacity-100 group-hover:text-[#c8a96e] transition-all duration-300 mt-0.5 shrink-0"
        />
      </div>
    </motion.article>
  );
}

export default function CaseStudies() {
  return (
    <section id="work" className="relative bg-[#0f2318] py-24 lg:py-32">
      <PatternOverlay />
      <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="flex items-end justify-between mb-12 lg:mb-16"
        >
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#567060] mb-4">
              Selected Work
            </p>
            <h2 className="font-serif font-medium text-[clamp(2rem,4.5vw,3.5rem)] text-stone-50 leading-tight">
              Flagship Projects
            </h2>
          </div>
          <a
            href="#"
            className="hidden md:flex items-center gap-1.5 text-[11px] tracking-[0.2em] uppercase text-[#90a898] hover:text-stone-100 transition-colors group"
          >
            All Projects
            <ArrowUpRight size={13} strokeWidth={1.5} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-4 gap-y-10">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
