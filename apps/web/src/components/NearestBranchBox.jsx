'use client';

import { useState, useEffect } from 'react';
import { MapPin, Navigation, ChevronRight, AlertCircle } from 'lucide-react';
import apiClient from '../lib/api';

/**
 * ByLian Nearest Branch Discovery
 * Senior UI Logic: Auto-pairing geolocation service
 */
export default function NearestBranchBox() {
  const [location, setLocation] = useState(null);
  const [nearest, setNearest] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const findNearest = async (coords) => {
    setLoading(true);
    try {
      const res = await apiClient.get(`/branches/nearest?lng=${coords.longitude}&lat=${coords.latitude}`);
      if (res.data.data.branches.length > 0) {
        setNearest(res.data.data.branches[0]);
      }
    } catch (err) {
      setError('Gagal mendeteksi cabang terdekat.');
    } finally {
      setLoading(false);
    }
  };

  const handleLocate = () => {
    if (!navigator.geolocation) {
      setError('Browser Anda tidak mendukung geolokasi.');
      return;
    }

    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation(pos.coords);
        findNearest(pos.coords);
      },
      (err) => {
        setError('Akses lokasi ditolak. Gunakan filter kota secara manual.');
        setLoading(false);
      }
    );
  };

  return (
    <div className="glass-panel p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-bold flex items-center gap-2">
            <MapPin size={18} className="text-[#D4AF37]" />
            Cabang Terdekat Kamu
        </h3>
        {!location && !loading && (
            <button 
                onClick={handleLocate}
                className="text-[10px] bg-white/5 px-3 py-1 rounded-full font-bold flex items-center gap-1 hover:bg-[#D4AF37] hover:text-black transition-all"
            >
                <Navigation size={10} /> DETEKSI LOKASI
            </button>
        )}
      </div>

      {loading ? (
        <div className="h-20 bg-white/5 animate-pulse rounded-2xl" />
      ) : nearest ? (
        <div className="bg-[#D4AF37]/5 border border-[#D4AF37]/20 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[10px] font-black text-[#D4AF37] uppercase tracking-tighter">Lokasi Optimal Pickup</p>
              <h4 className="font-bold">{nearest.name}</h4>
            </div>
            <div className="text-right">
                <span className="text-[9px] bg-green-500/20 text-green-500 px-2 py-0.5 rounded-full font-bold">BUKA</span>
            </div>
          </div>
          <p className="text-xs text-text-muted line-clamp-1">{nearest.address}</p>
          <button className="w-full bg-white text-black py-2 rounded-xl text-xs font-black flex items-center justify-center gap-1 hover:bg-[#D4AF37] transition-all">
            Lihat Stok di Sini <ChevronRight size={14} />
          </button>
        </div>
      ) : error ? (
        <div className="flex items-center gap-2 text-xs text-red-400 bg-red-500/5 p-3 rounded-xl">
            <AlertCircle size={14} /> {error}
        </div>
      ) : (
        <p className="text-xs text-text-muted">Klik deteksi lokasi untuk menemukan titik pickup ByLian terdekat di kotamu.</p>
      )}
    </div>
  );
}
