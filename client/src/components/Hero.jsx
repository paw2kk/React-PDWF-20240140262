import React from "react";
import { Sparkles, Compass, Flame, ArrowRight, ShieldCheck, Heart } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-slate-950 text-white"
    >
      {/* Background Decorative Gradients & Glows */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-amber-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-10%] w-[60%] h-[60%] bg-rose-500/10 rounded-full blur-[150px]" />
        <div className="absolute top-[30%] left-[40%] w-[30%] h-[30%] bg-emerald-500/5 rounded-full blur-[100px]" />
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline and Content */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-8">
            
            {/* Tagline */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-amber-500/20 text-amber-400 text-xs sm:text-sm font-semibold tracking-wide animate-pulse">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <span>Jelajahi Cita Rasa Agung Kepulauan Nusantara</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-tight">
              Warisan Kuliner{" "}
              <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 bg-clip-text text-transparent">
                Nusantara
              </span>{" "}
              di Ujung Jari Anda
            </h1>

            {/* Sub-headline */}
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Selamat datang di portal gastronomis teraktif. Temukan keajaiban rempah-rempah asli Indonesia melalui koleksi resep pusaka yang terukur secara dinamis, kuis rekomendasi rasa pintar, dan kelas memasak virtual eksklusif.
            </p>

            {/* Interactive Stats badge row */}
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto lg:mx-0 pt-2">
              <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 p-3 rounded-2xl text-center hover:border-amber-500/30 transition-all duration-300">
                <span className="block text-2xl sm:text-3xl font-extrabold text-amber-400">8+</span>
                <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Wilayah Asal</span>
              </div>
              <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 p-3 rounded-2xl text-center hover:border-orange-500/30 transition-all duration-300">
                <span className="block text-2xl sm:text-3xl font-extrabold text-orange-400">100%</span>
                <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Bahan Alami</span>
              </div>
              <div className="bg-slate-900/60 backdrop-blur-sm border border-slate-800 p-3 rounded-2xl text-center hover:border-rose-500/30 transition-all duration-300">
                <span className="block text-2xl sm:text-3xl font-extrabold text-rose-400">4.9★</span>
                <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">Rating Global</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#jelajah"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-slate-950 font-bold rounded-2xl text-base transition-all duration-300 hover:scale-[1.03] shadow-lg shadow-orange-500/20 active:scale-95 group"
              >
                <Compass className="h-5 w-5 text-slate-950" />
                <span>Jelajahi Resep Sekarang</span>
                <ArrowRight className="h-4 w-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a
                href="#kuis"
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-slate-900/80 hover:bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white font-semibold rounded-2xl text-base transition-all duration-300 active:scale-95"
              >
                <Flame className="h-5 w-5 text-amber-500" />
                <span>Cari Rasa Anda (Kuis)</span>
              </a>
            </div>

            {/* Micro Badges */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 text-xs text-slate-500 font-medium pt-2">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-500" />
                <span>Terverifikasi Chef Profesional</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="h-4 w-4 text-rose-500 fill-rose-500/20" />
                <span>Dibuat dengan Cinta Kebudayaan</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Component Showcase */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            
            {/* Floating glowing background ball */}
            <div className="absolute w-72 h-72 bg-gradient-to-tr from-amber-500 to-rose-500 rounded-full blur-[80px] opacity-25 animate-pulse" />

            {/* Core Image Showcase Frame */}
            <div className="relative w-full max-w-sm sm:max-w-md aspect-square rounded-[3rem] overflow-hidden border border-slate-800 shadow-2xl p-3 bg-slate-900/40 backdrop-blur-md transform rotate-1 hover:rotate-0 transition-transform duration-500 group">
              <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-transparent to-transparent z-10 pointer-events-none" />
              <img
                src="https://images.unsplash.com/photo-1626804475315-77983693bf6f?auto=format&fit=crop&w=800&q=80"
                alt="Indonesian Beef Rendang Specialty"
                className="w-full h-full object-cover rounded-[2.5rem] group-hover:scale-105 transition-transform duration-700 ease-out"
              />

              {/* Overlay card: Recipe of the day */}
              <div className="absolute bottom-6 left-6 right-6 bg-slate-950/80 backdrop-blur-md border border-slate-800/80 p-4 rounded-2xl z-20 flex items-center justify-between shadow-xl">
                <div>
                  <span className="text-[10px] uppercase font-bold text-amber-500 tracking-wider">Highlight Hari Ini</span>
                  <h4 className="font-extrabold text-sm sm:text-base text-white">Rendang Sapi Minang</h4>
                  <p className="text-xs text-slate-400">Sumatera Barat</p>
                </div>
                <div className="px-3.5 py-1.5 bg-amber-500 text-slate-950 text-xs font-black rounded-lg uppercase tracking-wider">
                  Otentik
                </div>
              </div>

              {/* Floating badges */}
              <div className="absolute -top-4 -right-4 bg-slate-900/90 border border-slate-800 p-3 rounded-2xl shadow-xl flex items-center gap-2 z-20 hover:scale-105 transition-transform">
                <div className="bg-amber-500/20 p-1.5 rounded-lg">
                  <Flame className="h-5 w-5 text-amber-500" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-bold uppercase">Popularitas</span>
                  <span className="text-xs font-black text-white">#1 di Dunia (CNN)</span>
                </div>
              </div>

              <div className="absolute -bottom-2 -left-4 bg-slate-900/90 border border-slate-800 p-3 rounded-2xl shadow-xl flex items-center gap-2 z-20 hover:scale-105 transition-transform">
                <div className="bg-rose-500/20 p-1.5 rounded-lg">
                  <Heart className="h-5 w-5 text-rose-500 fill-rose-500" />
                </div>
                <div>
                  <span className="block text-[10px] text-slate-400 font-bold uppercase">Direkomendasi</span>
                  <span className="text-xs font-black text-white">99% Pecinta Pedas</span>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
