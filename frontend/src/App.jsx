import React from 'react';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <div className="min-h-screen bg-cyber-black text-white selection:bg-cyber-blue selection:text-black font-sans">
      <nav className="h-16 border-b border-white/5 flex items-center px-8 bg-cyber-dark/50 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-cyber-blue rounded-sm rotate-45 flex items-center justify-center shadow-[0_0_15px_#00f2ff44]">
            <span className="text-black font-bold -rotate-45 text-lg">C</span>
          </div>
          <h1 className="text-xl font-bold tracking-tighter uppercase">
            Cryptanalysis <span className="text-cyber-blue">Pro</span>
          </h1>
        </div>
        <div className="ml-auto flex gap-6 text-[10px] font-bold tracking-widest text-white/40">
          <button className="hover:text-cyber-blue transition-colors">DASHBOARD</button>
          <button className="hover:text-cyber-blue transition-colors">MODEL TRAINING</button>
          <button className="hover:text-cyber-blue transition-colors">ATTACK SIM</button>
          <div className="h-4 w-[1px] bg-white/10 my-auto" />
          <span className="text-cyber-gold px-2 py-1 border border-cyber-gold/20 bg-cyber-gold/5 rounded">DEFENSE RESEARCH PROTOTYPE</span>
        </div>
      </nav>
      <main className="p-8">
        <Dashboard />
      </main>
      <footer className="p-8 border-t border-white/5 text-center text-[10px] text-white/20 tracking-widest uppercase">
        Project Alpha-Shield // AI-Powered Cryptographic Analysis Engine // (C) 2024
      </footer>
    </div>
  );
}

export default App;
