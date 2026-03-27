import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import PlatformSection from "../components/PlatformSection";

export default function PlatformPage() {
  return (
    <main className="flex-1">
      <div className="pt-20">
        <PlatformSection />
      </div>
      
      {/* CTA Section */}
      <section className="py-24 px-6 md:px-8 bg-black/40 backdrop-blur-sm border-t border-emerald-500/10">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-6xl font-bold text-white mb-8 tracking-tighter">
            READY TO SECURE YOUR <span className="text-emerald-500 drop-shadow-glow">INFRASTRUCTURE?</span>
          </h2>
          <Link
            to="/get-started"
            className="inline-flex items-center justify-center gap-3 bg-emerald-600 text-black px-12 py-5 rounded-sm font-bold uppercase tracking-widest text-xs hover:bg-emerald-500 transition-all duration-300 drop-shadow-glow active:scale-95"
          >
            Initialize Protocol
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
