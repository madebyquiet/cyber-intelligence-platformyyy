import { motion } from "motion/react";
import { ShieldAlert, UserCheck, Eye, Zap, Activity, Lock } from "lucide-react";

export default function SolutionsSection() {
  const solutions = [
    { 
      title: "Account Protection", 
      icon: <ShieldAlert className="w-6 h-6" />, 
      desc: "Prevent unauthorized access with real-time anomaly detection and credential protection." 
    },
    { 
      title: "Fraud Detection", 
      icon: <Eye className="w-6 h-6" />, 
      desc: "Identify and block fraudulent activities before they impact your operations." 
    },
    { 
      title: "Bot & Abuse Prevention", 
      icon: <Zap className="w-6 h-6" />, 
      desc: "Mitigate automated attacks and malicious bot traffic with advanced detection." 
    },
    { 
      title: "Secure Authentication", 
      icon: <Lock className="w-6 h-6" />, 
      desc: "Implement secure and frictionless authentication flows for your users." 
    },
    { 
      title: "Behavioral Intelligence", 
      icon: <Activity className="w-6 h-6" />, 
      desc: "Leverage behavior patterns to distinguish between legitimate users and threats." 
    },
  ];

  return (
    <section id="solutions" className="relative py-24 px-6 md:px-8 bg-black/40 backdrop-blur-sm border-y border-emerald-500/10">
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-center lg:text-left"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
            Global Solutions
          </div>
          <h2 className="text-4xl md:text-7xl font-bold text-white mb-6 leading-[0.9] tracking-tighter">
            CYBERSECURITY <br />
            <span className="text-emerald-500 drop-shadow-glow">SOLUTIONS</span>
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium">
            Comprehensive solutions to protect digital infrastructure, user data, 
            and online platforms from modern cyber threats.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {solutions.map((solution, index) => (
            <motion.div
              key={solution.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group p-8 rounded-sm bg-emerald-500/[0.02] border border-emerald-500/10 hover:border-emerald-500/30 hover:bg-emerald-500/[0.05] transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-sm bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-6 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all duration-300 border border-emerald-500/20 shadow-[0_0_15px_rgba(16,185,129,0.1)]">
                {solution.icon}
              </div>
              
              <h3 className="text-sm font-bold uppercase tracking-widest text-white mb-4 group-hover:text-emerald-400 transition-colors">
                {solution.title}
              </h3>
              
              <p className="text-zinc-500 text-sm leading-relaxed font-medium">
                {solution.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
