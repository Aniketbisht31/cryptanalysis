import React, { useState, useEffect } from 'react';
import { Shield, Zap, Target, Activity, Search, Lock, AlertTriangle, Cpu } from 'lucide-react';
import { motion } from 'framer-motion';
import CipherAnalyzer from './CipherAnalyzer';

const Dashboard = () => {
  const [stats, setStats] = useState({
    ciphersAnalyzed: 1284,
    vulnerabilities: 42,
    accuracy: "96.4%",
    attacksBlocked: 156
  });

  return (
    <div className="max-w-7xl mx-auto space-y-12">
      <header className="flex justify-between items-end">
        <div>
          <p className="text-cyber-blue text-[10px] font-black tracking-[0.4em] mb-3 uppercase">Neural Intelligence System</p>
          <h2 className="text-5xl font-black tracking-tighter">Cipher Analysis <span className="text-white/20">Dashboard</span></h2>
        </div>
        <div className="text-right text-[10px] text-white/30 font-mono space-y-1">
          <p>SIG-INT STATUS: <span className="text-green-500 font-bold">SCANNING</span></p>
          <p>ENGINE_ID: CRYPT-V1-X9</p>
          <p>LOCATION: RESEARCH_CORE_01</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: "Neural Patterns", value: stats.ciphersAnalyzed, icon: Search, color: "text-blue-400" },
          { label: "Structural Weaknesses", value: stats.vulnerabilities, icon: AlertTriangle, color: "text-red-400" },
          { label: "CNN Engine Confidence", value: stats.accuracy, icon: Cpu, color: "text-cyber-blue" },
          { label: "Analysis Latency", value: "14ms", icon: Activity, color: "text-cyber-gold" },
        ].map((stat, i) => (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            key={i} 
            className="glass p-6 rounded-2xl cyber-border relative overflow-hidden group hover:bg-white/[0.04] transition-all"
          >
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <stat.icon size={60} />
            </div>
            <div className="relative z-10">
              <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mb-2">{stat.label}</p>
              <h3 className={`text-3xl font-black ${stat.color}`}>{stat.value}</h3>
            </div>
            <div className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-500 bg-current opacity-20" />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <CipherAnalyzer />
        </div>
        
        <div className="space-y-8">
          <div className="glass p-8 rounded-3xl cyber-border relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyber-blue to-transparent opacity-30" />
            <h3 className="text-sm font-black tracking-widest uppercase flex items-center gap-3 mb-6">
              <Activity size={16} className="text-cyber-blue" />
              Real-time Heuristics
            </h3>
            <div className="space-y-6">
              <div className="space-y-3">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-white/50">
                  <span>Entropy Sensitivity</span>
                  <span className="text-cyber-blue">Active</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "92%" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="h-full bg-cyber-blue shadow-[0_0_10px_#00f2ffaa]" 
                  />
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-white/50">
                  <span>Pattern Recognition</span>
                  <span className="text-cyber-gold">Training</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "68%" }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="h-full bg-cyber-gold shadow-[0_0_10px_#d4af37aa]" 
                  />
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-white/50">
                  <span>XOR Leak Detection</span>
                  <span className="text-green-500">Secure</span>
                </div>
                <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "45%" }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="h-full bg-green-500 shadow-[0_0_10px_#22c55eaa]" 
                  />
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass p-8 rounded-3xl cyber-border bg-gradient-to-br from-cyber-red/10 to-transparent relative"
          >
            <div className="absolute -top-3 -right-3 bg-cyber-red text-black text-[8px] font-black px-2 py-1 rounded-sm rotate-12 shadow-lg">
              CRITICAL
            </div>
            <h3 className="text-sm font-black tracking-widest uppercase flex items-center gap-3 mb-4 text-cyber-red">
              <AlertTriangle size={18} />
              Vulnerability Log
            </h3>
            <p className="text-xs text-white/60 leading-relaxed font-medium">
              Significant <span className="text-white font-bold underline decoration-cyber-red/50">linear correlation</span> detected in "WeakCustom" stream cipher. 
              Statistical bias confirmed in bytes 0-16. Entropy drop observed: 1.4 bits below target.
            </p>
            <button className="mt-6 w-full py-2 bg-cyber-red/10 border border-cyber-red/30 rounded text-[10px] font-black tracking-widest hover:bg-cyber-red hover:text-black transition-all">
              EXECUTE MITIGATION
            </button>
          </motion.div>
          
          <div className="p-8 border border-white/5 rounded-3xl bg-cyber-dark/40 flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Server Uptime</p>
              <p className="text-xl font-mono font-bold">99.998%</p>
            </div>
            <div className="w-12 h-12 rounded-full border-2 border-white/5 border-t-cyber-blue animate-spin" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
