'use client';

import { motion } from 'framer-motion';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import NearestBranchBox from '../components/NearestBranchBox';
import CategoryShowcase from '../components/CategoryShowcase';
import { Sparkles, TrendingUp, MapPin } from 'lucide-react';

const AI_PICKS = [
  { id: 1, name: 'iPhone 15 Pro Max', brand: 'Apple', price: 24999000, category: 'Smartphone', image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=400&h=500&auto=format&fit=crop' },
  { id: 3, name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', price: 21999000, category: 'Smartphone', image: 'https://images.unsplash.com/photo-1707251752971-ceb976b0526a?q=80&w=400&h=500&auto=format&fit=crop' },
  { id: 2, name: 'MacBook Pro M3 Max 14"', brand: 'Apple', price: 42999000, category: 'Laptop', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400&h=500&auto=format&fit=crop' },
];

/**
 * ByLian Gadget - The Premium Landing Experience
 * Senior UI Logic: Integrated discovery & AI segments
 */
export default function Homepage() {
  return (
    <div className="space-y-24 pb-24">
      
      {/* 1. HERO & SEARCH */}
      <Hero />

      {/* 2. PERSENCE & DISCOVERY ROW */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center justify-between">
                <header className="space-y-1">
                    <h2 className="text-3xl font-black italic flex items-center gap-3">
                        <Sparkles className="text-[#D4AF37]" /> Rekomendasi AI Sesuai Kamu
                    </h2>
                    <p className="text-text-muted text-sm">Berdasarkan tren gadget terkini di Pulau Jawa.</p>
                </header>
                <button className="text-xs font-bold text-[#D4AF37] underline">Lihat Semua</button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {AI_PICKS.map((product, i) => (
                    <motion.div 
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        key={product.id}
                    >
                        <ProductCard product={product} />
                    </motion.div>
                ))}
            </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
            <NearestBranchBox />
            
            <div className="glass-panel p-6 bg-gradient-to-br from-white/[0.05] to-transparent space-y-4">
                <h4 className="font-bold flex items-center gap-2">
                    <TrendingUp className="text-green-500" size={18} /> Flash Sale Tegal
                </h4>
                <div className="aspect-video rounded-2xl bg-white/5 relative overflow-hidden group">
                    <img src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                    <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center p-6 text-center">
                        <p className="text-[10px] font-black uppercase tracking-widest text-[#D4AF37]">Mulai 12:00 WIB</p>
                        <h5 className="font-black text-xl">Potongan Rp 2 Juta!</h5>
                        <p className="text-[9px] text-text-muted">Khusus Pickup Cabang Tegal & Jakarta</p>
                    </div>
                </div>
            </div>
        </div>
      </section>

      {/* 3. CATEGORY CLUSTERS */}
      <section className="max-w-7xl mx-auto px-6">
        <CategoryShowcase />
      </section>

      {/* 4. TRUST & EXPANSION BANNER */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="glass-panel p-16 relative overflow-hidden flex flex-col items-center text-center gap-8 border-[#D4AF37]/20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#D4AF37]/10 blur-[120px] rounded-full" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500/10 blur-[120px] rounded-full" />
            
            <MapPin size={48} className="text-[#D4AF37]" />
            <div className="space-y-4 max-w-2xl">
                <h2 className="text-4xl font-black italic gold-gradient">ByLian Hadir Menyatukan Jawa</h2>
                <p className="text-lg text-text-muted leading-relaxed">
                    Dari pusat kami di <span className="text-white font-bold">Tegal</span>, ByLian kini melayani pickup di Jakarta, Bandung, Semarang, dan Surabaya. 
                    Dapatkan gadget impianmu hari ini tanpa menunggu kurir ekspres.
                </p>
            </div>
            
            <div className="flex flex-wrap justify-center gap-12 pt-8 opacity-40 grayscale hover:grayscale-0 transition-all">
                {['Official IBox', 'Samsung Authorized', 'Sony Enterprise', 'Asus ROG Partner'].map(p => (
                    <span key={p} className="text-sm font-black uppercase tracking-widest">{p}</span>
                ))}
            </div>
        </div>
      </section>

    </div>
  );
}
