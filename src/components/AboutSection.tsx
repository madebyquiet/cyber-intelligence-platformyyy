import { motion } from "motion/react";
import { Shield, Target, Users, Award, CheckCircle2, Globe } from "lucide-react";

export default function AboutSection() {
  const coreValues = [
    {
      title: "Privacy First",
      icon: <Shield className="w-6 h-6" />,
      desc: "We believe security should never come at the cost of user privacy. Our zero-knowledge architecture ensures data remains protected."
    },
    {
      title: "Global Resilience",
      icon: <Globe className="w-6 h-6" />,
      desc: "Our infrastructure is distributed across 40+ global nodes, providing low-latency protection for users everywhere."
    },
    {
      title: "Innovation Driven",
      icon: <Target className="w-6 h-6" />,
      desc: "We continuously evolve our AI models to stay ahead of the most sophisticated cyber threats in real-time."
    }
  ];

  const certifications = [
    "SOC 2 Type II Certified",
    "ISO/IEC 27001",
    "GDPR Compliant",
    "HIPAA Ready"
  ];

  return (
    <section id="about" className="relative py-24 px-6 md:px-8 bg-black/40 backdrop-blur-sm border-y border-emerald-500/10">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-8">
              Our Mission
            </div>
            <h2 className="text-4xl md:text-7xl font-bold text-white mb-8 leading-[0.9] tracking-tighter">
              SECURING THE <br />
              <span className="text-emerald-500 drop-shadow-glow">DIGITAL FUTURE</span>
            </h2>
            <p className="text-zinc-400 text-lg leading-relaxed mb-8 font-medium">
              A leading cybersecurity platform designed to protect digital environments 
              and data with cutting-edge technology. Our mission is to provide 
              accessible and powerful security tools that empower organizations 
              to protect their digital assets and user privacy.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <div className="text-4xl font-bold text-white mb-1 tracking-tighter">500M+</div>
                <div className="text-emerald-500/60 text-[10px] uppercase tracking-widest font-bold">Verifications / Day</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-white mb-1 tracking-tighter">99.99%</div>
                <div className="text-emerald-500/60 text-[10px] uppercase tracking-widest font-bold">Uptime SLA</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-emerald-500/10 blur-3xl rounded-full opacity-20" />
            <div className="aspect-video rounded-sm overflow-hidden border border-emerald-500/20 bg-black/60 flex items-center justify-center relative backdrop-blur-xl">
               <Shield className="w-24 h-24 text-emerald-500/20 animate-pulse" />
            </div>
            
            {/* Accolades Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-6 -right-6 p-6 rounded-sm bg-black/90 border border-emerald-500/30 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-sm bg-emerald-500/10 flex items-center justify-center text-emerald-500 border border-emerald-500/20">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-white font-bold uppercase tracking-widest text-[10px]">Cybersecurity Excellence</div>
                  <div className="text-emerald-500 text-[10px] font-mono font-bold uppercase tracking-widest">Winner 2026</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Core Values Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {coreValues.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 rounded-sm bg-emerald-500/[0.02] border border-emerald-500/10 hover:border-emerald-500/30 hover:bg-emerald-500/[0.05] transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-sm bg-emerald-500/10 flex items-center justify-center text-emerald-500 mb-6 border border-emerald-500/20">
                {value.icon}
              </div>
              <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-4 group-hover:text-emerald-400 transition-colors">{value.title}</h3>
              <p className="text-zinc-500 text-xs leading-relaxed font-medium">{value.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Certifications Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="pt-12 border-t border-emerald-500/10 flex flex-wrap items-center justify-center gap-x-12 gap-y-6"
        >
          <span className="text-zinc-600 font-bold text-[10px] uppercase tracking-[0.2em]">Compliance Standards</span>
          {certifications.map((cert) => (
            <div key={cert} className="flex items-center gap-2 text-zinc-500">
              <CheckCircle2 className="w-4 h-4 text-emerald-500/40" />
              <span className="text-[10px] font-bold uppercase tracking-widest">{cert}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
