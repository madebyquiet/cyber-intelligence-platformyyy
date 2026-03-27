import { motion } from "motion/react";
import { Shield, Lock, Zap, Activity, Cpu, Globe } from "lucide-react";

const features = [
  {
    title: "Identity Intelligence",
    desc: "Advanced biometric and behavioral analysis to verify every identity in real-time.",
    icon: <UserCheck className="w-6 h-6" />,
  },
  {
    title: "Real-Time Threat Detection",
    desc: "AI-driven monitoring that identifies and neutralizes threats before they can execute.",
    icon: <Zap className="w-6 h-6" />,
  },
  {
    title: "Behavioral Analytics",
    desc: "Deep learning models that analyze user behavior to detect anomalies and insider threats.",
    icon: <Activity className="w-6 h-6" />,
  },
  {
    title: "AI Risk Scoring",
    desc: "Dynamic risk assessment for every transaction and request across your infrastructure.",
    icon: <Cpu className="w-6 h-6" />,
  },
  {
    title: "Zero-Trust Architecture",
    desc: "Strict verification for every user and device, regardless of location or network.",
    icon: <Shield className="w-6 h-6" />,
  },
  {
    title: "Global Edge Network",
    desc: "Distributed security nodes providing low-latency protection for global operations.",
    icon: <Globe className="w-6 h-6" />,
  },
];

import { UserCheck } from "lucide-react";

export default function PlatformOverview() {
  return (
    <section id="platform" className="relative z-10 py-32 px-6 md:px-8 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-24"
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            The Next Generation <br />
            <span className="text-emerald-400 drop-shadow-glow">Security Intelligence</span>
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
            A unified platform designed to protect modern digital infrastructure with 
            autonomous security protocols and real-time intelligence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative p-8 rounded-3xl bg-[#050a05]/40 border border-emerald-500/10 hover:border-emerald-500/40 hover:shadow-[0_0_40px_rgba(16,185,129,0.1)] transition-all duration-500"
            >
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-8 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-emerald-300 transition-colors">
                {feature.title}
              </h3>
              <p className="text-zinc-500 text-sm leading-relaxed mb-6">
                {feature.desc}
              </p>
              <div className="flex items-center gap-2 text-emerald-500/40 text-[10px] font-mono uppercase tracking-widest">
                <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                Active_Protocol
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
