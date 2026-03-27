import { motion } from "motion/react";

const stats = [
  { label: "THREATS_BLOCKED", value: "2.4B+", suffix: "" },
  { label: "GLOBAL_PROTECTION", value: "99.9", suffix: "%" },
  { label: "PLATFORM_UPTIME", value: "99.99", suffix: "%" },
  { label: "SECURE_NODES", value: "4,200", suffix: "+" },
];

export default function Stats() {
  return (
    <section className="relative z-10 py-20 border-y border-emerald-500/10 bg-black/40 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="text-center lg:text-left"
            >
              <div className="text-[10px] font-mono text-emerald-500/60 uppercase tracking-[0.3em] mb-3">
                {stat.label}
              </div>
              <div className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
                <span className="text-emerald-400 drop-shadow-glow">{stat.value}</span>
                <span className="text-zinc-500">{stat.suffix}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
