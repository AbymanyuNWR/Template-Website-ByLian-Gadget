'use client';

import { motion } from 'framer-motion';
import { Package, Heart, Bell, Calendar, Settings, LogOut, Wallet } from 'lucide-react';

const USER_DATA = {
  name: 'Ahmad ByLian',
  points: 1250,
  orders: [
    { id: 'ORD-1002', item: 'iPhone 15 Pro Max', status: 'Siap Diambil di Cabang Tegal', date: '12 Mar 2026', amount: 24999000 },
    { id: 'ORD-0988', item: 'Sony WH-1000XM5', status: 'Selesai', date: '01 Feb 2026', amount: 5999000 },
  ],
  saved: [
    { name: 'MacBook Pro M3', price: 42999000 },
    { name: 'Samsung Galaxy Watch 6', price: 3999000 },
  ]
};

/**
 * User Dashboard - ByLian Gadget
 * Personalized control center for the premium consumer.
 */
export default function DashboardPage() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row gap-12">
      
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 space-y-4">
        <div className="glass-panel p-6 text-center space-y-4">
            <div className="w-20 h-20 bg-gradient-to-tr from-[#D4AF37] to-white rounded-full mx-auto flex items-center justify-center text-black font-black text-2xl">
                AB
            </div>
            <div>
                <h3 className="font-bold">{USER_DATA.name}</h3>
                <p className="text-[10px] text-text-muted uppercase tracking-widest font-bold">Premium Member</p>
            </div>
            <div className="bg-white/5 p-3 rounded-xl flex items-center justify-center gap-2 text-[#D4AF37]">
                <Wallet size={16} />
                <span className="text-xs font-bold font-mono">1.250 Poin</span>
            </div>
        </div>

        <nav className="space-y-1">
            {[
                { icon: <Package size={18} />, label: "Pesanan Saya", active: true },
                { icon: <Heart size={18} />, label: "Wishlist" },
                { icon: <Calendar size={18} />, label: "Jadwal Pickup" },
                { icon: <Bell size={18} />, label: "Notifikasi" },
                { icon: <Settings size={18} />, label: "Pengaturan" },
                { icon: <LogOut size={18} />, label: "Keluar", danger: true },
            ].map(item => (
                <button 
                    key={item.label}
                    className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl text-sm font-medium transition-all ${item.active ? 'bg-[#D4AF37] text-black' : item.danger ? 'text-red-400 hover:bg-red-500/10' : 'text-text-muted hover:bg-white/5 hover:text-white'}`}
                >
                    {item.icon}
                    {item.label}
                </button>
            ))}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow space-y-8">
        
        <header className="flex items-center justify-between">
            <h2 className="text-2xl font-black">Pesanan Terbaru</h2>
            <button className="text-xs text-[#D4AF37] font-bold underline">Lihat Semua Riwayat</button>
        </header>

        {/* Order Cards */}
        <div className="space-y-4">
            {USER_DATA.orders.map((order, i) => (
                <motion.div 
                    key={order.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-panel p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-[#D4AF37]/30 transition-colors"
                >
                    <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-[#D4AF37]">
                            <Package size={24} />
                        </div>
                        <div className="space-y-1">
                            <span className="text-[10px] text-text-muted font-bold uppercase">{order.id} • {order.date}</span>
                            <h4 className="font-bold text-lg">{order.item}</h4>
                            <div className="flex items-center gap-2 text-xs font-medium">
                                <span className={`px-3 py-1 rounded-full ${order.status.includes('Selesai') ? 'bg-green-500/10 text-green-500' : 'bg-[#D4AF37]/10 text-[#D4AF37]'}`}>
                                    {order.status}
                                </span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="text-right space-y-4">
                        <div className="text-xl font-black">Rp {order.amount.toLocaleString('id-ID')}</div>
                        <button className="bg-white/5 border border-white/10 px-6 py-2 rounded-xl text-xs font-bold hover:bg-white/10 transition-all">
                            Lacak Pesanan
                        </button>
                    </div>
                </motion.div>
            ))}
        </div>

        {/* Wishlist Quick Grid */}
        <div className="pt-8 space-y-6">
            <h2 className="text-2xl font-black">Disimpan (Wishlist)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {USER_DATA.saved.map(item => (
                    <div key={item.name} className="glass-panel p-4 flex items-center justify-between bg-white/[0.02]">
                        <div>
                            <h5 className="font-bold text-sm">{item.name}</h5>
                            <p className="text-xs text-[#D4AF37] font-bold">Rp {item.price.toLocaleString('id-ID')}</p>
                        </div>
                        <button className="text-xs font-bold bg-[#D4AF37] text-black px-4 py-2 rounded-lg">Cek Stok</button>
                    </div>
                ))}
            </div>
        </div>

      </main>

    </div>
  );
}
