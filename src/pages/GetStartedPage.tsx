import { motion } from "motion/react";
import { Shield, Zap, Globe, CheckCircle2, ArrowRight, Terminal, User, Mail, Building, ChevronRight } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function GetStartedPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    plan: "developer"
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    console.log("Onboarding data:", formData);
  };

  const benefits = [
    {
      title: "Zero-Trust Architecture",
      desc: "Verify every request, every time, without latency.",
      icon: <Shield className="w-5 h-5 text-emerald-400" />
    },
    {
      title: "Real-Time Intelligence",
      desc: "AI-driven threat detection that evolves with the landscape.",
      icon: <Zap className="w-5 h-5 text-emerald-400" />
    },
    {
      title: "Global Edge Network",
      desc: "Deploy security nodes closer to your users worldwide.",
      icon: <Globe className="w-5 h-5 text-emerald-400" />
    }
  ];

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center px-6 relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
          <video autoPlay loop muted playsInline className="w-full h-full object-cover">
            <source src="/172655-847860558.mp4" type="video/mp4" />
          </video>
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-[#050a05]/90 backdrop-blur-xl border border-emerald-500/30 rounded-3xl p-10 text-center relative z-10 shadow-[0_0_50px_rgba(16,185,129,0.2)]"
        >
          <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/40">
            <CheckCircle2 className="w-10 h-10 text-emerald-400" />
          </div>
          <h2 className="text-3xl font-display font-bold text-white mb-4">Access Granted</h2>
          <p className="text-zinc-400 mb-8 leading-relaxed">
            Your request has been processed. Our security team will review your application and send the activation keys to <span className="text-emerald-400 font-mono">{formData.email}</span> within 24 hours.
          </p>
          <Link 
            to="/" 
            className="inline-flex items-center justify-center gap-2 w-full py-4 bg-emerald-500 text-black font-bold rounded-2xl hover:bg-emerald-400 transition-all"
          >
            Return to Command Center
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col lg:flex-row">
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <video autoPlay loop muted playsInline className="w-full h-full object-cover">
          <source src="/172655-847860558.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
      </div>

      {/* Left Side: Value Proposition */}
      <div className="flex-1 relative z-10 flex flex-col justify-center px-8 md:px-16 lg:px-24 py-20">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-xl"
        >
          <Link to="/" className="inline-flex items-center gap-2 text-2xl font-display font-bold text-white tracking-widest mb-12">
            {/* Logo Removed */}
          </Link>
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono mb-6 uppercase tracking-widest">
            <Terminal className="w-3 h-3" />
            Onboarding_Sequence_Initiated
          </div>

          <h1 className="text-4xl md:text-6xl font-display font-bold leading-tight mb-8">
            Deploy the <br />
            <span className="text-emerald-400 drop-shadow-glow">Next Generation</span> <br />
            of Trust.
          </h1>

          <p className="text-zinc-400 text-lg mb-12 leading-relaxed">
            Join 2,000+ organizations securing their digital assets with our advanced protection platform. 
            Get started in minutes with our easy-to-use tools.
          </p>

          <div className="space-y-8">
            {benefits.map((benefit, i) => (
              <motion.div 
                key={benefit.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + (i * 0.1) }}
                className="flex gap-4"
              >
                <div className="flex-none w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
                  {benefit.icon}
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">{benefit.title}</h3>
                  <p className="text-zinc-500 text-sm">{benefit.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Right Side: Registration Form */}
      <div className="flex-1 relative z-10 flex items-center justify-center px-6 py-20 bg-black/40 backdrop-blur-sm lg:bg-transparent">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full max-w-lg bg-[#050a05]/80 backdrop-blur-2xl border border-emerald-500/20 rounded-[32px] p-8 md:p-12 shadow-[0_0_80px_rgba(16,185,129,0.1)]"
        >
          <div className="mb-10">
            <h2 className="text-2xl font-display font-bold text-white mb-2">Create Your Account</h2>
            <p className="text-zinc-500 text-sm">Start your 14-day full-access trial.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest ml-1">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-emerald-400 transition-colors" />
                  <input 
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="John Doe"
                    className="w-full bg-black/50 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-zinc-800 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest ml-1">Work Email</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-emerald-400 transition-colors" />
                  <input 
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="john@company.ai"
                    className="w-full bg-black/50 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-zinc-800 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest ml-1">Company Name</label>
              <div className="relative group">
                <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-600 group-focus-within:text-emerald-400 transition-colors" />
                <input 
                  required
                  type="text"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                  placeholder="Acme Corp"
                  className="w-full bg-black/50 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-zinc-800 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest ml-1">Select Tier</label>
              <div className="grid grid-cols-2 gap-4">
                {['Developer', 'Enterprise'].map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setFormData({...formData, plan: tier.toLowerCase()})}
                    className={`py-3 px-4 rounded-xl border text-sm font-medium transition-all ${
                      formData.plan === tier.toLowerCase() 
                        ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.1)]' 
                        : 'bg-black/40 border-zinc-800 text-zinc-500 hover:border-zinc-700'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4">
              <motion.button
                whileHover={{ scale: 1.02, boxShadow: "0 0 20px rgba(16,185,129,0.2)" }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-4 bg-gradient-to-br from-emerald-500 to-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-500/20 hover:brightness-110 transition-all flex items-center justify-center gap-2 group"
              >
                Initialize Account
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </motion.button>
            </div>

            <p className="text-[10px] text-zinc-600 text-center leading-relaxed">
              By initializing, you agree to our <a href="#" className="text-zinc-400 hover:text-emerald-400 underline underline-offset-4">Terms of Service</a> and <a href="#" className="text-zinc-400 hover:text-emerald-400 underline underline-offset-4">Privacy Protocol</a>.
            </p>
          </form>

          <div className="mt-8 pt-8 border-t border-zinc-900 flex items-center justify-between">
            <span className="text-zinc-500 text-xs">Already have an account?</span>
            <Link to="/login" className="text-emerald-500 hover:text-emerald-400 text-xs font-bold flex items-center gap-1 group">
              Login
              <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
