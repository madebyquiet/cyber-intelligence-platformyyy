import { motion } from "motion/react";
import { Code, Terminal, Cpu, Book, ArrowRight, Github, FileCode } from "lucide-react";

export default function DevelopersSection() {
  const devTools = [
    {
      title: "API Access",
      icon: <Terminal className="w-6 h-6" />,
      desc: "Integrate security intelligence directly into your applications with our robust APIs.",
      link: "#"
    },
    {
      title: "SDKs",
      icon: <Code className="w-6 h-6" />,
      desc: "Native SDKs for all major platforms and languages to accelerate your development.",
      link: "#"
    },
    {
      title: "Integration Guides",
      icon: <Book className="w-6 h-6" />,
      desc: "Step-by-step tutorials for implementing security in your existing stack.",
      link: "#"
    },
    {
      title: "Technical Documentation",
      icon: <FileCode className="w-6 h-6" />,
      desc: "Detailed documentation covering all aspects of the platform's capabilities.",
      link: "#"
    }
  ];

  const codeSnippet = `// Initialize SDK
const platform = new Platform({
  apiKey: process.env.PLATFORM_KEY,
  environment: 'production'
});

// Verify user session
const result = await platform.verify({
  userId: 'user_123',
  context: {
    ip: '192.168.1.1',
    device: 'mobile_ios'
  }
});

if (result.isSecure) {
  console.log('Access granted');
} else {
  console.log('Threat detected:', result.reason);
}`;

  return (
    <section id="developers" className="relative py-32 px-6 md:px-8 overflow-hidden">
      {/* Subtle dark overlay for readability */}
      <div className="absolute inset-0 bg-black/50 z-0" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Left Side: Content & Cards */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
              Developer Tools <br />
              <span className="text-emerald-400 drop-shadow-glow">& APIs</span>
            </h2>
            <p className="text-zinc-400 text-lg md:text-xl leading-relaxed mb-12 max-w-xl">
              Access developer resources, integration guides, and APIs to extend the platform's security capabilities.
            </p>

            <div className="space-y-6">
              {devTools.map((tool, index) => (
                <motion.div
                  key={tool.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="group p-6 rounded-2xl bg-[#050a05]/40 border border-emerald-500/10 hover:border-emerald-500/40 hover:bg-emerald-500/5 transition-all duration-300 cursor-pointer"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 group-hover:bg-emerald-500/20 transition-all duration-300">
                      {tool.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors flex items-center gap-2">
                        {tool.title}
                        <ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                      </h3>
                      <p className="text-zinc-500 text-sm leading-relaxed">
                        {tool.desc}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 flex items-center gap-6">
               <button className="flex items-center gap-2 text-emerald-400 font-mono text-sm hover:text-emerald-300 transition-colors">
                 <Github className="w-5 h-5" />
                 Explore GitHub Repos
               </button>
               <div className="h-4 w-[1px] bg-zinc-800" />
               <button className="text-zinc-500 font-mono text-sm hover:text-zinc-300 transition-colors">
                 Join Discord Community
               </button>
            </div>
          </motion.div>

          {/* Right Side: Terminal / Code Interface */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            {/* Terminal Window */}
            <div className="bg-[#0a0f0a] border border-emerald-500/30 rounded-xl overflow-hidden shadow-[0_0_50px_rgba(16,185,129,0.15)]">
              {/* Terminal Header */}
              <div className="bg-[#121812] px-4 py-3 border-b border-emerald-500/10 flex items-center justify-between">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
                </div>
                <div className="text-[10px] font-mono text-zinc-500 tracking-widest uppercase">
                  platform-sdk.js
                </div>
                <div className="w-10" /> {/* Spacer */}
              </div>

              {/* Terminal Body */}
              <div className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
                <div className="flex gap-4">
                  <div className="text-zinc-700 select-none text-right w-4">
                    {Array.from({ length: 18 }).map((_, i) => (
                      <div key={i}>{i + 1}</div>
                    ))}
                  </div>
                  <div className="text-emerald-400/90">
                    {codeSnippet.split('\n').map((line, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + i * 0.05 }}
                        className="whitespace-pre"
                      >
                        {line.startsWith('//') ? (
                          <span className="text-zinc-600 italic">{line}</span>
                        ) : line.includes('const') || line.includes('new') || line.includes('await') || line.includes('if') || line.includes('else') ? (
                          <span className="text-emerald-500 font-bold">{line}</span>
                        ) : (
                          line
                        )}
                      </motion.div>
                    ))}
                    <motion.div
                      animate={{ opacity: [1, 0] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      className="inline-block w-2 h-4 bg-emerald-500 ml-1 translate-y-0.5"
                    />
                  </div>
                </div>
              </div>

              {/* Terminal Footer / Status */}
              <div className="bg-[#121812] px-4 py-2 border-t border-emerald-500/10 flex items-center justify-between text-[10px] font-mono text-zinc-600">
                <div className="flex items-center gap-4">
                  <span className="text-emerald-500/60">UTF-8</span>
                  <span>Javascript</span>
                </div>
                <div className="flex items-center gap-2">
                  <Terminal className="w-3 h-3" />
                  <span>CONNECTED_TO_CLOUD_PLATFORM</span>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-emerald-500/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-500/5 rounded-full blur-3xl" />
            
            {/* Floating Tech Accents */}
            <motion.div
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 5, 0]
              }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-4 top-1/4 p-4 bg-[#050a05]/80 border border-emerald-500/20 rounded-lg backdrop-blur-sm hidden xl:block"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[10px] font-mono text-emerald-400 tracking-widest">API_LATENCY: 14ms</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
