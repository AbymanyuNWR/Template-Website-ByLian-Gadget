'use client';

import { motion } from 'framer-motion';
import BranchMap from '../../components/BranchMap';
import { MapPin, Phone, Clock, Search, Navigation } from 'lucide-react';

const BRANCH_LIST = [
  { id: 'teg1', name: 'ByLian Pusat Tegal', city: 'Tegal', address: 'Jl. Ahmad Yani No. 12, Tegal, Jawa Tengah', hours: '09:00 - 21:00', phone: '0283-123456', isCentral: true },
  { id: 'jkt1', name: 'ByLian Jakarta Selatan', city: 'Jakarta', address: 'Mall Ambassador Lt. 2, Jakarta Selatan', hours: '10:00 - 22:00', phone: '021-987654', isCentral: false },
  { id: 'bdg1', name: 'ByLian Bandung Dago', city: 'Bandung', address: 'Jl. Ir. H. Juanda No. 88, Bandung', hours: '09:00 - 21:00', phone: '022-445566', isCentral: false },
  { id: 'smrg1', name: 'ByLian Semarang Kota', city: 'Semarang', address: 'Jl. Pandanaran No. 5, Semarang, Jawa Tengah', hours: '09:00 - 21:00', phone: '024-332111', isCentral: false },
];

/**
 * Branch Presence View - ByLian Gadget
 * Interactive store finder across Java.
 */
export default function CabangPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-4xl font-black">Temukan Cabang ByLian Terdekat</h1>
        <p className="text-text-muted">
          ByLian Gadget berpusat di <span className="text-white font-bold">Tegal</span> dan hadir di kota-kota besar Pulau Jawa. 
          Beli online, langsung pickup di cabang pilihanmu.
        </p>
        <div className="relative mt-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={18} />
            <input 
                type="text" 
                placeholder="Cari Kota (Contoh: Surabaya, Jakarta, Tegal)..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-6 outline-none focus:border-[#D4AF37]/50 transition-colors"
            />
        </div>
      </div>

      {/* Map Section */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
                <Navigation className="text-[#D4AF37]" />
                Peta Jaringan Pulau Jawa
            </h2>
            <div className="flex gap-2">
                <span className="flex items-center gap-1 text-[10px] text-text-muted font-bold uppercase">
                    <div className="w-3 h-3 rounded-full bg-[#D4AF37]" /> Pusat
                </span>
                <span className="flex items-center gap-1 text-[10px] text-text-muted font-bold uppercase">
                    <div className="w-3 h-3 rounded-full bg-white/40" /> Cabang
                </span>
            </div>
        </div>
        <BranchMap />
      </div>

      {/* List Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {BRANCH_LIST.map((branch, i) => (
          <motion.div 
            key={branch.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`glass-panel p-8 relative overflow-hidden group ${branch.isCentral ? 'border-[#D4AF37]/40 ring-1 ring-[#D4AF37]/20 shadow-2xl shadow-[#D4AF37]/5' : ''}`}
          >
            {branch.isCentral && (
                <div className="absolute top-0 right-0 bg-[#D4AF37] text-black text-[10px] font-black px-4 py-1 uppercase tracking-tighter">
                    Kantor Pusat
                </div>
            )}

            <div className="space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-[#D4AF37] uppercase">{branch.city}</span>
                <h3 className="text-xl font-bold group-hover:gold-gradient transition-all">{branch.name}</h3>
              </div>

              <div className="space-y-4 text-sm text-text-muted">
                <div className="flex items-start gap-3">
                  <MapPin size={16} className="text-[#D4AF37] shrink-0 mt-0.5" />
                  <p>{branch.address}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={16} className="text-[#D4AF37] shrink-0" />
                  <p>Buka: {branch.hours}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone size={16} className="text-[#D4AF37] shrink-0" />
                  <p>{branch.phone}</p>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button className="flex-grow bg-white text-black py-3 rounded-xl font-bold text-xs hover:scale-105 transition-transform">
                  Pesan Pickup di Sini
                </button>
                <button className="bg-white/5 border border-white/10 p-3 rounded-xl hover:bg-white/10 transition-colors">
                  <Navigation size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA Footer */}
      <div className="glass-panel p-12 text-center space-y-6 bg-gradient-to-br from-brand-surface to-[#D4AF37]/5">
        <h2 className="text-3xl font-black italic">Punya Bisnis atau Lokasi Strategis?</h2>
        <p className="text-text-muted max-w-lg mx-auto">ByLian Gadget terus berekspansi! Hubungi tim kemitraan kami untuk membuka titik pickup baru di kotamu.</p>
        <button className="bg-[#D4AF37] text-black px-10 py-4 rounded-2xl font-black shadow-xl shadow-[#D4AF37]/20 hover:scale-110 transition-transform">
            Hubungi Kemitraan
        </button>
      </div>

    </div>
  );
}
