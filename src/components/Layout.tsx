import { ReactNode } from "react";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";

interface LayoutProps {
  children: ReactNode;
  isLoading: boolean;
}

export default function Layout({ children, isLoading }: LayoutProps) {
  return (
    <div 
      className="relative text-white font-sans selection:bg-emerald-500/30 overflow-x-hidden min-h-screen flex flex-col"
      style={{ 
        opacity: isLoading ? 0 : 1, 
        transition: "opacity 0.5s ease-out" 
      }}
    >
      {/* Video Section: Full Background on all devices */}
      <div className="fixed inset-0 w-full h-full overflow-hidden z-0 -z-20">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/172655-847860558.mp4" type="video/mp4" />
        </video>
        {/* Subtle overlay for text contrast */}
        <div className="absolute inset-0 bg-black/40 md:bg-black/30" />
      </div>

      <Navbar />
      
      {children}

      {/* Footer */}
      <footer className="relative z-10 py-12 px-6 border-t border-emerald-500/10 bg-black/80 backdrop-blur-sm mt-auto">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-1">
              <div className="text-xl font-display font-bold text-white tracking-widest mb-6">
                {/* Logo Removed */}
              </div>
              <p className="text-zinc-500 text-sm leading-relaxed">
                The next generation of security intelligence. Protecting digital infrastructure with advanced automated protocols.
              </p>
            </div>
            
            <div>
              <h4 className="text-white font-display font-bold text-sm uppercase tracking-widest mb-6">Platform</h4>
              <ul className="space-y-4 text-zinc-500 text-sm">
                <li><Link to="/platform" className="hover:text-emerald-400 transition-colors">Intelligence</Link></li>
                <li><Link to="/platform" className="hover:text-emerald-400 transition-colors">Automation</Link></li>
                <li><Link to="/platform" className="hover:text-emerald-400 transition-colors">Monitoring</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-display font-bold text-sm uppercase tracking-widest mb-6">Company</h4>
              <ul className="space-y-4 text-zinc-500 text-sm">
                <li><Link to="/about" className="hover:text-emerald-400 transition-colors">About Us</Link></li>
                <li><Link to="/about" className="hover:text-emerald-400 transition-colors">Mission</Link></li>
                <li><Link to="/about" className="hover:text-emerald-400 transition-colors">Values</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-display font-bold text-sm uppercase tracking-widest mb-6">Resources</h4>
              <ul className="space-y-4 text-zinc-500 text-sm">
                <li><Link to="/developers" className="hover:text-emerald-400 transition-colors">Documentation</Link></li>
                <li><Link to="/developers" className="hover:text-emerald-400 transition-colors">API Reference</Link></li>
                <li><Link to="/developers" className="hover:text-emerald-400 transition-colors">SDKs</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
              © 2026 ALL RIGHTS RESERVED.
            </div>
            <div className="flex gap-8 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
              <a href="#" className="hover:text-emerald-400 transition-colors">Privacy_Policy</a>
              <a href="#" className="hover:text-emerald-400 transition-colors">Terms_of_Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
