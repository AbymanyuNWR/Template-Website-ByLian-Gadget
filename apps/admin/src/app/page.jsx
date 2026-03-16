'use client';

import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { DollarSign, Package, Users, Store, TrendingUp, AlertCircle } from 'lucide-react';

const REVENUE_DATA = [
  { name: 'Jan', total: 450000000 },
  { name: 'Feb', total: 520000000 },
  { name: 'Mar', total: 890000000 }, // Launch iPhone 15 Spike
  { name: 'Apr', total: 720000000 },
];

const BRANCH_PERFORMANCE = [
  { name: 'Tegal', sales: 120 },
  { name: 'Jakarta', sales: 85 },
  { name: 'Bandung', sales: 45 },
  { name: 'Semarang', sales: 30 },
];

/**
 * Enterprise Admin Dashboard - ByLian Gadget
 * Mission control for the 9-figure electronics empire.
 */
export default function AdminDashboard() {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-white p-8 space-y-12">
      
      {/* Top Stats Bar */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black italic gold-gradient">ByLian Admin Console</h1>
          <p className="text-text-muted text-sm">Real-time Performance Metrics & Branch Monitoring</p>
        </div>
        <div className="flex gap-4">
            <button className="bg-red-500/10 border border-red-500/20 text-red-500 px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2">
                <AlertCircle size={14} /> 2 Alert Inventori
            </button>
            <div className="flex items-center gap-4 bg-white/5 px-6 py-2 rounded-full border border-white/10">
                <div className="text-right">
                    <p className="text-[10px] font-bold text-text-muted uppercase">Administrator</p>
                    <p className="text-xs font-bold">Lian Utama</p>
                </div>
                <div className="w-10 h-10 bg-[#D4AF37] rounded-full" />
            </div>
        </div>
      </header>

      {/* Metric Cards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Omzet Bulan Ini", value: "Rp 2,58 M", icon: <DollarSign />, trend: "+24%" },
          { label: "Total Pesanan", value: "1.240", icon: <Package />, trend: "+12%" },
          { label: "User Baru", value: "450", icon: <Users />, trend: "+8%" },
          { label: "Cabang Aktif", value: "12", icon: <Store />, trend: "0%" }
        ].map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
                <div className="p-3 bg-white/5 rounded-xl text-[#D4AF37]">{stat.icon}</div>
                <span className="text-green-500 text-xs font-bold flex items-center gap-1">
                    <TrendingUp size={12} /> {stat.trend}
                </span>
            </div>
            <div>
                <p className="text-xs text-text-muted font-bold uppercase">{stat.label}</p>
                <div className="text-2xl font-black">{stat.value}</div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Analytics Charts */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Revenue Chart */}
        <div className="lg:col-span-8 glass-panel p-8 space-y-8">
            <h3 className="font-bold text-lg">Tren Pendapatan (IDR)</h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={REVENUE_DATA}>
                        <defs>
                            <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                                <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                        <XAxis dataKey="name" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `Rp${val/1000000}M`} />
                        <Tooltip 
                            contentStyle={{ backgroundColor: '#121214', border: '1px solid #ffffff10', borderRadius: '12px' }}
                            itemStyle={{ color: '#D4AF37' }}
                        />
                        <Area type="monotone" dataKey="total" stroke="#D4AF37" strokeWidth={3} fillOpacity={1} fill="url(#colorTotal)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>

        {/* Branch Performance */}
        <div className="lg:col-span-4 glass-panel p-8 space-y-8">
            <h3 className="font-bold text-lg">Performa Cabang (Unit)</h3>
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={BRANCH_PERFORMANCE}>
                        <XAxis dataKey="name" stroke="#94A3B8" fontSize={10} tickLine={false} axisLine={false} />
                        <Bar dataKey="sales" fill="#D4AF37" radius={[6, 6, 0, 0]} />
                        <Tooltip cursor={{ fill: '#ffffff05' }} contentStyle={{ backgroundColor: '#121214', border: 'none' }} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>

      </section>

      {/* Quick Action List */}
      <section className="glass-panel overflow-hidden">
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h3 className="font-black">Menunggu Persetujuan Refund</h3>
            <button className="text-xs text-[#D4AF37] font-bold">Lihat Semua →</button>
        </div>
        <div className="divide-y divide-white/5">
            {[1, 2, 3].map(i => (
                <div key={i} className="p-6 flex items-center justify-between hover:bg-white/[0.02] transition-colors">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-red-500/10 rounded-lg flex items-center justify-center text-red-500">
                            <DollarSign size={20} />
                        </div>
                        <div>
                            <p className="text-sm font-bold">Refund #REF-9021</p>
                            <p className="text-xs text-text-muted">User: Budi Setiawan • Produk: MacBook Pro</p>
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button className="bg-red-500 text-white px-4 py-2 rounded-lg text-xs font-bold">Tolak</button>
                        <button className="bg-green-500 text-white px-4 py-2 rounded-lg text-xs font-bold">Setujui</button>
                    </div>
                </div>
            ))}
        </div>
      </section>

    </div>
  );
}
