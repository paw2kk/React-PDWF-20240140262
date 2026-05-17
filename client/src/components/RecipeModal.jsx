import React, { useState } from "react";
import { X, Clock, Flame, Users, BookOpen, Layers, Check, Scale } from "lucide-react";

export default function RecipeModal({ dish, onClose }) {
  const [servings, setServings] = useState(dish.defaultServings);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [activeTab, setActiveTab] = useState("ingredients"); // ingredients | steps | history

  if (!dish) return null;

  const handleIncrement = () => {
    setServings((prev) => Math.min(prev + 1, 20));
  };

  const handleDecrement = () => {
    setServings((prev) => Math.max(prev - 1, 1));
  };

  const toggleStep = (index) => {
    if (completedSteps.includes(index)) {
      setCompletedSteps(completedSteps.filter((i) => i !== index));
    } else {
      setCompletedSteps([...completedSteps, index]);
    }
  };

  // Helper to scale amount
  const scaleAmount = (amount, defaultServings, currentServings) => {
    if (typeof amount !== "number" || isNaN(amount)) return amount;
    const scaled = (amount / defaultServings) * currentServings;
    // Format to 1 decimal place if it's not a whole number
    return Number(scaled.toFixed(1)).toString();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-slate-950/80 backdrop-blur-md transition-all duration-300">
      
      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl animate-in fade-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
        
        {/* Banner Image */}
        <div className="relative h-64 sm:h-80 w-full flex-shrink-0">
          <img
            src={dish.image}
            alt={dish.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-slate-950/50" />
          
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 bg-slate-950/70 hover:bg-slate-950 border border-slate-800 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="h-6 w-6" />
          </button>

          {/* Region Badge & Title */}
          <div className="absolute bottom-4 left-6 right-6">
            <span className="inline-block px-3 py-1 bg-amber-500 text-slate-950 text-[10px] font-black rounded-lg uppercase tracking-wider mb-2">
              {dish.origin}
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white drop-shadow-md">
              {dish.name}
            </h2>
          </div>
        </div>

        {/* Quick Info Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-slate-800 bg-slate-950/60 backdrop-blur-sm divide-x divide-slate-800 text-slate-300 flex-shrink-0 text-sm">
          <div className="flex items-center justify-center gap-2 py-3.5">
            <Clock className="h-4 w-4 text-amber-500" />
            <span>Persiapan: {dish.prepTime}</span>
          </div>
          <div className="flex items-center justify-center gap-2 py-3.5">
            <Flame className="h-4 w-4 text-orange-500" />
            <span>Memasak: {dish.cookTime}</span>
          </div>
          <div className="flex items-center justify-center gap-2 py-3.5">
            <Layers className="h-4 w-4 text-emerald-500" />
            <span>Tingkat: {dish.difficulty}</span>
          </div>
          <div className="flex items-center justify-center gap-2 py-3.5">
            <Scale className="h-4 w-4 text-rose-500" />
            <span>{dish.calories}</span>
          </div>
        </div>

        {/* Modal Content Scrollable Area */}
        <div className="p-6 overflow-y-auto flex-grow space-y-6 scrollbar-thin scrollbar-thumb-slate-800">
          
          {/* Tabs header */}
          <div className="flex border-b border-slate-800 gap-6 text-sm sm:text-base font-semibold">
            <button
              onClick={() => setActiveTab("ingredients")}
              className={`pb-3 border-b-2 transition-all cursor-pointer ${
                activeTab === "ingredients"
                  ? "border-amber-500 text-amber-400"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              Bahan-Bahan ({servings} Porsi)
            </button>
            <button
              onClick={() => setActiveTab("steps")}
              className={`pb-3 border-b-2 transition-all cursor-pointer ${
                activeTab === "steps"
                  ? "border-amber-500 text-amber-400"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              Langkah Pembuatan ({completedSteps.length}/{dish.instructions.length})
            </button>
            <button
              onClick={() => setActiveTab("history")}
              className={`pb-3 border-b-2 transition-all cursor-pointer ${
                activeTab === "history"
                  ? "border-amber-500 text-amber-400"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              Cerita & Asal-usul
            </button>
          </div>

          {/* TAB 1: Ingredients with dynamic Portion Controller */}
          {activeTab === "ingredients" && (
            <div className="space-y-6 animate-in fade-in duration-200">
              
              {/* Servings Modifier Banner */}
              <div className="bg-slate-950/60 border border-slate-800 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="font-bold text-slate-200 text-sm sm:text-base flex items-center gap-1.5">
                    <Users className="h-5 w-5 text-amber-500" />
                    Sesuaikan Porsi Resep Anda
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Jumlah bahan di bawah akan diperbarui otomatis sesuai porsi pilihan.
                  </p>
                </div>
                <div className="flex items-center gap-4 bg-slate-900 border border-slate-800 px-3 py-2 rounded-xl">
                  <button
                    onClick={handleDecrement}
                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-50 cursor-pointer"
                    disabled={servings <= 1}
                  >
                    <span className="block text-lg font-black leading-none w-5 h-5 text-center">-</span>
                  </button>
                  <span className="text-lg font-bold text-white min-w-[3ch] text-center">
                    {servings} <span className="text-xs text-slate-400 font-medium">Porsi</span>
                  </span>
                  <button
                    onClick={handleIncrement}
                    className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-50 cursor-pointer"
                    disabled={servings >= 20}
                  >
                    <span className="block text-lg font-black leading-none w-5 h-5 text-center">+</span>
                  </button>
                </div>
              </div>

              {/* Ingredients List Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {dish.ingredients.map((ing, idx) => (
                  <div
                    key={idx}
                    className="flex justify-between items-center bg-slate-950/30 border border-slate-800/40 px-4 py-3 rounded-xl hover:border-slate-800 transition-colors"
                  >
                    <span className="text-slate-300 font-medium text-sm sm:text-base">{ing.name}</span>
                    <span className="text-amber-400 font-bold bg-amber-500/10 px-2.5 py-1 rounded-lg text-xs sm:text-sm whitespace-nowrap">
                      {scaleAmount(ing.amount, dish.defaultServings, servings)} {ing.unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 2: Step by step instructions with Checkbox Interaction */}
          {activeTab === "steps" && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <p className="text-xs text-slate-400 flex items-center gap-1">
                <BookOpen className="h-4 w-4 text-amber-500" />
                Ketuk setiap langkah di bawah untuk menandai progres memasak Anda.
              </p>
              
              <div className="space-y-3">
                {dish.instructions.map((step, idx) => {
                  const isDone = completedSteps.includes(idx);
                  return (
                    <div
                      key={idx}
                      onClick={() => toggleStep(idx)}
                      className={`flex gap-4 p-4 rounded-2xl border transition-all cursor-pointer select-none ${
                        isDone
                          ? "bg-emerald-500/5 border-emerald-500/30 opacity-70"
                          : "bg-slate-950/40 border-slate-800/80 hover:border-slate-700"
                      }`}
                    >
                      {/* Checkbox badge */}
                      <div className="flex-shrink-0">
                        <div
                          className={`w-6 h-6 rounded-full flex items-center justify-center border transition-all ${
                            isDone
                              ? "bg-emerald-500 border-emerald-500 text-slate-950"
                              : "border-slate-600 text-transparent"
                          }`}
                        >
                          <Check className="h-4 w-4 stroke-[3]" />
                        </div>
                      </div>

                      {/* Step description */}
                      <div>
                        <span className={`block text-xs font-bold uppercase tracking-wider mb-0.5 ${
                          isDone ? "text-emerald-500" : "text-amber-500"
                        }`}>
                          Langkah {idx + 1}
                        </span>
                        <p className={`text-sm sm:text-base leading-relaxed ${
                          isDone ? "text-slate-400 line-through" : "text-slate-200"
                        }`}>
                          {step}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: History & Description */}
          {activeTab === "history" && (
            <div className="space-y-4 animate-in fade-in duration-200 text-slate-300 leading-relaxed text-sm sm:text-base p-2">
              <div className="bg-slate-950/40 border border-slate-800/60 p-6 rounded-2xl">
                <h4 className="font-extrabold text-white text-lg sm:text-xl mb-3 border-b border-slate-800 pb-2">
                  Kisah di Balik Piring: {dish.name}
                </h4>
                <p className="text-slate-300 font-normal leading-relaxed text-sm sm:text-base">
                  {dish.history}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <div className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-400 font-semibold">
                    Kategori: <span className="text-white font-bold">{dish.category}</span>
                  </div>
                  <div className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-400 font-semibold">
                    Profil Rasa: <span className="text-white font-bold">{dish.flavor}</span>
                  </div>
                  <div className="px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-400 font-semibold">
                    Wilayah: <span className="text-white font-bold">{dish.region}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex justify-end gap-3 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white rounded-xl text-sm font-semibold transition-colors cursor-pointer"
          >
            Tutup
          </button>
          {activeTab === "ingredients" && (
            <button
              onClick={() => setActiveTab("steps")}
              className="px-6 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold rounded-xl text-sm transition-all hover:scale-105 cursor-pointer"
            >
              Mulai Memasak
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
