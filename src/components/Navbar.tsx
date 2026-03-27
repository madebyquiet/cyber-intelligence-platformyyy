import { motion, AnimatePresence } from "motion/react";
import { Menu, X } from "lucide-react";
import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Platform", path: "/platform" },
    { name: "Solutions", path: "/solutions" },
    { name: "Developers", path: "/developers" },
    { name: "About", path: "/about" },
  ];

  return (
    <>
      <nav className="relative z-50 flex-none flex items-center justify-between px-6 md:px-8 py-6 max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-2">
           <Link to="/" className="text-xl font-display font-bold text-white tracking-widest">
             {/* Logo Removed */}
           </Link>
        </div> 

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`transition-all duration-300 ${
                  isActive 
                    ? "text-emerald-400 drop-shadow-glow" 
                    : "text-zinc-400 hover:text-emerald-400"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <Link 
            to="/login" 
            className="hidden sm:flex text-sm font-medium text-zinc-400 hover:text-white transition-colors"
          >
            Login
          </Link>
          <Link 
            to="/get-started" 
            className="hidden sm:flex items-center justify-center px-6 py-2.5 bg-gradient-to-br from-emerald-500 to-emerald-700 text-white text-sm font-semibold rounded-[16px] shadow-lg shadow-emerald-500/20 hover:brightness-110 transition-all duration-300 cursor-pointer"
          >
            Get Started
          </Link>
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-black pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`text-2xl font-display font-bold border-b border-zinc-900 pb-4 transition-all duration-300 ${
                      isActive 
                        ? "text-emerald-400 drop-shadow-glow" 
                        : "text-zinc-100"
                    }`}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                );
              })}
              <Link
                to="/login"
                className={`text-2xl font-display font-bold border-b border-zinc-900 pb-4 transition-all duration-300 ${
                  location.pathname === "/login" 
                    ? "text-emerald-400 drop-shadow-glow" 
                    : "text-zinc-100"
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/get-started"
                className="flex items-center justify-center py-4 bg-gradient-to-br from-emerald-500 to-emerald-700 text-white text-xl font-bold rounded-[16px] shadow-lg shadow-emerald-500/20 active:brightness-110 transition-all duration-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
