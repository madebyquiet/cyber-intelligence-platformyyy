import { motion } from "motion/react";
import { ChevronRight, Shield, Zap, Globe } from "lucide-react";
import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="relative z-10 py-32 px-6 md:px-8 overflow-hidden">
      {/* Background Cyber Accents */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" 
             style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #10b981 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-emerald-500/20 via-emerald-500/5 to-transparent backdrop-blur-xl border border-emerald-500/20 rounded-[48px] p-12 md:p-24 text-center relative overflow-hidden"
        >
          {/* Floating Nodes */}
          <motion.div
            animate={{ y: [0, -20, 0], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute top-12 left-12 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ y: [0, 20, 0], opacity: [0.2, 0.4, 0.2] }}
            transition={{ duration: 7, repeat: Infinity }}
            className="absolute bottom-12 right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl"
          />

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono mb-8 uppercase tracking-widest">
            <Shield className="w-3 h-3" />
            Secure_Access_Initiated
          </div>

          <h2 className="text-4xl md:text-7xl font-display font-bold text-white mb-8 leading-tight">
            Ready to <br />
            <span className="text-emerald-400 drop-shadow-glow">Deploy Trust?</span>
          </h2>

          <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-12 max-w-2xl mx-auto">
            Join 2,000+ organizations securing their digital assets with our advanced protection platform. 
            Get started in minutes with our easy-to-use tools.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/get-started"
              className="flex items-center justify-center gap-2 bg-emerald-500 text-black px-12 py-5 rounded-full font-bold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20 text-lg group"
            >
              Get Started Now
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/developers"
              className="flex items-center justify-center gap-2 border border-zinc-800 text-white px-12 py-5 rounded-full font-bold hover:bg-zinc-900 transition-all text-lg"
            >
              View Documentation
            </Link>
          </div>

          {/* Bottom Stats */}
          <div className="mt-16 flex flex-wrap justify-center gap-12 text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
            <div className="flex items-center gap-2">
              <Zap className="w-3 h-3 text-emerald-500" />
              Instant_Setup
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-3 h-3 text-emerald-500" />
              Global_Protection
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-3 h-3 text-emerald-500" />
              Enterprise_Grade
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
