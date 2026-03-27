import { motion } from "motion/react";
import { Shield, CheckCircle2, Activity, Cpu, Lock, Zap } from "lucide-react";

export default function PlatformSection() {
  const features = [
    { title: "Identity Verification", icon: <Lock className="w-5 h-5" /> },
    { title: "Behavioral Threat Analysis", icon: <Activity className="w-5 h-5" /> },
    { title: "Real-Time Risk Scoring", icon: <Zap className="w-5 h-5" /> },
    { title: "AI Threat Prevention", icon: <Shield className="w-5 h-5" /> },
  ];

  return (
    <section id="platform" className="relative min-h-screen flex items-center py-20 px-6 md:px-8">
      {/* Dark Overlay for readability */}
      <div className="absolute inset-0 bg-black/60 z-0" />

      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* Left Side: Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 leading-tight">
            Security Intelligence <br />
            <span className="text-emerald-400 shadow-emerald-500/20 drop-shadow-glow">Platform</span>
          </h2>
          
          <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-10 max-w-xl">
            A powerful platform that protects digital systems with advanced monitoring, 
            real-time threat detection, and AI-powered security tools.
          </p>

          <ul className="space-y-4">
            {features.map((feature, index) => (
              <motion.li
                key={feature.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.5 }}
                className="flex items-center gap-4 group cursor-default"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20 group-hover:border-emerald-500/40 transition-all duration-300">
                  {feature.icon}
                </div>
                <span className="text-zinc-200 font-medium tracking-wide group-hover:text-emerald-300 transition-colors">
                  {feature.title}
                </span>
                <CheckCircle2 className="w-4 h-4 text-emerald-500/40 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.li>
            ))}
          </ul>
        </motion.div>

        {/* Right Side: Cyber Dashboard UI Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative"
        >
          {/* Dashboard Card */}
          <div className="bg-[#050a05]/80 backdrop-blur-xl border border-emerald-500/30 rounded-2xl p-6 md:p-8 shadow-[0_0_50px_rgba(16,185,129,0.1)] overflow-hidden relative">
            
            {/* Animated Scanning Grid Background */}
            <div className="absolute inset-0 opacity-20 pointer-events-none" 
                 style={{ backgroundImage: 'linear-gradient(#10b981 1px, transparent 1px), linear-gradient(90deg, #10b981 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            
            {/* Header */}
            <div className="flex items-center justify-between mb-8 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
                <span className="text-emerald-400 text-xs font-mono tracking-widest uppercase">Live_Threat_Monitor</span>
              </div>
              <div className="text-zinc-500 text-[10px] font-mono">NODE_04 // ACTIVE</div>
            </div>

            {/* Main Visual: Rotating Shield & Nodes */}
            <div className="relative h-64 flex items-center justify-center mb-8">
              {/* Rotating Outer Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute w-48 h-48 border border-emerald-500/20 rounded-full"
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
                    transform: `rotate(${angle}deg) translateY(-80px)`
                  }}
                />
              ))}

              {/* Central Shield Icon */}
              <motion.div
                animate={{ rotateY: [0, 180, 360] }}
                transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                className="relative z-10 text-emerald-400"
              >
                <Shield className="w-20 h-20 drop-shadow-[0_0_15px_rgba(16,185,129,0.6)]" />
              </motion.div>

              {/* Scanning Line */}
              <motion.div
                animate={{ top: ["0%", "100%", "0%"] }}
                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                className="absolute left-0 right-0 h-[1px] bg-emerald-400/40 shadow-[0_0_15px_rgba(16,185,129,0.4)] z-20"
              />
            </div>

            {/* Bottom Stats */}
            <div className="grid grid-cols-3 gap-4 relative z-10">
              {[
                { label: "THREATS_BLOCKED", value: "1,284", color: "text-emerald-400" },
                { label: "SYSTEM_HEALTH", value: "99.9%", color: "text-emerald-400" },
                { label: "ACTIVE_NODES", value: "42", color: "text-emerald-400" }
              ].map((stat) => (
                <div key={stat.label} className="bg-black/40 border border-emerald-500/10 rounded-lg p-3 text-center">
                  <div className="text-[8px] text-zinc-500 font-mono mb-1 uppercase tracking-tighter">{stat.label}</div>
                  <div className={`text-sm font-mono font-bold ${stat.color}`}>{stat.value}</div>
                </div>
              ))}
            </div>

            {/* Digital Data Lines */}
            <div className="absolute bottom-0 left-0 right-0 h-16 opacity-20 pointer-events-none overflow-hidden">
               <motion.div 
                 animate={{ x: ["-100%", "100%"] }}
                 transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                 className="flex gap-4"
               >
                 {Array.from({ length: 10 }).map((_, i) => (
                   <div key={i} className="text-[8px] font-mono text-emerald-500 whitespace-nowrap">
                     0101101001101011010101010101010101010101
                   </div>
                 ))}
               </motion.div>
            </div>
          </div>

          {/* Decorative Floating Elements */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -right-6 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl"
          />
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -bottom-6 -left-6 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
