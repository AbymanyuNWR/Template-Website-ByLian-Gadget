'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, MapPin, CreditCard, ChevronRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { useCart } from '../store/useCart';
import apiClient from '../lib/api';

/**
 * ByLian Atomic Checkout Funnel
 * Senior Architecture: Integrated logistics & payment orchestration
 */
export default function CheckoutFlow() {
  const { items, getTotal, clearCart } = useCart();
  const [step, setStep] = useState(1);
  const [method, setMethod] = useState('pickup_cabang'); // delivery_kurir
  const [loading, setLoading] = useState(false);

  const formatPrice = (val) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(val);

  const handleCheckout = async () => {
    setLoading(true);
    try {
      const res = await apiClient.post('/orders', {
        items: items.map(i => ({ productId: i.id, quantity: i.quantity, branchId: i.branchId, price: i.price, name: i.name })),
        deliveryMethod: method,
        pickupDetails: method === 'pickup_cabang' ? { branchId: items[0]?.branchId, branchName: 'ByLian Tegal (Pusat)' } : null
      });

      if (res.data.data.checkoutUrl) {
         window.location.href = res.data.data.checkoutUrl;
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-700">
      
      {/* STEP INDICATOR */}
      <div className="flex items-center justify-between px-12 pb-8 border-b border-white/5">
        {[1, 2, 3].map(i => (
            <div key={i} className="flex flex-col items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${step >= i ? 'bg-[#D4AF37] text-black scale-110' : 'bg-white/5 text-text-muted'}`}>
                    {step > i ? <CheckCircle2 size={18} /> : i}
                </div>
                <span className="text-[10px] uppercase tracking-widest font-black text-text-muted">
                    {i === 1 ? 'Keranjang' : i === 2 ? 'Logistik' : 'Bayar'}
                </span>
            </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT: STEP CONTENT */}
        <div className="lg:col-span-12 xl:col-span-7 space-y-6">
            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} key="step1" className="space-y-4">
                        <h2 className="text-2xl font-black">Pesanan Kamu</h2>
                        {items.length === 0 ? (
                            <div className="glass-panel p-12 text-center text-text-muted">Keranjang Anda kosong.</div>
                        ) : (
                            items.map(item => (
                                <div key={item.id} className="glass-panel p-4 flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-16 h-16 bg-white/[0.02] rounded-xl flex items-center justify-center p-2">
                                            <img src={item.image} className="max-h-full object-contain" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-sm">{item.name}</h4>
                                            <p className="text-[10px] text-text-muted uppercase">{item.quantity} Unit • Cabang {item.branchId}</p>
                                        </div>
                                    </div>
                                    <div className="text-right font-black text-sm">{formatPrice(item.price * item.quantity)}</div>
                                </div>
                            ))
                        )}
                        <button onClick={() => setStep(2)} className="w-full bg-white text-black py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-[#D4AF37] transition-all">
                            Lanjut ke Pengiriman <ChevronRight size={18} />
                        </button>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} key="step2" className="space-y-6">
                        <h2 className="text-2xl font-black text-white italic">Metode Serah Terima</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <button 
                                onClick={() => setMethod('pickup_cabang')}
                                className={`glass-panel p-6 flex flex-col gap-4 text-left transition-all ${method === 'pickup_cabang' ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]/50 bg-[#D4AF37]/5' : ''}`}
                            >
                                <div className={`p-2 rounded-lg w-fit ${method === 'pickup_cabang' ? 'bg-[#D4AF37] text-black' : 'bg-white/5'}`}>
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold">Ambil di Cabang (Gratis)</h4>
                                    <p className="text-[10px] text-text-muted">Siap di-pickup dalam 2 jam di Cabang terpilih.</p>
                                </div>
                            </button>
                            <button 
                                onClick={() => setMethod('delivery_kurir')}
                                className={`glass-panel p-6 flex flex-col gap-4 text-left transition-all ${method === 'delivery_kurir' ? 'border-[#D4AF37] ring-1 ring-[#D4AF37]/50 bg-[#D4AF37]/5' : ''}`}
                            >
                                <div className={`p-2 rounded-lg w-fit ${method === 'delivery_kurir' ? 'bg-[#D4AF37] text-black' : 'bg-white/5'}`}>
                                    <Truck size={24} />
                                </div>
                                <div>
                                    <h4 className="font-bold">Kurir Ekspres (ByLian Ship)</h4>
                                    <p className="text-[10px] text-text-muted">Pengiriman aman ke rumah dengan asuransi penuh.</p>
                                </div>
                            </button>
                        </div>
                        <div className="flex gap-4">
                            <button onClick={() => setStep(1)} className="flex-grow bg-white/5 py-4 rounded-2xl font-bold">Kembali</button>
                            <button onClick={handleCheckout} disabled={loading} className="flex-grow bg-white text-black py-4 rounded-2xl font-black hover:bg-[#D4AF37] transition-all flex items-center justify-center gap-2">
                                {loading ? 'Memproses...' : 'Lanjut ke Pembayaran'} <CreditCard size={18} />
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        {/* RIGHT: SUMMARY CARD */}
        <div className="lg:col-span-12 xl:col-span-5 glass-panel p-8 space-y-6 bg-white/[0.01]">
            <h3 className="font-black italic text-xl">Ringkasan Biaya</h3>
            <div className="space-y-3">
                <div className="flex justify-between text-sm text-text-muted">
                    <span>Subtotal Produk</span>
                    <span className="text-white font-medium">{formatPrice(getTotal())}</span>
                </div>
                <div className="flex justify-between text-sm text-text-muted">
                    <span>Biaya Layanan</span>
                    <span className="text-green-500 font-bold">Gratis</span>
                </div>
                <div className="flex justify-between text-sm text-text-muted border-b border-white/5 pb-3">
                    <span>Asuransi ByLian Safe+</span>
                    <span className="text-white font-medium">Rp 25.000</span>
                </div>
                <div className="flex justify-between text-xl font-black pt-4">
                    <span className="gold-gradient">Total</span>
                    <span>{formatPrice(getTotal() + 25000)}</span>
                </div>
            </div>

            <div className="bg-blue-500/10 p-4 rounded-2xl flex gap-3 border border-blue-500/20">
                <ShieldCheck className="text-blue-400 shrink-0" size={18} />
                <p className="text-[10px] text-blue-300 leading-relaxed font-medium">
                    Setiap transaksi di ByLian Gadget dilindungi dengan enkripsi AES-256 dan garansi pengembalian dana 100% jika produk tidak sesuai deskripsi.
                </p>
            </div>
        </div>

      </div>
    </div>
  );
}
