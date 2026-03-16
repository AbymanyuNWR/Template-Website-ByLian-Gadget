import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * ByLian Admin - Singularity Monitor
 * Focus: Full-Spectrum Observability (Phase 1: 1-15)
 */
const SingularityMonitor = () => {
  const [metrics, setMetrics] = useState({
    latency: 0,
    errorRate: 0.05,
    throughput: 5000,
    healthIdx: 98
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setMetrics(m => ({
        ...m,
        latency: (Math.random() * 50 + 10).toFixed(2),
        throughput: Math.floor(Math.random() * 2000 + 4000),
        healthIdx: Math.min(100, Math.max(90, m.healthIdx + (Math.random() - 0.5)))
      }));
    }, 1500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="p-8 space-y-6 bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 animate-pulse">
        <div className="w-3 h-3 bg-green-500 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.6)]"></div>
      </div>

      <header>
        <h3 className="text-xl font-black text-white tracking-tight uppercase">
          Singularity <span className="text-blue-500">Observability Platform</span>
        </h3>
        <p className="text-slate-500 text-xs font-mono">STEP 1-15: DECACORN GRADE MONITORING</p>
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MonitorCard label="P95 Latency" value={`${metrics.latency}ms`} sub="Budget: 150ms" />
        <MonitorCard label="Throughput" value={`${metrics.throughput} TPS`} sub="Peak: 100k" />
        <MonitorCard label="Error Rate" value={`${metrics.errorRate}%`} sub="Target: <0.1%" />
        <MonitorCard label="Health Index" value={`${metrics.healthIdx.toFixed(1)}%`} sub="Sovereign" color="text-green-400" />
      </div>

      <div className="mt-6 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
        <motion.div 
          className="h-full bg-blue-500" 
          animate={{ width: `${metrics.healthIdx}%` }} 
          transition={{ duration: 1 }}
        />
      </div>

      <footer className="mt-4 flex justify-between items-center text-[10px] font-mono text-slate-600">
        <span>LOG_STREAM: [INFO] BGP Peering initialized across 3 regions...</span>
        <span>VERSION: SINGULARITY_XV</span>
      </footer>
    </div>
  );
};

const MonitorCard = ({ label, value, sub, color = "text-white" }) => (
  <div className="p-4 bg-slate-800/50 rounded-2xl border border-white/5 backdrop-blur-sm">
    <p className="text-slate-500 text-[10px] uppercase font-bold">{label}</p>
    <h4 className={`text-2xl font-black ${color} mt-1`}>{value}</h4>
    <p className="text-slate-600 text-[9px] mt-1">{sub}</p>
  </div>
);

export default SingularityMonitor;
