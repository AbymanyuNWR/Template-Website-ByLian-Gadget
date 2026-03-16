'use client';

import { useState, useMemo } from 'react';
import { CreditCard, Banknote, ShieldAlert, BadgeInfo } from 'lucide-react';

/**
 * ByLian Gadget - Advanced Cicilan V2
 * Senior Architecture: Bank-specific interest tiers & BNPL logic
 */
const BANK_PARTNERS = [
  { id: 'BCA', name: 'BCA 0%', tenors: [3, 6, 12], interest: 0, minAmount: 500000 },
  { id: 'MANDIRI', name: 'Mandiri Livin', tenors: [6, 12, 24], interest: 0.005, minAmount: 1000000 },
  { id: 'SPAYLATER', name: 'ShopeePayLater', tenors: [3, 6, 12], interest: 0.0295, minAmount: 100 }
];

export default function AdvancedCicilan({ price }) {
  const [selectedBank, setSelectedBank] = useState(BANK_PARTNERS[0]);
  const [tenor, setTenor] = useState(selectedBank.tenors[0]);

  const calculation = useMemo(() => {
    const totalWithInterest = price * (1 + (selectedBank.interest * tenor));
    const monthly = totalWithInterest / tenor;
    return {
        monthly,
        total: totalWithInterest,
        interestAmount: totalWithInterest - price
    };
  }, [price, selectedBank, tenor]);

  const formatIDR = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);

  return (
    <div className="glass-panel p-6 space-y-6 border-[#D4AF37]/20 bg-gradient-to-br from-[#D4AF37]/5 to-transparent">
      <header className="flex justify-between items-center">
        <h3 className="font-bold flex items-center gap-2">
            <CreditCard size={18} className="text-[#D4AF37]" />
            Opsi Cicilan ByLian
        </h3>
        <span className="text-[10px] bg-green-500/20 text-green-500 px-2 py-1 rounded-full font-black">TERVERIFIKASI OJK</span>
      </header>

      {/* 1. BANK SELECTION */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {BANK_PARTNERS.map(bank => (
            <button 
                key={bank.id}
                onClick={() => { setSelectedBank(bank); setTenor(bank.tenors[0]); }}
                className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-bold border transition-all ${selectedBank.id === bank.id ? 'bg-[#D4AF37] text-black border-[#D4AF37]' : 'bg-white/5 border-white/10 text-white hover:border-white/30'}`}
            >
                {bank.name}
            </button>
        ))}
      </div>

      {/* 2. TENOR SELECTION */}
      <div className="grid grid-cols-3 gap-2">
        {selectedBank.tenors.map(t => (
            <button 
                key={t}
                onClick={() => setTenor(t)}
                className={`py-3 rounded-xl border text-center transition-all ${tenor === t ? 'border-[#D4AF37] bg-[#D4AF37]/10' : 'border-white/5 bg-white/5'}`}
            >
                <div className="text-lg font-black">{t}</div>
                <div className="text-[9px] uppercase font-bold text-text-muted">Bulan</div>
            </button>
        ))}
      </div>

      {/* 3. CALCULATION RESULTS (Super Logic Display) */}
      <div className="space-y-3 bg-black/40 p-4 rounded-2xl border border-white/5">
        <div className="flex justify-between items-center">
            <span className="text-xs text-text-muted">Angsuran per Bulan</span>
            <span className="text-xl font-black italic gold-gradient">{formatIDR(calculation.monthly)}</span>
        </div>
        <div className="flex justify-between items-center text-[10px] border-t border-white/5 pt-3">
            <span className="text-text-muted italic">Bunga {selectedBank.interest * 100}% per bulan</span>
            <span className="text-white font-medium">+ {formatIDR(calculation.interestAmount)} Total Bunga</span>
        </div>
      </div>

      <div className="flex gap-3 text-[9px] text-text-muted leading-relaxed">
        <BadgeInfo size={14} className="shrink-0 text-[#D4AF37]" />
        <p>Limit kartu kredit akan dibekukan senilai total transaksi. Pastikan limit tersedia di {selectedBank.id} Anda.</p>
      </div>
    </div>
  );
}
