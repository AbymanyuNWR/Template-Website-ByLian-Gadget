'use client';

import { motion } from 'framer-motion';
import { Eye, MapPin, Star } from 'lucide-react';
import { formatIDR } from '@bylian/utils'; // Shared util conceptually

export default function ProductCard({ product }) {
  // Simple IDR format if utils package is not yet linked in UI
  const priceIDR = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(product.price);

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group relative bg-[#121214] border border-white/5 rounded-3xl overflow-hidden hover:border-[#D4AF37]/30 transition-all"
    >
      {/* Badge Availability */}
      <div className="absolute top-4 left-4 z-10 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
        <span className="text-[10px] font-bold text-green-500 uppercase flex items-center gap-1">
          <MapPin size={10} /> Stok di Tegal
        </span>
      </div>

      {/* Image Container */}
      <div className="aspect-[4/5] bg-white/[0.02] flex items-center justify-center p-8 overflow-hidden">
        <motion.img 
          src={product.image || 'https://via.placeholder.com/400x500'} 
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Quick Actions Overlay */}
        <div className="absolute inset-x-0 bottom-32 px-6 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all flex justify-center gap-2">
          <button className="bg-white text-black p-3 rounded-xl hover:scale-105 transition-transform">
            <Eye size={18} />
          </button>
        </div>
      </div>

      {/* Info Section */}
      <div className="p-6 space-y-4">
        <div>
          <span className="text-[10px] text-text-muted font-bold uppercase tracking-widest">{product.brand}</span>
          <h3 className="text-lg font-bold line-clamp-1">{product.name}</h3>
        </div>

        <div className="flex items-center gap-2 text-xs text-[#D4AF37]">
          <Star size={14} fill="#D4AF37" />
          <span className="font-bold">4.9</span>
          <span className="text-text-muted">(120+ Review)</span>
        </div>

        <div className="flex items-center justify-between gap-4 pt-2">
          <div className="text-xl font-black">{priceIDR}</div>
          <button className="bg-white/5 border border-white/10 p-2 px-4 rounded-xl text-xs font-bold hover:bg-[#D4AF37] hover:text-black transition-colors">
            Pesan
          </button>
        </div>
      </div>
    </motion.div>
  );
}
