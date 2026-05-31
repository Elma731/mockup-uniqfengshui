'use client';

import { useRef, useState, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MoveHorizontal } from 'lucide-react';
import PatternOverlay from './PatternOverlay';

const BEFORE_SRC = 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1400&q=85';
const AFTER_SRC  = 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1400&q=85';

export default function BeforeAfterSlider() {
  const containerRef  = useRef(null);
  const [position,    setPosition]   = useState(40);
  const [dragging,    setDragging]   = useState(false);
  const [interacted,  setInteracted] = useState(false);

  const calcPosition = useCallback((clientX) => {
    if (!containerRef.current) return;
    const { left, width } = containerRef.current.getBoundingClientRect();
    const pct = Math.min(Math.max(((clientX - left) / width) * 100, 2), 98);
    setPosition(pct);
    if (!interacted) setInteracted(true);
  }, [interacted]);

  const onMouseDown  = useCallback((e) => { e.preventDefault(); setDragging(true); calcPosition(e.clientX); }, [calcPosition]);
  const onMouseMove  = useCallback((e) => { if (dragging) calcPosition(e.clientX); }, [dragging, calcPosition]);
  const onMouseUp    = useCallback(() => setDragging(false), []);
  const onTouchStart = useCallback((e) => { setDragging(true); calcPosition(e.touches[0].clientX); }, [calcPosition]);
  const onTouchMove  = useCallback((e) => { if (dragging) calcPosition(e.touches[0].clientX); }, [dragging, calcPosition]);

  useEffect(() => {
    window.addEventListener('mouseup', onMouseUp);
    return () => window.removeEventListener('mouseup', onMouseUp);
  }, [onMouseUp]);

  return (
    <section className="relative bg-[#0d1f15] py-24 lg:py-32" id="transformation">
      <PatternOverlay />
      <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-16">

        {/* Section header — simple two-column layout */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-10"
        >
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-[#567060] mb-4">
              The Transformation
            </p>
            <h2 className="font-serif font-medium text-[clamp(2rem,4.5vw,3.5rem)] text-stone-50 leading-tight">
              Before & After
            </h2>
          </div>
          <p className="text-[#90a898] text-[13px] leading-relaxed max-w-xs lg:text-right font-light">
            Project Santos — Full-home remodeling.
            Maitama, Abuja. Completed 2024.
          </p>
        </motion.div>

        {/* Slider */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          ref={containerRef}
          className="relative w-full overflow-hidden select-none touch-none"
          style={{ aspectRatio: '16/9', cursor: dragging ? 'col-resize' : 'ew-resize' }}
          onMouseMove={onMouseMove}
          onMouseDown={onMouseDown}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onMouseUp}
        >
          {/* Before */}
          <img
            src={BEFORE_SRC}
            alt="Before — raw carcass level, Project Santos"
            className="absolute inset-0 w-full h-full object-cover"
            draggable={false}
          />
          <div className="absolute top-5 left-5 z-10">
            <p className="text-[9px] tracking-[0.3em] uppercase text-white/40">Before</p>
          </div>

          {/* After — clip-path reveals as slider moves right */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          >
            <img
              src={AFTER_SRC}
              alt="After — completed luxury interior, Project Santos"
              className="w-full h-full object-cover"
              draggable={false}
            />
            <div className="absolute top-5 right-5">
              <p className="text-[9px] tracking-[0.3em] uppercase text-[#c8a96e]/70">After</p>
            </div>
          </div>

          {/* Divider */}
          <div
            className="absolute inset-y-0 w-px bg-white/40 pointer-events-none"
            style={{ left: `${position}%` }}
          />

          {/* Handle */}
          <div
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 z-20"
            style={{ left: `${position}%` }}
          >
            {!interacted && (
              <span className="absolute inset-0 rounded-full bg-white/20 animate-ping" style={{ animationDuration: '2.5s' }} />
            )}
            <div className={`w-10 h-10 rounded-full bg-[#f0ebe4] flex items-center justify-center shadow-lg transition-transform duration-100 ${dragging ? 'scale-110' : ''}`}>
              <MoveHorizontal size={14} strokeWidth={2} className="text-[#0d1f15]" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
