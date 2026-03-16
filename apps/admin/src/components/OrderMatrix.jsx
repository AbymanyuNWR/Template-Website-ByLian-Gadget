'use client';

import { useState } from 'react';
import { Download, Search, Filter, MoreHorizontal, Eye, CheckCircle, XCircle } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * ByLian Order Management Matrix
 * Senior Architecture: High-density business reporting
 */
export default function OrderMatrix({ orders }) {
  const [search, setSearch] = useState('');

  const STATUS_MAP = {
    'menunggu_pembayaran': { label: 'Menunggu', color: 'bg-yellow-500/10 text-yellow-500' },
    'proses': { label: 'Diproses', color: 'bg-blue-500/10 text-blue-500' },
    'siap_diambil': { label: 'Siap Pickup', color: 'bg-[#D4AF37]/10 text-[#D4AF37]' },
    'selesai': { label: 'Selesai', color: 'bg-green-500/10 text-green-500' },
    'dibatalkan': { label: 'Batal', color: 'bg-red-500/10 text-red-500' },
  };

  return (
    <div className="glass-panel overflow-hidden border-white/5">
      
      {/* MATRIX TOOLBAR */}
      <div className="p-6 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white/[0.01]">
        <div className="relative flex-grow max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" size={16} />
            <input 
                type="text" 
                placeholder="Cari No. Invoice atau Nama Pelanggan..."
                className="w-full bg-white/5 border border-white/10 rounded-xl py-2 pl-12 pr-4 text-xs outline-none focus:border-[#D4AF37]/50 transition-all"
                onChange={(e) => setSearch(e.target.value)}
            />
        </div>
        <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold hover:bg-white/10">
                <Filter size={14} /> Filter Akurat
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-[#D4AF37] text-black rounded-xl text-xs font-bold hover:scale-105 transition-transform">
                <Download size={14} /> Ekspor Data (CSV)
            </button>
        </div>
      </div>

      {/* THE MATRIX TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
            <thead className="bg-white/[0.02] text-[10px] font-black uppercase tracking-widest text-text-muted border-b border-white/5">
                <tr>
                    <th className="px-6 py-4">Invoice / Tanggal</th>
                    <th className="px-6 py-4">Pelanggan</th>
                    <th className="px-6 py-4">Total (IDR)</th>
                    <th className="px-6 py-4">Cabang Asal</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4 text-center">Aksi</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-sm">
                {orders.map((order, i) => (
                    <motion.tr 
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
                        key={order.id} 
                        className="hover:bg-white/[0.02] transition-colors group"
                    >
                        <td className="px-6 py-4">
                            <div className="font-bold text-white mb-0.5">{order.invoiceId}</div>
                            <div className="text-[10px] text-text-muted uppercase">12 Maret 2026, 14:20</div>
                        </td>
                        <td className="px-6 py-4">
                            <div className="font-medium">{order.userName}</div>
                            <div className="text-[10px] text-text-muted">ID: {order.userId}</div>
                        </td>
                        <td className="px-6 py-4 font-black">
                            Rp {order.total.toLocaleString('id-ID')}
                        </td>
                        <td className="px-6 py-4">
                            <span className="text-[10px] bg-white/10 px-2 py-1 rounded-lg border border-white/10">
                                {order.branchName}
                            </span>
                        </td>
                        <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${STATUS_MAP[order.status].color}`}>
                                {STATUS_MAP[order.status].label}
                            </span>
                        </td>
                        <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                                <button className="p-2 hover:bg-[#D4AF37]/20 hover:text-[#D4AF37] rounded-lg transition-colors" title="Lihat Detail">
                                    <Eye size={16} />
                                </button>
                                <button className="p-2 hover:bg-green-500/20 hover:text-green-500 rounded-lg transition-colors" title="Selesaikan">
                                    <CheckCircle size={16} />
                                </button>
                                <button className="p-2 hover:bg-red-500/20 hover:text-red-500 rounded-lg transition-colors" title="Batalkan">
                                    <XCircle size={16} />
                                </button>
                                <button className="p-2 text-text-muted">
                                    <MoreHorizontal size={16} />
                                </button>
                            </div>
                        </td>
                    </motion.tr>
                ))}
            </tbody>
        </table>
      </div>

    </div>
  );
}
