import { motion } from "motion/react";
import { Check, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const plans = [
  {
    name: "Starter",
    price: "0",
    description: "Perfect for individuals and small projects.",
    features: [
      "Up to 3 projects",
      "Basic security monitoring",
      "Community support",
      "Standard API access",
      "24-hour data retention"
    ],
    cta: "Get Started",
    popular: false
  },
  {
    name: "Professional",
    price: "49",
    description: "Advanced tools for growing teams and businesses.",
    features: [
      "Unlimited projects",
      "Advanced threat detection",
      "Priority email support",
      "Full API & SDK access",
      "30-day data retention",
      "Custom security rules"
    ],
    cta: "Start Free Trial",
    popular: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Custom solutions for large-scale infrastructure.",
    features: [
      "Dedicated security engineer",
      "24/7 phone support",
      "On-premise deployment",
      "Unlimited data retention",
      "Advanced compliance reporting",
      "Custom SLA"
    ],
    cta: "Contact Sales",
    popular: false
  }
];

export default function PricingPage() {
  return (
    <main className="flex-1 pt-32 pb-20 px-6 md:px-8 max-w-7xl mx-auto w-full relative z-10">
      <div className="text-center mb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-6">
            Simple, Transparent <span className="text-emerald-400">Pricing</span>
          </h1>
          <p className="text-zinc-500 text-lg md:text-xl max-w-2xl mx-auto">
            Choose the plan that's right for your security needs. No hidden fees.
          </p>
        </motion.div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            className={`relative p-8 rounded-3xl border ${
              plan.popular 
                ? "bg-emerald-500/5 border-emerald-500/40 shadow-[0_0_40px_rgba(16,185,129,0.1)]" 
                : "bg-white/5 border-white/10"
            } flex flex-col h-full`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-500 text-black text-[10px] font-bold uppercase tracking-widest px-4 py-1 rounded-full">
                Most Popular
              </div>
            )}

            <div className="mb-8">
              <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-4xl font-display font-bold text-white">
                  {plan.price !== "Custom" && "$"}
                  {plan.price}
                </span>
                {plan.price !== "Custom" && <span className="text-zinc-500 text-sm">/month</span>}
              </div>
              <p className="text-zinc-500 text-sm leading-relaxed">
                {plan.description}
              </p>
            </div>

            <ul className="space-y-4 mb-10 flex-1">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-sm text-zinc-400">
                  <Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              to={plan.name === "Enterprise" ? "/contact" : "/get-started"}
              className={`flex items-center justify-center gap-2 py-4 rounded-full font-bold transition-all ${
                plan.popular
                  ? "bg-emerald-500 text-black hover:bg-emerald-400"
                  : "bg-white/10 text-white hover:bg-white/20"
              }`}
            >
              {plan.cta}
              <ChevronRight className="w-4 h-4" />
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-20 text-center p-12 rounded-3xl bg-white/5 border border-white/10">
        <h3 className="text-2xl font-bold text-white mb-4">Need a custom solution?</h3>
        <p className="text-zinc-500 mb-8 max-w-xl mx-auto">
          We offer tailored plans for organizations with specific security requirements and high-volume needs.
        </p>
        <Link to="/contact" className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors inline-flex items-center gap-2">
          Contact our sales team
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>
    </main>
  );
}
