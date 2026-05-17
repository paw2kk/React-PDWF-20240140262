import React, { useState } from "react";
import { ChefHat, Mail, Send, Check, Heart, ShieldCheck } from "lucide-react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim()) {
      setError("Email wajib diisi");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Format email tidak valid");
      return;
    }

    // Success subscription simulation
    setIsSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Column 1: Brand Logo & Mission */}
          <div className="md:col-span-5 space-y-6">
            <a href="#beranda" className="flex items-center gap-2 group w-max">
              <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-2.5 rounded-xl shadow-lg shadow-orange-500/20 group-hover:scale-105 transition-transform">
                <ChefHat className="h-6 w-6 text-slate-950 font-bold" />
              </div>
              <span className="text-xl sm:text-2xl font-black bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 bg-clip-text text-transparent tracking-wide">
                Rasa<span className="text-white">Nusantara</span>
              </span>
            </a>
            
            <p className="text-slate-400 text-sm max-w-sm font-normal leading-relaxed">
              RasaNusantara berdedikasi melestarikan dan mendokumentasikan khazanah kuliner legendaris Indonesia. Kami menghadirkan resep warisan dengan teknologi interaktif modern agar rasa otentik tetap lestari melintasi generasi.
            </p>

            <div className="flex items-center gap-2 text-xs text-slate-500 font-semibold">
              <ShieldCheck className="h-4.5 w-4.5 text-emerald-500" />
              <span>Lisensi Data Terbuka Gastronomi Indonesia</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-extrabold text-sm text-slate-200 uppercase tracking-widest">Tautan Navigasi</h4>
            <ul className="space-y-2.5 text-sm text-slate-400 font-medium">
              <li>
                <a href="#beranda" className="hover:text-amber-400 transition-colors">Beranda Utama</a>
              </li>
              <li>
                <a href="#jelajah" className="hover:text-amber-400 transition-colors">Jelajah Resep</a>
              </li>
              <li>
                <a href="#kuis" className="hover:text-amber-400 transition-colors">Kuis Profil Rasa</a>
              </li>
              <li>
                <a href="#kelas" className="hover:text-amber-400 transition-colors">Kelas Memasak Virtual</a>
              </li>
              <li>
                <a href="#ulasan" className="hover:text-amber-400 transition-colors">Papan Ulasan</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Newsletter form */}
          <div className="md:col-span-4 space-y-5">
            <h4 className="font-extrabold text-sm text-slate-200 uppercase tracking-widest">Buletin Resep Warisan</h4>
            <p className="text-xs text-slate-400 leading-relaxed font-normal">
              Dapatkan kompilasi resep rahasia mingguan langsung dari chef legendaris Indonesia gratis.
            </p>

            {/* Newsletter input form */}
            {!isSubscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-2.5">
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 h-4 w-4 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Alamat email Anda"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-12 py-2.5 bg-slate-900 border border-slate-850 focus:border-amber-500 focus:outline-none rounded-xl text-xs text-slate-200"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1.5 p-1.5 bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-lg transition-all active:scale-90 flex items-center justify-center cursor-pointer"
                    aria-label="Subscribe"
                  >
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </div>
                {error && (
                  <p className="text-[10px] text-rose-500 font-semibold">{error}</p>
                )}
              </form>
            ) : (
              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 p-3.5 rounded-xl flex items-center gap-2.5 text-xs font-semibold animate-in zoom-in-95 duration-200">
                <Check className="h-4.5 w-4.5 text-emerald-400 stroke-[3]" />
                <span>Berhasil Berlangganan! Sampai jumpa di buletin.</span>
              </div>
            )}
          </div>

        </div>

        {/* Bottom row copyrights */}
        <div className="mt-16 pt-8 border-t border-slate-850 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-medium">
          <p>© {new Date().getFullYear()} RasaNusantara. Dilindungi Undang-Undang.</p>
          <div className="flex items-center gap-1">
            <span>Dibuat dengan</span>
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" />
            <span>untuk Warisan Luhur Indonesia</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
