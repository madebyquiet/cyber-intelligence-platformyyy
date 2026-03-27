import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send, MessageSquare, Globe } from "lucide-react";
import React, { useState } from "react";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const contactInfo = [
    {
      title: "Email Support",
      icon: <Mail className="w-5 h-5" />,
      value: "support@theplatform.com",
      desc: "Our team typically responds within 24 hours."
    },
    {
      title: "Sales Inquiries",
      icon: <Globe className="w-5 h-5" />,
      value: "sales@theplatform.com",
      desc: "Get in touch with our sales team for custom solutions."
    },
    {
      title: "Phone Support",
      icon: <Phone className="w-5 h-5" />,
      value: "+1 (555) 123-4567",
      desc: "Available Mon-Fri, 9am - 6pm EST."
    },
    {
      title: "Headquarters",
      icon: <MapPin className="w-5 h-5" />,
      value: "123 Security Blvd, San Francisco, CA",
      desc: "Visit our main office in the heart of the tech district."
    }
  ];

  return (
    <main className="flex-1 pt-32 pb-20 px-6 md:px-8 max-w-7xl mx-auto w-full relative z-10">
      <div className="grid lg:grid-cols-2 gap-16 items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-8">
            Get in <span className="text-emerald-400">Touch</span>
          </h1>
          <p className="text-zinc-500 text-lg md:text-xl leading-relaxed mb-12 max-w-xl">
            Have questions about our security solutions or need technical support? 
            Our team is here to help you secure your digital future.
          </p>

          <div className="grid sm:grid-cols-2 gap-8">
            {contactInfo.map((info) => (
              <div key={info.title} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 mb-4">
                  {info.icon}
                </div>
                <h3 className="text-white font-bold mb-2">{info.title}</h3>
                <div className="text-emerald-400 text-sm font-mono mb-2">{info.value}</div>
                <p className="text-zinc-500 text-xs leading-relaxed">{info.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="p-8 md:p-12 rounded-3xl bg-[#0a0f0a] border border-emerald-500/20 shadow-2xl backdrop-blur-xl relative"
        >
          {isSubmitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 mx-auto mb-8">
                <MessageSquare className="w-10 h-10" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">Message Sent!</h2>
              <p className="text-zinc-500 mb-8">
                Thank you for reaching out. A member of our team will get back to you shortly.
              </p>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="text-emerald-400 font-bold hover:text-emerald-300 transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 focus:outline-none transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Email Address</label>
                  <input 
                    required
                    type="email" 
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 focus:outline-none transition-colors"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Subject</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 focus:outline-none transition-colors appearance-none">
                  <option className="bg-zinc-900">General Inquiry</option>
                  <option className="bg-zinc-900">Sales & Pricing</option>
                  <option className="bg-zinc-900">Technical Support</option>
                  <option className="bg-zinc-900">Partnerships</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Message</label>
                <textarea 
                  required
                  rows={5}
                  placeholder="How can we help you?"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-emerald-500/50 focus:outline-none transition-colors resize-none"
                />
              </div>

              <button 
                disabled={isSubmitting}
                className="w-full bg-emerald-500 text-black py-4 rounded-full font-bold hover:bg-emerald-400 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </main>
  );
}
