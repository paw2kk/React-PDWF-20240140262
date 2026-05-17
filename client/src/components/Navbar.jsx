import React, { useState, useEffect } from "react";
import { ChefHat, Compass, Calendar, Star, BookOpen, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Beranda", href: "#beranda", icon: ChefHat },
    { name: "Jelajah Kuliner", href: "#jelajah", icon: Compass },
    { name: "Kuis Rasa", href: "#kuis", icon: BookOpen },
    { name: "Kelas Memasak", href: "#kelas", icon: Calendar },
    { name: "Ulasan", href: "#ulasan", icon: Star }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-slate-900/90 backdrop-blur-md border-b border-amber-500/20 shadow-lg py-3"
          : "bg-gradient-to-b from-slate-950/80 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#beranda" className="flex items-center gap-2 group">
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-2.5 rounded-xl shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform duration-300">
              <ChefHat className="h-6 w-6 text-slate-950 font-bold" />
            </div>
            <span className="text-xl sm:text-2xl font-black bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 bg-clip-text text-transparent tracking-wide">
              Rasa<span className="text-white">Nusantara</span>
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-slate-300 hover:text-amber-400 hover:bg-slate-800/50 font-medium text-sm transition-all duration-300 hover:shadow-inner"
                >
                  <Icon className="h-4 w-4 text-amber-500" />
                  {item.name}
                </a>
              );
            })}
            <a
              href="#jelajah"
              className="ml-4 px-5 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold rounded-xl text-sm transition-all duration-300 hover:scale-105 shadow-md shadow-orange-500/10 hover:shadow-orange-500/20"
            >
              Mulai Eksplorasi
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors focus:outline-none"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6 text-amber-500" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-slate-950/95 border-b border-amber-500/20 backdrop-blur-lg transition-all duration-300 shadow-2xl overflow-hidden ${
          isMobileMenuOpen ? "max-h-screen opacity-100 py-4" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 space-y-2 pb-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-300 hover:text-amber-400 hover:bg-slate-900 border border-transparent hover:border-amber-500/10 font-medium text-base transition-all duration-200"
              >
                <Icon className="h-5 w-5 text-amber-500" />
                {item.name}
              </a>
            );
          })}
          <a
            href="#jelajah"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-center w-full mt-4 px-5 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold rounded-xl text-base shadow-lg transition-transform active:scale-95"
          >
            Mulai Eksplorasi
          </a>
        </div>
      </div>
    </nav>
  );
}
