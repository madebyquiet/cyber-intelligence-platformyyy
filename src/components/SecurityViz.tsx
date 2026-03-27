import { motion } from "motion/react";
import { Shield, Activity, Lock, Zap, Cpu, Globe } from "lucide-react";

export default function SecurityViz() {
  return (
    <section className="relative z-10 py-32 px-6 md:px-8 bg-black/40 backdrop-blur-sm overflow-hidden">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-24 items-center">
        
        {/* Left Side: Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono mb-6 uppercase tracking-widest">
            <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
            Live_Threat_Monitor
          </div>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 leading-tight">
            Real-Time <br />
            <span className="text-emerald-400 drop-shadow-glow">Threat Monitoring</span>
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-12 max-w-xl">
            Our autonomous security engine monitors billions of requests across our global edge network, 
            detecting and neutralizing threats in milliseconds.
          </p>

          <div className="grid grid-cols-2 gap-8">
            {[
              { label: "LATENCY", value: "<10ms", icon: <Zap className="w-4 h-4" /> },
              { label: "ACCURACY", value: "99.99%", icon: <Shield className="w-4 h-4" /> },
              { label: "NODES", value: "4,200+", icon: <Globe className="w-4 h-4" /> },
              { label: "THREATS", value: "2.4B+", icon: <Activity className="w-4 h-4" /> },
            ].map((item) => (
              <div key={item.label} className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-zinc-500 text-[10px] font-mono uppercase tracking-widest">
                  {item.icon}
                  {item.label}
                </div>
                <div className="text-2xl font-display font-bold text-white tracking-tight">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Side: Visualization */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          {/* Dashboard Card */}
          <div className="bg-[#050a05]/80 backdrop-blur-xl border border-emerald-500/30 rounded-3xl p-8 md:p-12 shadow-[0_0_80px_rgba(16,185,129,0.1)] overflow-hidden relative">
            
            {/* Animated Scanning Grid Background */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" 
                 style={{ backgroundImage: 'linear-gradient(#10b981 1px, transparent 1px), linear-gradient(90deg, #10b981 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            
            {/* Header */}
            <div className="flex items-center justify-between mb-12 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
                <span className="text-emerald-400 text-xs font-mono tracking-widest uppercase">SECURE_NODE_04 // ACTIVE</span>
              </div>
              <div className="text-zinc-500 text-[10px] font-mono">SYSTEM_HEALTH: 99.9%</div>
            </div>

            {/* Main Visual: Rotating Shield & Nodes */}
            <div className="relative h-80 flex items-center justify-center mb-12">
              {/* Rotating Outer Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute w-64 h-64 border border-emerald-500/20 rounded-full"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute w-48 h-48 border border-emerald-500/10 rounded-full"
              />
              
              {/* Pulsing Nodes */}
              {[0, 72, 144, 216, 288].map((angle, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.7, 0.3]
                  }}
                  transition={{ duration: 2 + i, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute w-2 h-2 bg-emerald-400 rounded-full shadow-[0_0_10px_#10b981]"
                  style={{
                    transform: `rotate(${angle}deg) translateY(-100px)`
                  }}
                />
              ))}

              {/* Central Shield Icon */}
              <motion.div
                animate={{ rotateY: [0, 180, 360] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="relative z-10 text-emerald-400"
              >
                <Shield className="w-24 h-24 drop-shadow-[0_0_20px_rgba(16,185,129,0.6)]" />
              </motion.div>

              {/* Scanning Line */}
              <motion.div
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-[1px] bg-emerald-400/40 shadow-[0_0_15px_rgba(16,185,129,0.4)] z-20"
              />
            </div>

            {/* Bottom Stats */}
            <div className="flex flex-col gap-4 relative z-10">
              <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                <span>Threat_Analysis_Stream</span>
                <span className="text-emerald-500">99.9%_SECURE</span>
              </div>
              <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                <motion.div 
                  animate={{ width: ["0%", "100%", "0%"] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  className="h-full bg-emerald-500 shadow-[0_0_10px_#10b981]"
                />
              </div>
            </div>
          </div>

          {/* Decorative Floating Elements */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-12 -left-12 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
