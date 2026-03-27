import { motion } from "motion/react";
import { ChevronRight, Shield, Terminal, Zap, Activity } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero({ onDemoClick }: { onDemoClick: () => void }) {
  return (
    <section className="relative z-10 min-h-screen flex items-center pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Side: Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono mb-8 uppercase tracking-[0.2em]">
            <Terminal className="w-3 h-3" />
            System_Status: Optimal
          </div>

          <h1 className="text-5xl md:text-8xl font-display font-bold leading-[0.9] tracking-tight mb-8 text-white">
            PROTECTING <br />
            <span className="text-emerald-400 drop-shadow-glow">DIGITAL</span> <br />
            INFRASTRUCTURE
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 leading-relaxed max-w-xl mb-12">
            The next generation of security intelligence. Protecting digital infrastructure with advanced automated protocols and AI-driven threat detection.
          </p>

          <div className="flex flex-col sm:flex-row gap-6">
            <Link
              to="/get-started"
              className="flex items-center justify-center gap-2 bg-emerald-500 text-black px-10 py-4 rounded-full font-bold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 group"
            >
              Get Started
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onDemoClick}
              className="flex items-center justify-center gap-2 border border-zinc-800 text-white px-10 py-4 rounded-full font-bold hover:bg-zinc-900 transition-all"
            >
              View Demo
            </motion.button>
          </div>

          {/* Floating Tech Badges */}
          <div className="mt-16 flex items-center gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              <Shield className="w-3 h-3" />
              ISO_27001
            </div>
            <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              <Zap className="w-3 h-3" />
              SOC2_TYPE_II
            </div>
            <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
              <Activity className="w-3 h-3" />
              GDPR_COMPLIANT
            </div>
          </div>
        </motion.div>

        {/* Right Side: Floating UI Dashboard */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 30 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative z-10 bg-[#050a05]/80 backdrop-blur-2xl border border-emerald-500/20 rounded-[40px] p-10 shadow-[0_0_100px_rgba(16,185,129,0.15)] overflow-hidden">
            {/* Scanning Grid */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" 
                 style={{ backgroundImage: 'linear-gradient(#10b981 1px, transparent 1px), linear-gradient(90deg, #10b981 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
            
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-emerald-400 text-[10px] font-mono uppercase tracking-widest">Threat_Level: Low</span>
              </div>
              <div className="text-zinc-600 text-[10px] font-mono">NODE_ID: US_EAST_01</div>
            </div>

            <div className="space-y-8">
              {[
                { label: "NETWORK_TRAFFIC", value: "842 GB/s", progress: 65 },
                { label: "THREAT_DETECTION", value: "OPTIMAL", progress: 98 },
                { label: "ENCRYPTION_STRENGTH", value: "AES-256", progress: 100 },
              ].map((item) => (
                <div key={item.label} className="space-y-3">
                  <div className="flex justify-between text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                    <span>{item.label}</span>
                    <span className="text-emerald-500">{item.value}</span>
                  </div>
                  <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${item.progress}%` }}
                      transition={{ duration: 1.5, delay: 0.5 }}
                      className="h-full bg-emerald-500 shadow-[0_0_10px_#10b981]"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-10 border-t border-zinc-900 grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <div className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest">Active_Sessions</div>
                <div className="text-2xl font-display font-bold text-white">1,284</div>
              </div>
              <div className="space-y-2">
                <div className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest">Uptime_Protocol</div>
                <div className="text-2xl font-display font-bold text-emerald-400">99.99%</div>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="absolute -top-10 -right-10 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl -z-10" />
          <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
}
