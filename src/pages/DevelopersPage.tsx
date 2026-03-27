import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import DevelopersSection from "../components/DevelopersSection";

export default function DevelopersPage() {
  return (
    <main className="flex-1">
      <div className="pt-20">
        <DevelopersSection />
      </div>
      
      {/* CTA Section */}
      <section className="py-20 px-6 md:px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-black/40 z-0" />
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-8">
            Start Building with <span className="text-emerald-400">the Platform</span>
          </h2>
          <Link
            to="/get-started"
            className="inline-flex items-center justify-center gap-2 bg-emerald-500 text-black px-10 py-4 rounded-full font-bold hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/20"
          >
            Get Started Now
            <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </main>
  );
}
