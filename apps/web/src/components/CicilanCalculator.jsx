'use client';

import { useState } from 'react';
import { Calculator, Info } from 'lucide-react';

/**
 * Cicilan Calculator - ByLian Gadget
 * Advanced financing tool for premium devices.
 */
export default function CicilanCalculator({ price }) {
  const [tenure, setTenure] = useState(12); // months
  
  const priceIDR = (val) => new Intl.NumberFormat('id-ID', {
    style: 'currency', currency: 'IDR', minimumFractionDigits: 0
  }).format(val);

  const monthlyPayment = (price / tenure) * 1.05; // 5% simple interest mockup

  return (
    <div className="glass-panel p-6 space-y-6">
      <div className="flex items-center gap-2 text-[#D4AF37]">
        <Calculator size={18} />
        <h3 className="font-bold">Kalkulator Cicilan 0%*</h3>
      </div>

      <div className="space-y-4">
        <div className="flex justify-between items-center text-sm">
          <span className="text-text-muted">Tenor (Bulan)</span>
          <div className="flex gap-2">
            {[3, 6, 12, 24].map(t => (
              <button 
                key={t}
                onClick={() => setTenure(t)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${tenure === t ? 'bg-[#D4AF37] text-black' : 'bg-white/5 text-text-muted'}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white/5 rounded-2xl p-4 text-center">
          <div className="text-xs text-text-muted uppercase tracking-widest mb-1">Setoran per Bulan</div>
          <div className="text-2xl font-black text-white">{priceIDR(monthlyPayment)}</div>
        </div>

        <div className="flex items-start gap-2 bg-blue-500/10 p-4 rounded-xl border border-blue-500/20">
          <Info size={14} className="text-blue-400 mt-0.5 shrink-0" />
          <p className="text-[10px] text-blue-300 leading-relaxed text-left">
            *Estimasi pembayaran di atas sudah termasuk biaya admin. 
            Tersedia untuk kartu kredit BCA, Mandiri, BNI, dan BRI. 
            S&K Berlaku untuk cabang Tegal dan Pulau Jawa lainnya.
          </p>
        </div>
      </div>
    </div>
  );
}
