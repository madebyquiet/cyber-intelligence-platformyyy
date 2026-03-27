import { motion } from "motion/react";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";
import DemoOverlay from "../components/DemoOverlay";

export default function HomePage() {
  const [isDemoOpen, setIsDemoOpen] = useState(false);

  return (
    <>
      <DemoOverlay isOpen={isDemoOpen} onClose={() => setIsDemoOpen(false)} />
      <main className="relative z-10 min-h-[85vh] flex items-center max-w-7xl mx-auto px-6 md:px-8 py-20 w-full overflow-hidden">
        {/* Hero Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl relative z-10"
        >
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-8"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            System Status: Operational
          </motion.div>

          <h1 className="text-5xl sm:text-7xl md:text-9xl font-bold leading-[0.9] tracking-tighter mb-8 text-white">
            SECURE
            <br />
            <span className="text-emerald-500 drop-shadow-glow">INTELLIGENCE</span>
            <br />
            PROTOCOLS
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-zinc-400 leading-relaxed max-w-2xl mb-12 font-medium">
            Next-generation cybersecurity platform protecting digital infrastructure with advanced real-time threat detection and AI-powered automated defense.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <Link
              to="/get-started"
              className="flex items-center justify-center gap-3 bg-emerald-600 text-black px-10 py-5 rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-emerald-500 transition-all duration-300 w-full sm:w-auto drop-shadow-glow active:scale-95"
            >
              Initialize System
              <ChevronRight className="w-4 h-4" />
            </Link>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsDemoOpen(true)}
              className="flex items-center justify-center gap-3 border border-emerald-500/30 text-emerald-500 px-10 py-5 rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-emerald-500/10 transition-all duration-300 w-full sm:w-auto backdrop-blur-sm"
            >
              View Protocol Demo
            </motion.button>
          </div>
        </motion.div>

        {/* Decorative elements for desktop */}
        <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-1/2 opacity-20 pointer-events-none">
          <div className="text-[200px] font-bold text-emerald-500/10 select-none leading-none tracking-tighter rotate-90">
            010101
          </div>
        </div>
      </main>
    </>
  );
}
