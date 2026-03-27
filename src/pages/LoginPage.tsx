import { motion } from "motion/react";
import { Shield, Lock, User, ArrowRight, Terminal } from "lucide-react";
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    // Mock login
    console.log("Logging in with:", email, password);
    setError("");
    alert("Login attempt recorded in system logs.");
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center px-6 py-12 relative overflow-hidden">
      {/* Background Cyber Accents */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full" 
             style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #10b981 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
      </div>

      {/* Floating Tech Nodes */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 5, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"
      />
      <motion.div
        animate={{ 
          y: [0, 20, 0],
          opacity: [0.2, 0.4, 0.2]
        }}
        transition={{ duration: 7, repeat: Infinity }}
        className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl"
      />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Logo / Header */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-flex items-center gap-2 text-2xl font-display font-bold text-white tracking-widest mb-4">
            {/* Logo Removed */}
          </Link>
          <div className="flex items-center justify-center gap-2 text-zinc-500 font-mono text-xs uppercase tracking-[0.3em]">
            <Terminal className="w-3 h-3" />
            System_Authentication
          </div>
        </div>

        {/* Login Form Card */}
        <div className="bg-[#050a05]/80 backdrop-blur-xl border border-emerald-500/20 rounded-3xl p-8 md:p-10 shadow-[0_0_50px_rgba(16,185,129,0.1)]">
          <h1 className="text-2xl font-display font-bold text-white mb-2">Welcome Back</h1>
          <p className="text-zinc-500 text-sm mb-8">Enter your credentials to access the platform.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div className="space-y-2">
              <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider ml-1">Username / Email</label>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center text-zinc-500 group-focus-within:text-emerald-400 transition-colors">
                  <User className="w-5 h-5" />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@company.ai"
                  className="w-full bg-black/50 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-zinc-700 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <div className="flex items-center justify-between ml-1">
                <label className="text-xs font-mono text-zinc-400 uppercase tracking-wider">Password</label>
                <a href="#" className="text-[10px] font-mono text-emerald-500 hover:text-emerald-400 transition-colors uppercase tracking-wider">Forgot?</a>
              </div>
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center text-zinc-500 group-focus-within:text-emerald-400 transition-colors">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-black/50 border border-zinc-800 rounded-2xl py-4 pl-12 pr-4 text-white placeholder:text-zinc-700 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/20 transition-all"
                />
              </div>
            </div>

            {error && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-red-500 text-xs font-mono bg-red-500/10 p-3 rounded-lg border border-red-500/20"
              >
                {error}
              </motion.div>
            )}

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.01, boxShadow: "0 0 20px rgba(16,185,129,0.2)" }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              className="w-full py-4 bg-gradient-to-br from-emerald-500 to-emerald-700 text-white font-bold rounded-2xl shadow-lg shadow-emerald-500/20 hover:brightness-110 transition-all flex items-center justify-center gap-2 group"
            >
              Authenticate
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </motion.button>
          </form>

          <div className="mt-8 pt-8 border-t border-zinc-900 text-center">
            <p className="text-zinc-500 text-sm">
              Don't have access? <a href="#" className="text-emerald-500 hover:text-emerald-400 transition-colors font-medium">Request Credentials</a>
            </p>
          </div>
        </div>

        {/* Footer Info */}
        <div className="mt-12 flex items-center justify-center gap-6 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
          <div className="flex items-center gap-2">
            <Shield className="w-3 h-3" />
            Encrypted_Session
          </div>
          <div className="w-1 h-1 rounded-full bg-zinc-800" />
          <div>v2.4.0_STABLE</div>
        </div>
      </motion.div>
    </div>
  );
}
