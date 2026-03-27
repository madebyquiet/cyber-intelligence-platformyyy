import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from "react";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState("Initializing System...");

  useEffect(() => {
    const duration = 3500; // 3.5 seconds for a premium feel
    const startTime = Date.now();

    const updateProgress = () => {
      const elapsed = Date.now() - startTime;
      const currentProgress = Math.min((elapsed / duration) * 100, 100);
      
      setProgress(currentProgress);

      // Dynamic status messages
      if (currentProgress > 80) setStatusText("System Ready. Decrypting Interface...");
      else if (currentProgress > 50) setStatusText("Verifying Security Protocols...");
      else if (currentProgress > 25) setStatusText("Scanning Infrastructure...");

      if (elapsed < duration) {
        requestAnimationFrame(updateProgress);
      } else {
        setTimeout(onComplete, 500);
      }
    };

    requestAnimationFrame(updateProgress);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-[#050a05] flex flex-col items-center justify-center overflow-hidden font-mono"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
    >
      {/* Background Grid Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#10b981 0.5px, transparent 0.5px)', backgroundSize: '30px 30px' }} />

      {/* Main Loader Container */}
      <div className="relative w-64 h-64 flex items-center justify-center">
        
        {/* Outer Rotating Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 border-2 border-dashed border-emerald-500/30 rounded-full"
        />

        {/* Middle Counter-Rotating Ring */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          className="absolute inset-4 border-2 border-dotted border-emerald-400/50 rounded-full"
        />

        {/* Inner Scanning Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute inset-10 border-t-2 border-emerald-300 rounded-full shadow-[0_0_15px_rgba(16,185,129,0.5)]"
        />

        {/* Central Pulsing Core */}
        <motion.div
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.5, 1, 0.5]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-12 h-12 bg-emerald-500 rounded-full shadow-[0_0_30px_rgba(16,185,129,0.8)] flex items-center justify-center"
        >
          <div className="w-4 h-4 bg-white rounded-full animate-pulse" />
        </motion.div>

        {/* Scanning Line Effect */}
        <motion.div
          animate={{ top: ["0%", "100%", "0%"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          className="absolute left-0 right-0 h-[1px] bg-emerald-400/20 shadow-[0_0_10px_rgba(16,185,129,0.3)] z-10"
        />
      </div>

      {/* Text Content */}
      <div className="mt-12 text-center relative z-20">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-emerald-400 text-sm tracking-[0.3em] uppercase mb-4 font-bold"
        >
          {statusText}
        </motion.div>

        <div className="w-48 h-1 bg-emerald-900/50 rounded-full overflow-hidden mx-auto">
          <motion.div 
            className="h-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-2 text-emerald-700 text-[10px] tracking-widest">
          {Math.round(progress)}% LINK_ESTABLISHED
        </div>
      </div>

      {/* Digital Noise/Glitch Accents */}
      <div className="absolute bottom-8 left-8 text-[10px] text-emerald-900/40 space-y-1 hidden md:block">
        <div>IP_ADDR: 192.168.1.104</div>
        <div>LATENCY: 12MS</div>
        <div>ENCRYPTION: AES-256</div>
      </div>
    </motion.div>
  );
}
