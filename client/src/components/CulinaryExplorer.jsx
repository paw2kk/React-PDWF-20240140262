import React, { useState, useMemo } from "react";
import { Search, MapPin, Clock, Star, Flame, SlidersHorizontal, Eye } from "lucide-react";
import { culinaryDishes } from "../data/culinaryData";

export default function CulinaryExplorer({ onOpenRecipe }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRegion, setSelectedRegion] = useState("Semua");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [sortBy, setSortBy] = useState("Populer");
  const [showFilters, setShowFilters] = useState(false);

  const regions = ["Semua", "Sumatera", "Jawa", "Bali & Nusa Tenggara"];
  const categories = ["Semua", "Main Course", "Soup", "Appetizer", "Dessert"];

  // Filter and Sort logic
  const filteredDishes = useMemo(() => {
    return culinaryDishes
      .filter((dish) => {
        const matchesSearch =
          dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          dish.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
          dish.history.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesRegion =
          selectedRegion === "Semua" || dish.region === selectedRegion;
        
        const matchesCategory =
          selectedCategory === "Semua" || dish.category === selectedCategory;

        return matchesSearch && matchesRegion && matchesCategory;
      })
      .sort((a, b) => {
        if (sortBy === "Populer") return b.reviews - a.reviews;
        if (sortBy === "Rating") return b.rating - a.rating;
        if (sortBy === "Sangat Mudah") {
          const diffOrder = { "Easy": 1, "Medium": 2, "Hard": 3 };
          return diffOrder[a.difficulty] - diffOrder[b.difficulty];
        }
        return 0;
      });
  }, [searchQuery, selectedRegion, selectedCategory, sortBy]);

  return (
    <section id="jelajah" className="py-24 bg-slate-900 text-white relative">
      {/* Background blur */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-rose-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 px-3 py-1.5 rounded-full bg-amber-500/10 inline-block border border-amber-500/20">
            Jelajah Nusantara
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Warisan Rasa Autentik
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Temukan koleksi kuliner legendaris Indonesia. Saring berdasarkan pulau asal, jenis hidangan, atau cari rempah kesukaan Anda secara instan.
          </p>
        </div>

        {/* Search & Main Filter Controls */}
        <div className="bg-slate-950/60 border border-slate-800 p-4 sm:p-6 rounded-3xl mb-12 shadow-xl backdrop-blur-md space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            
            {/* Search Input */}
            <div className="relative w-full md:flex-grow">
              <Search className="absolute left-4 top-3.5 h-5 w-5 text-slate-500" />
              <input
                type="text"
                placeholder="Cari hidangan (cth: Rendang, Soto, Es Cendol...)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-slate-900 border border-slate-800 focus:border-amber-500 rounded-2xl text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-500/20 transition-all text-sm sm:text-base"
              />
            </div>

            {/* Quick Action Button (Expand details) */}
            <div className="flex gap-3 w-full md:w-auto">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center justify-center gap-2 px-5 py-3 w-full md:w-auto border rounded-2xl text-sm font-semibold transition-all cursor-pointer ${
                  showFilters
                    ? "bg-amber-500 border-amber-500 text-slate-950"
                    : "bg-slate-900 border-slate-800 text-slate-300 hover:text-white hover:border-slate-700"
                }`}
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span>Filter Lanjutan</span>
              </button>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-slate-900 border border-slate-800 hover:border-slate-700 px-4 py-3 rounded-2xl text-slate-300 focus:outline-none text-sm font-semibold w-full md:w-auto cursor-pointer"
              >
                <option value="Populer">Terpopuler</option>
                <option value="Rating">Rating Tertinggi</option>
                <option value="Sangat Mudah">Tingkat Kesulitan</option>
              </select>
            </div>

          </div>

          {/* Collapsible Advanced Filters */}
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-6 transition-all duration-300 overflow-hidden ${
              showFilters ? "max-h-96 opacity-100 pt-4 border-t border-slate-800/80 mt-4" : "max-h-0 opacity-0"
            }`}
          >
            {/* Region Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-amber-500 uppercase tracking-wider">
                Pulau / Wilayah Asal
              </label>
              <div className="flex flex-wrap gap-2">
                {regions.map((reg) => (
                  <button
                    key={reg}
                    onClick={() => setSelectedRegion(reg)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      selectedRegion === reg
                        ? "bg-amber-500/10 border-amber-500 text-amber-400"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {reg}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Selector */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-amber-500 uppercase tracking-wider">
                Kategori Hidangan
              </label>
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-amber-500/10 border-amber-500 text-amber-400"
                        : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Dynamic Items Counter */}
        <div className="flex justify-between items-center mb-8">
          <p className="text-slate-400 text-sm">
            Menampilkan <span className="text-white font-bold">{filteredDishes.length}</span> dari{" "}
            <span className="text-amber-500 font-bold">{culinaryDishes.length}</span> resep otentik
          </p>
        </div>

        {/* Empty State */}
        {filteredDishes.length === 0 && (
          <div className="text-center py-20 bg-slate-950/40 border border-slate-800/80 rounded-3xl space-y-4">
            <div className="bg-slate-900 p-4 rounded-full inline-block text-amber-500">
              <Search className="h-10 w-10 mx-auto" />
            </div>
            <h3 className="text-xl font-bold text-white">Resep Tidak Ditemukan</h3>
            <p className="text-slate-400 max-w-md mx-auto text-sm">
              Kami tidak dapat menemukan resep yang cocok dengan kata kunci atau filter Anda. Silakan coba kata kunci lain atau setel ulang filter Anda.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedRegion("Semua");
                setSelectedCategory("Semua");
              }}
              className="mt-2 px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-sm transition-all"
            >
              Reset Semua Filter
            </button>
          </div>
        )}

        {/* Recipe Grid Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredDishes.map((dish) => (
            <div
              key={dish.id}
              className="group bg-slate-950/60 border border-slate-800 hover:border-amber-500/30 rounded-3xl overflow-hidden flex flex-col h-full shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1.5"
            >
              {/* Card Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                />
                
                {/* Region Badge */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-sm border border-slate-800 px-3 py-1 rounded-xl">
                  <MapPin className="h-3.5 w-3.5 text-amber-500" />
                  <span className="text-[10px] text-white font-extrabold uppercase tracking-wide">
                    {dish.region}
                  </span>
                </div>

                {/* Rating Badge */}
                <div className="absolute bottom-4 right-4 z-10 flex items-center gap-1 bg-slate-950/85 backdrop-blur-sm border border-slate-800 px-2.5 py-1 rounded-lg">
                  <Star className="h-3.5 w-3.5 text-amber-400 fill-amber-400" />
                  <span className="text-xs text-white font-black">{dish.rating}</span>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] text-slate-500 font-extrabold tracking-wider uppercase">
                    <span>{dish.origin}</span>
                    <span className="text-amber-500 font-bold">{dish.category}</span>
                  </div>
                  
                  <h3 className="text-lg font-black text-white group-hover:text-amber-400 transition-colors line-clamp-1">
                    {dish.name}
                  </h3>
                  
                  <p className="text-slate-400 text-xs sm:text-sm font-normal line-clamp-3 leading-relaxed">
                    {dish.history}
                  </p>
                </div>

                {/* Micro Meta Information */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-500 font-bold flex-shrink-0">
                  <div className="flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5 text-amber-500" />
                    <span>{dish.cookTime}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Flame className="h-3.5 w-3.5 text-orange-500" />
                    <span>{dish.difficulty}</span>
                  </div>
                </div>

              </div>

              {/* Click CTA Button */}
              <div className="p-5 pt-0 flex-shrink-0">
                <button
                  onClick={() => onOpenRecipe(dish)}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-slate-900 hover:bg-gradient-to-r hover:from-amber-500 hover:to-orange-500 group-hover:bg-slate-800 hover:text-slate-950 border border-slate-800/80 hover:border-transparent text-slate-300 font-bold rounded-2xl text-xs sm:text-sm transition-all duration-300 cursor-pointer"
                >
                  <Eye className="h-4 w-4" />
                  <span>Lihat Detail Resep</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
