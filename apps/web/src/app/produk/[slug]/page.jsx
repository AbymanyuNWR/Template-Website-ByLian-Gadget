import React from 'react';
import { useNeuralLayout } from '../../../hooks/useNeuralLayout';
import GlassCard from '../../../components/ui/GlassCard';
import Button from '../../../../../../packages/ui-components/Button';

/**
 * ByLian Gadget - Dynamic Product Page [slug]
 * Focus: Immersive Experience & Neural Interaction
 */
export default function ProductPage({ params }) {
  const { slug } = params;
  const layout = useNeuralLayout('product-hero');

  return (
    <div className="min-h-screen bg-slate-950 p-8">
      <div id="product-hero" className="max-w-6xl mx-auto flex flex-col md:flex-row gap-12 items-center">
        
        {/* 3D TILT PRODUCT CARD */}
        <div className="flex-1 w-full">
            <GlassCard 
              animate={layout} 
              className="aspect-square flex items-center justify-center text-4xl font-bold"
            >
              <img src={`/api/products/${slug}/visual`} alt={slug} className="rounded-2xl shadow-2xl" />
            </GlassCard>
        </div>

        {/* NEURAL TEXT CONTENT */}
        <div className="flex-1 space-y-6">
          <h1 className="text-5xl font-extrabold text-white tracking-tight">
            Gadget <span className="text-blue-500 uppercase">{slug}</span>
          </h1>
          <p className="text-slate-400 text-lg leading-relaxed">
            Membawa kehebatan teknologi ke tangan Anda. Dirancang dengan presisi ByLian Singularity.
          </p>
          
          <div className="flex items-center gap-4">
             <Button variant="glow" onClick={() => console.log('Beli Sekarang')}>
               Beli Instan
             </Button>
             <Button variant="outline">
               Spesifikasi
             </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
