'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Sparkles, PackageCheck, Zap } from 'lucide-react';

/**
 * ByLian Premium Unboxing Experience
 * Senior UI Logic: High-impact cinematic scrolling reveal
 */
export default function UnboxingExperience({ productName, brand }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // PARALLAX EFFECTS (Super Logic: Mathematical UI transitions)
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.8, 1]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const boxTop = useTransform(scrollYProgress, [0.4, 0.7], [0, -150]);
  const itemY = useTransform(scrollYProgress, [0.5, 0.9], [100, 0]);

  return (
    <section ref={containerRef} className="relative h-[120vh] flex items-center justify-center overflow-hidden py-32">
      
      {/* BACKGROUND AMBIANCE */}
      <motion.div 
        style={{ opacity }}
        className="absolute inset-0 bg-gradient-to-b from-transparent via-[#D4AF37]/5 to-transparent pointer-events-none" 
      />

      <motion.div 
        style={{ scale, opacity }}
        className="relative z-10 text-center space-y-12 max-w-4xl px-6"
      >
        <header className="space-y-4">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="flex items-center justify-center gap-2 text-[#D4AF37] font-black tracking-[0.3em] uppercase text-xs"
            >
                <Zap size={14} /> The Experience
            </motion.div>
            <h2 className="text-5xl md:text-7xl font-black italic">Bukan Sekadar Membeli, Tapi Menguasai.</h2>
            <p className="text-text-muted text-lg max-w-2xl mx-auto italic">
                Setiap {productName} yang meninggalkan Tegal melalui ByLian Gadget melewati 21 tahap verifikasi kualitas premium.
            </p>
        </header>

        {/* CINETMATIC BOX REVEAL */}
        <div className="relative h-[400px] w-full flex items-center justify-center">
            
            {/* BOX BASE */}
            <motion.div 
                className="absolute w-64 h-64 bg-zinc-900 border-2 border-[#D4AF37]/30 rounded-3xl shadow-2xl flex items-center justify-center"
            >
                <div className="text-[10px] font-black text-[#D4AF37]/20 uppercase tracking-[0.5em] -rotate-90">ByLian Gadget</div>
            </motion.div>

            {/* BOX TOP (LIDC) */}
            <motion.div 
                style={{ y: boxTop }}
                className="absolute w-66 h-32 bg-zinc-800 border-2 border-[#D4AF37]/50 rounded-t-3xl z-20 shadow-2xl flex items-center justify-center top-1/2 -translate-y-[130px]"
            >
                <div className="w-12 h-1 bg-[#D4AF37]/30 rounded-full" />
            </motion.div>

            {/* THE ITEM (Emerging) */}
            <motion.div 
                style={{ y: itemY }}
                className="absolute z-10 flex flex-col items-center gap-4"
            >
                <div className="w-48 h-48 bg-white shadow-[0_0_50px_rgba(255,255,255,0.1)] rounded-2xl flex items-center justify-center p-4">
                    <PackageCheck size={64} className="text-[#D4AF37]" strokeWidth={1} />
                </div>
                <div className="text-white font-bold text-sm bg-black/60 backdrop-blur-md px-4 py-1 rounded-full border border-white/10 uppercase tracking-widest">
                    Segel Resmi iBox
                </div>
            </motion.div>

        </div>

        <footer className="pt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
                { label: 'Higienis', sub: 'Pembersihan Sinar UV' },
                { label: 'Eksklusif', sub: 'Packaging ByLian Gold' },
                { label: 'Aman', sub: 'Asuransi Full Rekening' },
            ].map(usp => (
                <div key={usp.label} className="space-y-1">
                    <h5 className="font-black text-xl italic">{usp.label}</h5>
                    <p className="text-xs text-text-muted font-bold uppercase tracking-widest">{usp.sub}</p>
                </div>
            ))}
        </footer>

      </motion.div>

    </section>
  );
}
