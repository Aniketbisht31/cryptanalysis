import React, { useState } from 'react';
import { Play, Activity, BarChart3, Binary, Lock, RefreshCw, Cpu, Database } from 'lucide-react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, AreaChart, Area } from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

const API_BASE = "http://localhost:8000/api";

const CipherAnalyzer = () => {
  const [plaintext, setPlaintext] = useState("CONFIDENTIAL-PROJECT-ALPHA-STRIKE-7729");
  const [cipherType, setCipherType] = useState("WeakCustom");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);

  const runAnalysis = async () => {
    setLoading(true);
    try {
      const encRes = await axios.post(`${API_BASE}/encrypt`, { plaintext, cipher_type: cipherType });
      const anaRes = await axios.post(`${API_BASE}/analyze`, { ciphertext_hex: encRes.data.ciphertext_hex });
      
      setResults({
        ciphertext: encRes.data.ciphertext_hex,
        ...anaRes.data
      });
    } catch (e) {
      console.error(e);
      alert("Analysis failed. Backend unreachable.");
    }
    setLoading(false);
  };

  const chartData = results?.byte_frequency 
    ? results.byte_frequency.map((v, i) => ({ byte: i, freq: v }))
    : [];

  const probData = results?.prediction_probabilities
    ? Object.entries(results.prediction_probabilities).map(([name, value]) => ({ name, value }))
    : [];

  return (
    <div className="space-y-8">
      <div className="glass p-10 rounded-[2.5rem] cyber-border bg-cyber-dark/60 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-10 opacity-[0.02] pointer-events-none">
          <Database size={200} />
        </div>
        
        <div className="flex flex-col md:flex-row gap-6 items-end mb-10 relative z-10">
          <div className="flex-1 space-y-3">
            <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] flex items-center gap-2">
              <Binary size={14} className="text-cyber-blue" />
              Source Material Input
            </label>
            <input 
              value={plaintext}
              onChange={(e) => setPlaintext(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyber-blue transition-all font-mono text-sm placeholder:text-white/10 shadow-inner"
              placeholder="Enter secure message..."
            />
          </div>
          <div className="w-full md:w-56 space-y-3">
            <label className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] flex items-center gap-2">
              <Lock size={14} className="text-cyber-blue" />
              Algorithm
            </label>
            <select 
              value={cipherType}
              onChange={(e) => setCipherType(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:outline-none focus:border-cyber-blue transition-all appearance-none cursor-pointer text-sm font-bold tracking-wider"
            >
              <option value="AES">AES-256-CBC</option>
              <option value="RC4">RC4-Legacy</option>
              <option value="WeakCustom">WeakCustom-V1</option>
            </select>
          </div>
          <button 
            onClick={runAnalysis}
            disabled={loading}
            className="w-full md:w-auto bg-cyber-blue text-black h-[60px] px-10 rounded-2xl font-black tracking-widest flex items-center justify-center gap-3 hover:bg-white hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 shadow-[0_0_30px_#00f2ff44]"
          >
            {loading ? <RefreshCw className="animate-spin" size={20} /> : <Play size={20} fill="currentColor" />}
            RUN ANALYSIS
          </button>
        </div>

        <AnimatePresence mode="wait">
          {results ? (
            <motion.div 
              key="results"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-10"
            >
              <div className="space-y-6">
                <div className="p-6 bg-black/60 rounded-3xl border border-white/5 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-white/30 uppercase font-black tracking-widest flex items-center gap-2">
                      <Binary size={14} className="text-cyber-blue" /> Output Bitstream
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-cyber-blue/10 text-cyber-blue text-[8px] font-black uppercase">
                      {results.ciphertext.length / 2} bytes
                    </span>
                  </div>
                  <div className="font-mono text-[11px] leading-relaxed break-all text-cyber-blue/60 bg-cyber-blue/[0.02] p-5 rounded-2xl border border-cyber-blue/10 h-32 overflow-y-auto custom-scrollbar">
                    {results.ciphertext}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="p-6 bg-black/60 rounded-3xl border border-white/5 hover:border-cyber-blue/30 transition-colors">
                    <p className="text-[10px] text-white/30 uppercase font-black tracking-widest mb-2">Entropy Index</p>
                    <div className="flex items-baseline gap-2">
                      <p className="text-3xl font-black tracking-tighter">{results.entropy.toFixed(4)}</p>
                      <span className="text-[10px] text-white/20 font-mono">/ 8.0</span>
                    </div>
                  </div>
                  <div className="p-6 bg-black/60 rounded-3xl border border-white/5 hover:border-cyber-blue/30 transition-colors">
                    <p className="text-[10px] text-white/30 uppercase font-black tracking-widest mb-2">ML Classification</p>
                    <p className={`text-xl font-black tracking-tighter ${results.predicted_cipher === cipherType ? 'text-green-400' : 'text-red-400'}`}>
                      {results.predicted_cipher}
                    </p>
                    <div className="flex items-center gap-1 mt-1 opacity-40">
                      <Cpu size={10} />
                      <span className="text-[8px] font-black uppercase tracking-tighter">{results.is_trained ? 'Deep CNN Engine' : 'Heuristic Scan'}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="h-full glass rounded-3xl p-8 border border-white/5 relative">
                  <p className="text-[10px] text-white/40 uppercase font-black tracking-[0.3em] mb-8 flex items-center gap-3">
                    <Activity size={16} className="text-cyber-blue" />
                    Neural Confidence Metrics
                  </p>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={probData} layout="vertical" margin={{ left: 10, right: 30 }}>
                        <XAxis type="number" hide domain={[0, 1]} />
                        <YAxis dataKey="name" type="category" width={100} tick={{ fontSize: 10, fill: '#666', fontWeight: 800, textTransform: 'uppercase' }} />
                        <Tooltip 
                          cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                          contentStyle={{ background: '#050505', border: '1px solid #222', borderRadius: '12px', fontSize: '10px' }}
                          itemStyle={{ color: '#00f2ff', fontWeight: 800 }}
                        />
                        <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={20}>
                          {probData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.name === results.predicted_cipher ? '#00f2ff' : '#111'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="h-96 flex flex-col items-center justify-center border-2 border-dashed border-white/5 rounded-3xl text-white/10 gap-4">
              <Activity size={48} className="animate-pulse" />
              <p className="text-xs font-black tracking-[0.5em] uppercase">Awaiting Signal Input</p>
            </div>
          )}
        </AnimatePresence>
      </div>
      
      {results && (
         <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass p-10 rounded-[2.5rem] cyber-border bg-cyber-dark/60"
         >
           <div className="flex justify-between items-center mb-8">
             <p className="text-[10px] text-white/40 uppercase font-black tracking-[0.3em] flex items-center gap-3">
               <BarChart3 size={16} className="text-cyber-blue" /> 
               Spectral Frequency Analysis
             </p>
             <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyber-blue" />
                  <span className="text-[8px] font-black uppercase text-white/40">Power Density</span>
                </div>
             </div>
           </div>
           <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
               <AreaChart data={chartData}>
                 <defs>
                   <linearGradient id="colorFreq" x1="0" y1="0" x2="0" y2="1">
                     <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.3}/>
                     <stop offset="95%" stopColor="#00f2ff" stopOpacity={0}/>
                   </linearGradient>
                 </defs>
                 <XAxis dataKey="byte" hide />
                 <YAxis hide />
                 <Tooltip 
                   contentStyle={{ background: '#050505', border: '1px solid #222', borderRadius: '12px', fontSize: '10px' }}
                   labelStyle={{ color: '#888' }}
                 />
                 <Area type="monotone" dataKey="freq" stroke="#00f2ff" strokeWidth={2} fillOpacity={1} fill="url(#colorFreq)" />
               </AreaChart>
             </ResponsiveContainer>
           </div>
           <div className="mt-6 flex justify-between text-[8px] font-black text-white/20 uppercase tracking-[0.5em]">
              <span>0x00</span>
              <span>0x7F</span>
              <span>0xFF</span>
           </div>
         </motion.div>
      )}
    </div>
  );
};

export default CipherAnalyzer;
