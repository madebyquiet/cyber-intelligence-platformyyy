import { motion } from "motion/react";
import { Terminal, Code, Cpu, Globe, Zap, Shield } from "lucide-react";

const apiExample = `// Initialize Security Intelligence SDK
const security = new SecurePlatform({
  apiKey: process.env.SECURE_API_KEY,
  region: 'us-east-1'
});

// Real-time threat detection
security.on('threat', (event) => {
  console.log(\`Threat detected: \${event.type}\`);
  security.neutralize(event.id);
});

// Verify identity
const result = await security.verify({
  userId: 'user_123',
  context: req.context
});`;

export default function DeveloperSection() {
  return (
    <section id="developers" className="relative z-10 py-32 px-6 md:px-8 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          
          {/* Left Side: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-mono mb-6 uppercase tracking-widest">
              <Code className="w-3 h-3" />
              Developer_API_v2.4
            </div>
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-8 leading-tight">
              Built for <br />
              <span className="text-emerald-400 drop-shadow-glow">Developers</span>
            </h2>
            <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-12 max-w-xl">
              Integrate advanced security intelligence into your applications with our 
              powerful APIs, SDKs, and real-time event streaming.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-12">
              {[
                { title: "RESTful APIs", icon: <Globe className="w-5 h-5" /> },
                { title: "Real-Time Webhooks", icon: <Zap className="w-5 h-5" /> },
                { title: "Multi-Language SDKs", icon: <Cpu className="w-5 h-5" /> },
                { title: "Zero-Trust Auth", icon: <Shield className="w-5 h-5" /> },
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-4 text-zinc-300 group cursor-default">
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20 transition-all duration-300">
                    {item.icon}
                  </div>
                  <span className="text-sm font-medium group-hover:text-emerald-300 transition-colors">{item.title}</span>
                </div>
              ))}
            </div>

            <button className="flex items-center justify-center gap-2 bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-zinc-200 transition-all shadow-lg shadow-white/10">
              Explore Documentation
            </button>
          </motion.div>

          {/* Right Side: Terminal UI */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-[#050a05]/90 backdrop-blur-xl border border-emerald-500/20 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.1)]">
              {/* Terminal Header */}
              <div className="bg-zinc-900/50 px-6 py-4 flex items-center justify-between border-b border-zinc-800">
                <div className="flex gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/40" />
                </div>
                <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                  <Terminal className="w-3 h-3" />
                  security_intelligence.js
                </div>
              </div>
              {/* Terminal Content */}
              <div className="p-8 font-mono text-sm leading-relaxed overflow-x-auto">
                <pre className="text-zinc-400">
                  {apiExample.split('\n').map((line, i) => (
                    <div key={i} className="flex gap-6">
                      <span className="text-zinc-700 select-none w-4 text-right">{(i + 1).toString().padStart(2, '0')}</span>
                      <span className={
                        line.startsWith('//') ? 'text-zinc-600 italic' : 
                        line.includes('const') || line.includes('await') ? 'text-emerald-500' :
                        line.includes('security') ? 'text-emerald-400' :
                        'text-zinc-300'
                      }>
                        {line}
                      </span>
                    </div>
                  ))}
                </pre>
              </div>
              {/* Terminal Footer */}
              <div className="bg-emerald-500/5 px-6 py-3 border-t border-emerald-500/10 flex items-center justify-between">
                <div className="text-[8px] font-mono text-emerald-500/60 uppercase tracking-widest">
                  Status: Connected_to_Secure_Node_04
                </div>
                <div className="text-[8px] font-mono text-emerald-500/60 uppercase tracking-widest">
                  Latency: 8ms
                </div>
              </div>
            </div>

            {/* Decorative Floating Elements */}
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl -z-10" />
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
