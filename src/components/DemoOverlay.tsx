import { motion, AnimatePresence } from "motion/react";
import { X, Shield, Activity, Globe, Zap, Terminal, Lock, Cpu, Database, Wifi } from "lucide-react";
import { useState, useEffect } from "react";

interface DemoOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DemoOverlay({ isOpen, onClose }: DemoOverlayProps) {
  const [scanProgress, setScanProgress] = useState(0);
  const [activeThreats, setActiveThreats] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    if (isOpen) {
      // Reset and start animations
      setScanProgress(0);
      setActiveThreats(0);
      setLogs(["Initializing platform...", "Establishing encrypted tunnel...", "Scanning global nodes..."]);

      const interval = setInterval(() => {
        setScanProgress(prev => (prev < 100 ? prev + 1 : 100));
        if (Math.random() > 0.8) {
          setActiveThreats(prev => Math.min(prev + 1, 12));
          const newLog = `THREAT_DETECTED: Node_${Math.floor(Math.random() * 1000)} - Mitigating...`;
          setLogs(prev => [newLog, ...prev.slice(0, 5)]);
        }
      }, 100);

      return () => clearInterval(interval);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8"
        >
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-md" 
            onClick={onClose}
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-6xl h-full max-h-[800px] bg-[#050a05] border border-emerald-500/30 rounded-[32px] overflow-hidden flex flex-col shadow-[0_0_100px_rgba(16,185,129,0.15)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 py-6 border-b border-emerald-500/10 bg-black/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-500/20 rounded-xl flex items-center justify-center border border-emerald-500/40">
                  <Shield className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold text-white">PLATFORM_DEMO</h2>
                  <div className="flex items-center gap-2 text-[10px] font-mono text-emerald-500/60 uppercase tracking-widest">
                    <Activity className="w-3 h-3 animate-pulse" />
                    Live_System_Simulation
                  </div>
                </div>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-emerald-500/10 rounded-full transition-colors text-zinc-500 hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Dashboard Content */}
            <div className="flex-1 overflow-y-auto p-6 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Left Column: Stats & Scanning */}
              <div className="space-y-6">
                <div className="bg-black/40 border border-emerald-500/10 rounded-2xl p-6">
                  <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Cpu className="w-3 h-3" />
                    Core_Processing
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-xs font-mono mb-2">
                        <span className="text-zinc-400">Global_Scan_Progress</span>
                        <span className="text-emerald-400">{scanProgress}%</span>
                      </div>
                      <div className="h-1.5 bg-zinc-900 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
                          animate={{ width: `${scanProgress}%` }}
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-3">
                        <div className="text-[10px] text-zinc-500 uppercase mb-1">Threats</div>
                        <div className="text-xl font-display font-bold text-red-500">{activeThreats}</div>
                      </div>
                      <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-xl p-3">
                        <div className="text-[10px] text-zinc-500 uppercase mb-1">Latency</div>
                        <div className="text-xl font-display font-bold text-emerald-400">12ms</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-black/40 border border-emerald-500/10 rounded-2xl p-6 flex-1">
                  <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <Terminal className="w-3 h-3" />
                    System_Logs
                  </h3>
                  <div className="font-mono text-[10px] space-y-2">
                    {logs.map((log, i) => (
                      <div key={i} className={`${log.includes('THREAT') ? 'text-red-400' : 'text-emerald-500/70'}`}>
                        <span className="opacity-50">[{new Date().toLocaleTimeString()}]</span> {log}
                      </div>
                    ))}
                    <div className="animate-pulse text-emerald-400">_</div>
                  </div>
                </div>
              </div>

              {/* Center Column: Network Visualization */}
              <div className="lg:col-span-2 bg-black/40 border border-emerald-500/10 rounded-2xl p-6 relative overflow-hidden flex flex-col">
                <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Globe className="w-3 h-3" />
                  Network_Topology
                </h3>
                
                <div className="flex-1 relative flex items-center justify-center">
                  {/* Simulated Network Grid */}
                  <div className="absolute inset-0 opacity-10" 
                       style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #10b981 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                  
                  {/* Central Node */}
                  <motion.div 
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="relative z-10 w-24 h-24 bg-emerald-500/20 rounded-full border border-emerald-500/50 flex items-center justify-center shadow-[0_0_30px_rgba(16,185,129,0.2)]"
                  >
                    <Lock className="w-10 h-10 text-emerald-400" />
                    
                    {/* Orbiting Nodes */}
                    {[0, 72, 144, 216, 288].map((angle, i) => (
                      <motion.div
                        key={i}
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10 + i * 2, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-0 pointer-events-none"
                      >
                        <div 
                          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-12 w-4 h-4 bg-emerald-500/40 rounded-full border border-emerald-500/60"
                          style={{ transform: `rotate(${angle}deg)` }}
                        >
                          <div className="absolute inset-0 animate-ping bg-emerald-400 rounded-full opacity-20" />
                        </div>
                      </motion.div>
                    ))}
                  </motion.div>

                  {/* Data Flow Lines (SVG) */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-20">
                    <motion.circle 
                      cx="50%" cy="50%" r="120" 
                      fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="5,5"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    />
                  </svg>
                </div>

                {/* Bottom Controls */}
                <div className="mt-6 grid grid-cols-3 gap-4">
                  <button className="flex flex-col items-center gap-2 p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl hover:bg-emerald-500/10 transition-colors group">
                    <Wifi className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">Nodes</span>
                  </button>
                  <button className="flex flex-col items-center gap-2 p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl hover:bg-emerald-500/10 transition-colors group">
                    <Database className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">Storage</span>
                  </button>
                  <button className="flex flex-col items-center gap-2 p-3 bg-emerald-500/5 border border-emerald-500/10 rounded-xl hover:bg-emerald-500/10 transition-colors group">
                    <Zap className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
                    <span className="text-[10px] font-mono text-zinc-500 uppercase">Optimize</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-8 py-4 border-t border-emerald-500/10 bg-black/50 flex items-center justify-between text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
              <div className="flex items-center gap-4">
                <span>Status: <span className="text-emerald-500">Operational</span></span>
                <span>Uptime: 99.999%</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                Live_Connection_Active
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
