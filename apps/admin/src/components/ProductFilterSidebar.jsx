'use client';

import { useState } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * ByLian Advanced Discovery Sidebar
 * Senior UI Logic: Multi-dimensional filtering algorithm
 */
export default function ProductFilterSidebar({ onFilterChange }) {
  const [activeFilters, setActiveFilters] = useState({
    brands: [],
    categories: [],
    priceRange: [0, 50000000],
    specs: {}
  });

  const BRANDS = ['Apple', 'Samsung', 'Sony', 'Asus', 'Xiaomi', 'Oppo'];
  const CATEGORIES = ['Smartphone', 'Laptop', 'Tablet', 'Audio', 'Gaming'];

  const toggleFilter = (type, value) => {
    const updated = { ...activeFilters };
    const index = updated[type].indexOf(value);
    
    if (index > -1) updated[type].splice(index, 1);
    else updated[type].push(value);

    setActiveFilters(updated);
    onFilterChange && onFilterChange(updated);
  };

  return (
    <aside className="w-full space-y-8 animate-in fade-in slide-in-from-left-4 duration-500">
      
      {/* 1. SELECTION CHIPS (SUPER DETAIL: Quick Clear) */}
      <div className="flex flex-wrap gap-2">
        <AnimatePresence>
          {[...activeFilters.brands, ...activeFilters.categories].map(tag => (
            <motion.span 
              initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
              key={tag} 
              className="bg-[#D4AF37]/20 text-[#D4AF37] text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-2 border border-[#D4AF37]/30"
            >
              {tag} <X size={10} className="cursor-pointer" onClick={() => toggleFilter(activeFilters.brands.includes(tag) ? 'brands' : 'categories', tag)} />
            </motion.span>
          ))}
        </AnimatePresence>
      </div>

      {/* 2. CATEGORY CLUSTERS */}
      <div className="space-y-4">
        <h3 className="text-sm font-black uppercase tracking-widest flex items-center justify-between">
            Kategori
            <ChevronDown size={14} className="text-text-muted" />
        </h3>
        <div className="space-y-2">
            {CATEGORIES.map(cat => (
                <label key={cat} className="flex items-center gap-3 group cursor-pointer">
                    <div className={`w-4 h-4 rounded border border-white/20 transition-all flex items-center justify-center ${activeFilters.categories.includes(cat) ? 'bg-[#D4AF37] border-transparent' : 'group-hover:border-[#D4AF37]'}`}>
                        {activeFilters.categories.includes(cat) && <div className="w-1.5 h-1.5 bg-black rounded-full" />}
                    </div>
                    <input type="checkbox" className="hidden" onChange={() => toggleFilter('categories', cat)} />
                    <span className={`text-sm transition-colors ${activeFilters.categories.includes(cat) ? 'text-white' : 'text-text-muted group-hover:text-white'}`}>{cat}</span>
                </label>
            ))}
        </div>
      </div>

      {/* 3. BRAND ECOSYSTEMS */}
      <div className="space-y-4">
        <h3 className="text-sm font-black uppercase tracking-widest">Brand Terlaris</h3>
        <div className="grid grid-cols-2 gap-2">
            {BRANDS.map(brand => (
                <button 
                    key={brand}
                    onClick={() => toggleFilter('brands', brand)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${activeFilters.brands.includes(brand) ? 'bg-white text-black border-white' : 'border-white/10 text-text-muted hover:border-white/30'}`}
                >
                    {brand}
                </button>
            ))}
        </div>
      </div>

      {/* 4. PRICE RANGE (Indonesian IDR Logic) */}
      <div className="space-y-6 pt-4">
        <h3 className="text-sm font-black uppercase tracking-widest">Rentang Harga (IDR)</h3>
        <div className="space-y-4">
            <input 
                type="range" 
                min="0" 
                max="50000000" 
                step="1000000"
                className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#D4AF37]"
                onChange={(e) => {
                    const val = parseInt(e.target.value);
                    setActiveFilters({ ...activeFilters, priceRange: [activeFilters.priceRange[0], val] });
                }}
            />
            <div className="flex items-center justify-between text-[10px] font-mono text-text-muted">
                <span>Rp 0</span>
                <span className="text-[#D4AF37] font-bold">Rp {activeFilters.priceRange[1].toLocaleString('id-ID')}</span>
            </div>
        </div>
      </div>

    </aside>
  );
}
