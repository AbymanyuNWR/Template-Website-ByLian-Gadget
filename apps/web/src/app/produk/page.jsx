'use client';

import { useState } from 'react';
import { Filter, SlidersHorizontal, ChevronDown, LayoutGrid, List } from 'lucide-react';
import ProductCard from '../../components/ProductCard';
import { motion } from 'framer-motion';

const MOCK_PRODUCTS = [
  { id: 1, name: 'iPhone 15 Pro Max', brand: 'Apple', price: 24999000, category: 'Smartphone', image: 'https://images.unsplash.com/photo-1696446701796-da61225697cc?q=80&w=400&h=500&auto=format&fit=crop' },
  { id: 2, name: 'MacBook Pro M3 Max 14"', brand: 'Apple', price: 42999000, category: 'Laptop', image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=400&h=500&auto=format&fit=crop' },
  { id: 3, name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', price: 21999000, category: 'Smartphone', image: 'https://images.unsplash.com/photo-1707251752971-ceb976b0526a?q=80&w=400&h=500&auto=format&fit=crop' },
  { id: 4, name: 'Sony WH-1000XM5', brand: 'Sony', price: 5999000, category: 'Audio', image: 'https://images.unsplash.com/photo-1613040809024-bc4f9c9d77c8?q=80&w=400&h=500&auto=format&fit=crop' },
  { id: 5, name: 'Asus ROG Zephyrus G14', brand: 'Asus', price: 28499000, category: 'Laptop', image: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?q=80&w=400&h=500&auto=format&fit=crop' },
  { id: 6, name: 'iPad Pro M2 12.9"', brand: 'Apple', price: 18499000, category: 'Tablet', image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?q=80&w=400&h=500&auto=format&fit=crop' },
];

/**
 * Product Listing Page - ByLian Gadget
 * Advanced Catalog Discovery.
 */
export default function ProductListingPage() {
  const [viewMode, setViewMode] = useState('grid');
  
  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col md:flex-row gap-12">
        
        {/* SIDEBAR FILTERS */}
        <aside className="w-full md:w-64 space-y-8 shrink-0">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">Filter</h2>
            <button className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-wider">Hapus Semua</button>
          </div>

          {/* Kategori */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold flex items-center justify-between">
              Kategori <ChevronDown size={14} />
            </h3>
            <div className="space-y-2">
              {['Smartphone', 'Laptop', 'Tablet', 'Audio', 'Gaming', 'Aksesoris'].map(cat => (
                <label key={cat} className="flex items-center gap-3 text-sm text-text-muted cursor-pointer hover:text-white transition-colors">
                  <input type="checkbox" className="w-4 h-4 rounded border-white/10 bg-white/5 checked:bg-[#D4AF37]" />
                  {cat}
                </label>
              ))}
            </div>
          </div>

          {/* Harga Range */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold">Rentang Harga</h3>
            <div className="space-y-4">
              <input type="range" className="w-full accent-[#D4AF37]" min="0" max="50000000" />
              <div className="flex gap-2">
                <input type="text" placeholder="Min" className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs" />
                <input type="text" placeholder="Max" className="w-full bg-white/5 border border-white/10 rounded-lg p-2 text-xs" />
              </div>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="flex-grow space-y-8">
          
          {/* Toolbar */}
          <div className="flex items-center justify-between bg-white/[0.02] border border-white/5 p-4 rounded-2xl">
            <div className="text-sm text-text-muted">Menampilkan <span className="text-white font-bold">1-12</span> dari <span className="text-white font-bold">450</span> Produk</div>
            
            <div className="flex items-center gap-4">
              <div className="flex bg-black rounded-lg p-1 border border-white/10">
                <button 
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-white/10' : 'text-text-muted'}`}
                >
                  <LayoutGrid size={16} />
                </button>
                <button 
                  onClick={() => setViewMode('list')}
                  className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-white/10' : 'text-text-muted'}`}
                >
                  <List size={16} />
                </button>
              </div>
              <select className="bg-white/5 border border-white/10 rounded-lg text-xs p-2 outline-none">
                <option>Terpopuler</option>
                <option>Harga: Rendah ke Tinggi</option>
                <option>Harga: Tinggi ke Rendah</option>
                <option>Terbaru</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
            {MOCK_PRODUCTS.map((p, i) => (
              <motion.div 
                key={p.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
              >
                <ProductCard product={p} />
              </motion.div>
            ))}
          </div>
        </main>

      </div>
    </div>
  );
}
