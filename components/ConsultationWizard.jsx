'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import PatternOverlay from './PatternOverlay';
import {
  Home, Building2, Briefcase, Landmark,
  Layers, HardHat, Wrench, Sparkles,
  ArrowLeft, ArrowRight, Check,
} from 'lucide-react';

const SPACE_TYPES = [
  { id: 'full-home',  Icon: Home,      title: 'Full-Home Remodeling',    desc: 'Complete residence transformation — any stage.', tag: 'Most Requested' },
  { id: 'penthouse',  Icon: Building2, title: 'Penthouse Fit-Out',        desc: "Elevated living in Abuja's premier towers.",      tag: null            },
  { id: 'workspace',  Icon: Briefcase, title: 'Executive Workspace',      desc: 'Boardrooms and suites that project authority.',   tag: null            },
  { id: 'villa',      Icon: Landmark,  title: 'Villa Conversion',         desc: 'Gwarinpa, Karsana, and Life Camp properties.',   tag: 'High-Value'    },
];

const PROJECT_STAGES = [
  { id: 'shell',      Icon: Layers,  stage: 'Stage 01', title: 'Architectural Shell',    desc: 'Bare structure — we specify from zero.'               },
  { id: 'carcass',    Icon: HardHat, stage: 'Stage 02', title: 'Carcass Level',          desc: 'MEP roughing done. Ready for full fit-out.'           },
  { id: 'renovation', Icon: Wrench,  stage: 'Stage 03', title: 'Mid-Level Renovation',   desc: 'Existing space requiring a complete overhaul.'        },
  { id: 'styling',    Icon: Sparkles,stage: 'Stage 04', title: 'Finishing & Styling',    desc: 'Shell needing furniture, art, and final touches.'     },
];

const BUDGETS = [
  { value: '30-80m',   label: '₦30M – ₦80M'              },
  { value: '80-200m',  label: '₦80M – ₦200M'             },
  { value: '200-500m', label: '₦200M – ₦500M'            },
  { value: '500m+',    label: '₦500M+'                   },
  { value: 'diaspora', label: 'International (USD / GBP)' },
];

const slide = {
  enter:  (d) => ({ opacity: 0, x: d * 20  }),
  center:        ({ opacity: 1, x: 0       }),
  exit:   (d) => ({ opacity: 0, x: d * -20 }),
};

// Minimal choice card — border-only selected state, no filled bg drama
function ChoiceCard({ id, Icon, title, desc, tag, stage, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(id)}
      className={`relative text-left w-full p-5 border transition-all duration-200 group ${
        selected
          ? 'border-[#c8a96e]/60 bg-[#c8a96e]/[0.04]'
          : 'border-[#243e2e] hover:border-[#2f5240]'
      }`}
    >
      {tag && (
        <span className="absolute top-4 right-4 text-[8px] tracking-[0.3em] uppercase text-[#c8a96e]/60">
          {tag}
        </span>
      )}
      {stage && (
        <p className="text-[9px] tracking-[0.3em] uppercase text-[#3a5e48] mb-2">{stage}</p>
      )}
      <Icon size={16} strokeWidth={1.25} className={`mb-3 ${selected ? 'text-[#c8a96e]/70' : 'text-[#3a5e48]'}`} />
      <p className="font-serif font-normal text-[17px] text-stone-100 leading-snug mb-1.5">{title}</p>
      <p className="text-[#90a898] text-[12px] leading-[1.6]">{desc}</p>
      {selected && (
        <span className="absolute top-4 right-4 w-4 h-4 rounded-full bg-[#c8a96e]/20 flex items-center justify-center">
          <Check size={9} strokeWidth={2.5} className="text-[#c8a96e]" />
        </span>
      )}
    </button>
  );
}

// Minimal step bar — just dots
function StepBar({ step }) {
  return (
    <div className="flex items-center gap-3 mb-12">
      {[1, 2, 3].map((n) => (
        <div
          key={n}
          className={`h-px flex-1 transition-all duration-500 ${
            n <= step ? 'bg-[#c8a96e]' : 'bg-white/[0.1]'
          }`}
        />
      ))}
    </div>
  );
}

export default function ConsultationWizard() {
  const [step,         setStep]         = useState(1);
  const [direction,    setDirection]    = useState(1);
  const [spaceType,    setSpaceType]    = useState(null);
  const [projectStage, setProjectStage] = useState(null);
  const [submitted,    setSubmitted]    = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', budget: '', brief: '' });

  const goTo = (n) => { setDirection(n > step ? 1 : -1); setStep(n); };

  const inputCls =
    'w-full bg-transparent border border-[#2f5240] text-stone-100 px-4 py-3 text-[13px] placeholder:text-[#3a5e48] focus:outline-none focus:border-[#c8a96e]/50 transition-colors duration-200';

  return (
    <section id="consultation" className="relative bg-[#0d1f15] py-24 lg:py-32">
      <PatternOverlay />
      <div className="relative z-10 max-w-4xl mx-auto px-8 lg:px-16">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="mb-16"
        >
          <p className="text-[10px] tracking-[0.35em] uppercase text-[#567060] mb-4">
            Begin Your Journey
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
            <h2 className="font-serif font-medium text-[clamp(2rem,4.5vw,3.5rem)] text-stone-50 leading-tight">
              Studio Intake
            </h2>
            <p className="text-[#90a898] text-[13px] font-light max-w-xs leading-relaxed lg:text-right">
              Our principal designer personally reviews every brief and responds within 24 hours.
            </p>
          </div>
        </motion.div>

        {/* Step progress — thin horizontal bars */}
        <StepBar step={step} />

        {/* Step content */}
        <div className="relative overflow-hidden min-h-[400px]">
          <AnimatePresence mode="wait" custom={direction}>

            {step === 1 && (
              <motion.div key="s1" custom={direction} variants={slide} initial="enter" animate="center" exit="exit"
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#90a898] mb-6">
                  Step 1 — Select your space type
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SPACE_TYPES.map((item) => (
                    <ChoiceCard key={item.id} {...item}
                      selected={spaceType === item.id}
                      onSelect={(id) => { setSpaceType(id); goTo(2); }} />
                  ))}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="s2" custom={direction} variants={slide} initial="enter" animate="center" exit="exit"
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#90a898] mb-6">
                  Step 2 — Project stage
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {PROJECT_STAGES.map((item) => (
                    <ChoiceCard key={item.id} {...item}
                      selected={projectStage === item.id}
                      onSelect={(id) => { setProjectStage(id); goTo(3); }} />
                  ))}
                </div>
                <button onClick={() => goTo(1)} className="flex items-center gap-2 text-[#567060] text-[11px] tracking-wider hover:text-[#90a898] transition-colors group">
                  <ArrowLeft size={12} className="group-hover:-translate-x-0.5 transition-transform" /> Back
                </button>
              </motion.div>
            )}

            {step === 3 && !submitted && (
              <motion.div key="s3" custom={direction} variants={slide} initial="enter" animate="center" exit="exit"
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                <p className="text-[11px] tracking-[0.2em] uppercase text-[#90a898] mb-6">
                  Step 3 — Your details
                </p>
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }} className="max-w-lg space-y-4">

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[9px] tracking-[0.3em] uppercase text-[#3a5e48] block mb-2">Full Name *</label>
                      <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Amara Okafor" className={inputCls} />
                    </div>
                    <div>
                      <label className="text-[9px] tracking-[0.3em] uppercase text-[#3a5e48] block mb-2">Phone *</label>
                      <input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+234 801 000 0000" className={inputCls} />
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] tracking-[0.3em] uppercase text-[#3a5e48] block mb-2">Email *</label>
                    <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com" className={inputCls} />
                  </div>

                  <div>
                    <label className="text-[9px] tracking-[0.3em] uppercase text-[#3a5e48] block mb-2">Budget Range</label>
                    <div className="relative">
                      <select value={form.budget} onChange={(e) => setForm({ ...form, budget: e.target.value })}
                        className={`${inputCls} appearance-none cursor-pointer`}>
                        <option value="" disabled>Select a range</option>
                        {BUDGETS.map(({ value, label }) => (
                          <option key={value} value={value} className="bg-[#0d1f15]">{label}</option>
                        ))}
                      </select>
                      <div className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2">
                        <svg width="10" height="6" viewBox="0 0 10 6" fill="none">
                          <path d="M1 1L5 5L9 1" stroke="#3a5e48" strokeWidth="1.5" strokeLinecap="round"/>
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="text-[9px] tracking-[0.3em] uppercase text-[#3a5e48] block mb-2">Project Brief</label>
                    <textarea rows={4} value={form.brief} onChange={(e) => setForm({ ...form, brief: e.target.value })}
                      placeholder="Describe your space, aesthetic direction, timeline, and any key requirements…"
                      className={`${inputCls} resize-none leading-relaxed`} />
                  </div>

                  <div className="flex items-center gap-6 pt-2">
                    <button type="button" onClick={() => goTo(2)}
                      className="flex items-center gap-2 text-[#567060] text-[11px] tracking-wider hover:text-[#90a898] transition-colors group">
                      <ArrowLeft size={12} className="group-hover:-translate-x-0.5 transition-transform" /> Back
                    </button>
                    <button type="submit"
                      className="flex items-center gap-2 px-8 py-3.5 bg-[#f0ebe4] text-[#0d1f15] text-[10px] tracking-[0.2em] uppercase font-semibold hover:bg-[#c8a96e] transition-colors duration-300 group">
                      Submit Intake
                      <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {submitted && (
              <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
                className="py-16">
                <div className="w-12 h-12 rounded-full border border-[#c8a96e]/40 flex items-center justify-center mb-6">
                  <Check size={18} strokeWidth={1.5} className="text-[#c8a96e]" />
                </div>
                <h3 className="font-serif font-medium text-[28px] text-stone-100 mb-3">
                  Your intake has been received.
                </h3>
                <p className="text-[#90a898] text-[14px] max-w-sm leading-relaxed font-light">
                  Our principal designer will review your brief personally and reach out within 24 hours.
                </p>
                <p className="text-[#3a5e48] text-[10px] tracking-[0.3em] uppercase mt-6">
                  Ref: UFS-ABJ-{new Date().getFullYear()}
                </p>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
