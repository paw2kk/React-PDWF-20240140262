import React, { useState } from "react";
import { Sparkles, ArrowRight, ArrowLeft, RefreshCw, ChefHat, CheckCircle } from "lucide-react";
import { culinaryDishes } from "../data/culinaryData";

export default function FlavorQuiz({ onOpenRecipe }) {
  const [currentStep, setCurrentStep] = useState(0); // 0: Start, 1: Spiciness, 2: Course, 3: Region, 4: Result
  const [answers, setAnswers] = useState({
    spicyPref: "", // spicy, medium, sweet
    courseType: "", // Meat, Soup, Snack, Dessert
    regionType: "" // Sumatera, Jawa, Bali, Bebas
  });
  const [recommendedDish, setRecommendedDish] = useState(null);

  const steps = [
    { title: "Mulai Kuis", desc: "Temukan Cita Rasa Nusantara Anda" },
    { title: "Profil Kepedasan", desc: "Seberapa berani lidah Anda terhadap rasa pedas?" },
    { title: "Jenis Hidangan", desc: "Apa jenis hidangan yang paling menggugah selera Anda saat ini?" },
    { title: "Wilayah Eksplorasi", desc: "Dari wilayah mana cita rasa yang ingin Anda cicipi?" }
  ];

  const handleStart = () => {
    setCurrentStep(1);
  };

  const handleSelectOption = (key, value) => {
    setAnswers({ ...answers, [key]: value });
    // Auto advance after short delay
    setTimeout(() => {
      setCurrentStep((prev) => prev + 1);
    }, 300);
  };

  const calculateRecommendation = () => {
    // Basic recommendation scoring system
    let bestDish = null;
    let highestScore = -1;

    culinaryDishes.forEach((dish) => {
      let score = 0;

      // 1. Spiciness alignment
      const isSpicyFlavor = dish.flavor.toLowerCase().includes("spicy");
      const isSweetFlavor = dish.flavor.toLowerCase().includes("sweet");
      const isSavoryFlavor = dish.flavor.toLowerCase().includes("savory");

      if (answers.spicyPref === "spicy" && isSpicyFlavor) score += 3;
      if (answers.spicyPref === "medium" && isSavoryFlavor) score += 2;
      if (answers.spicyPref === "sweet" && isSweetFlavor) score += 3;

      // 2. Course type alignment
      if (answers.courseType === "Meat" && dish.type === "Meat") score += 4;
      if (answers.courseType === "Soup" && dish.type === "Soup") score += 4;
      if (answers.courseType === "Snack" && (dish.category === "Appetizer" || dish.type === "Savory-Sour-Spicy" || dish.type === "Salad")) score += 4;
      if (answers.courseType === "Dessert" && dish.type === "Dessert") score += 4;

      // 3. Region alignment
      if (answers.regionType === "Sumatera" && dish.region === "Sumatera") score += 3;
      if (answers.regionType === "Jawa" && dish.region === "Jawa") score += 3;
      if (answers.regionType === "Bali" && dish.region === "Bali & Nusa Tenggara") score += 3;
      if (answers.regionType === "Bebas") score += 1;

      if (score > highestScore) {
        highestScore = score;
        bestDish = dish;
      }
    });

    // Fallback if score is somehow 0
    if (!bestDish) {
      bestDish = culinaryDishes[0]; // Rendang as premium fallback
    }

    setRecommendedDish(bestDish);
    setCurrentStep(4);
  };

  const handleReset = () => {
    setAnswers({ spicyPref: "", courseType: "", regionType: "" });
    setRecommendedDish(null);
    setCurrentStep(0);
  };

  // Trigger calculation when step reaches 4 (after region selection)
  React.useEffect(() => {
    if (currentStep === 4 && !recommendedDish) {
      calculateRecommendation();
    }
  }, [currentStep]);

  return (
    <section id="kuis" className="py-24 bg-slate-950 text-white relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-amber-500/5 to-rose-500/5 rounded-full blur-[160px] opacity-30" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="text-xs uppercase font-extrabold tracking-widest text-amber-500 px-3 py-1.5 rounded-full bg-amber-500/10 inline-block border border-amber-500/20">
            Smart Matching
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Kuis Profil Rasa Pintar
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Bingung ingin memasak apa? Jawab 3 pertanyaan sederhana dan kecerdasan buatan RasaNusantara akan merekomendasikan hidangan pusaka terbaik untuk Anda.
          </p>
        </div>

        {/* Quiz Container Box */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          
          {/* Top Progress bar */}
          {currentStep > 0 && currentStep < 4 && (
            <div className="absolute top-0 left-0 w-full bg-slate-950 h-1.5">
              <div
                className="bg-gradient-to-r from-amber-500 to-orange-500 h-full transition-all duration-300"
                style={{ width: `${(currentStep / 3) * 100}%` }}
              />
            </div>
          )}

          {/* STEP 0: Landing / Start page */}
          {currentStep === 0 && (
            <div className="text-center py-8 space-y-8 animate-in fade-in duration-300">
              <div className="mx-auto w-20 h-20 bg-gradient-to-tr from-amber-500 to-orange-500 p-5 rounded-3xl shadow-lg shadow-orange-500/10 flex items-center justify-center">
                <ChefHat className="h-10 w-10 text-slate-950 stroke-[2.5]" />
              </div>
              <div className="space-y-3">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Siap Menemukan Rasa Anda?
                </h3>
                <p className="text-slate-400 text-sm sm:text-base max-w-md mx-auto leading-relaxed">
                  Kuis interaktif ini memetakan preferensi kepedasan, jenis hidangan, dan pulau asal untuk mencocokkan Anda dengan resep yang sempurna.
                </p>
              </div>
              <button
                onClick={handleStart}
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 hover:from-amber-600 hover:to-rose-600 text-slate-950 font-bold rounded-2xl text-base transition-all duration-300 hover:scale-[1.03] shadow-lg active:scale-95 cursor-pointer"
              >
                <span>Mulai Kuis Sekarang</span>
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          )}

          {/* STEP 1: Spiciness Selection */}
          {currentStep === 1 && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div className="space-y-2">
                <span className="text-xs text-amber-500 font-bold uppercase tracking-wider">Pertanyaan 1 dari 3</span>
                <h3 className="text-xl sm:text-2xl font-black text-white">{steps[1].desc}</h3>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  onClick={() => handleSelectOption("spicyPref", "spicy")}
                  className="p-6 bg-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-2xl text-left hover:bg-slate-950/80 transition-all cursor-pointer group"
                >
                  <span className="text-3xl block mb-3">🌶️🌶️🌶️</span>
                  <h4 className="font-extrabold text-white text-base group-hover:text-amber-400 transition-colors">Sangat Pedas</h4>
                  <p className="text-xs text-slate-400 mt-1">Saya suka sensasi gigitan cabai melimpah dan rempah tajam.</p>
                </button>

                <button
                  onClick={() => handleSelectOption("spicyPref", "medium")}
                  className="p-6 bg-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-2xl text-left hover:bg-slate-950/80 transition-all cursor-pointer group"
                >
                  <span className="text-3xl block mb-3">🍗🥥</span>
                  <h4 className="font-extrabold text-white text-base group-hover:text-amber-400 transition-colors">Gurih & Sedang</h4>
                  <p className="text-xs text-slate-400 mt-1">Rasa seimbang, rempah pekat yang menghangatkan namun tidak membakar.</p>
                </button>

                <button
                  onClick={() => handleSelectOption("spicyPref", "sweet")}
                  className="p-6 bg-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-2xl text-left hover:bg-slate-950/80 transition-all cursor-pointer group"
                >
                  <span className="text-3xl block mb-3">🍧🍯</span>
                  <h4 className="font-extrabold text-white text-base group-hover:text-amber-400 transition-colors">Manis & Segar</h4>
                  <p className="text-xs text-slate-400 mt-1">Saya menyukai hidangan manis-gurih lembut atau penutup yang menyegarkan.</p>
                </button>
              </div>

              <button
                onClick={() => setCurrentStep(0)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Kembali</span>
              </button>
            </div>
          )}

          {/* STEP 2: Course Selection */}
          {currentStep === 2 && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div className="space-y-2">
                <span className="text-xs text-amber-500 font-bold uppercase tracking-wider">Pertanyaan 2 dari 3</span>
                <h3 className="text-xl sm:text-2xl font-black text-white">{steps[2].desc}</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => handleSelectOption("courseType", "Meat")}
                  className="p-6 bg-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-2xl text-left hover:bg-slate-950/80 transition-all cursor-pointer group flex items-start gap-4"
                >
                  <span className="text-3xl">🥩</span>
                  <div>
                    <h4 className="font-extrabold text-white text-base group-hover:text-amber-400 transition-colors">Hidangan Utama (Daging/Ayam)</h4>
                    <p className="text-xs text-slate-400 mt-1">Makanan berat kaya protein dengan bumbu pekat meresap.</p>
                  </div>
                </button>

                <button
                  onClick={() => handleSelectOption("courseType", "Soup")}
                  className="p-6 bg-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-2xl text-left hover:bg-slate-950/80 transition-all cursor-pointer group flex items-start gap-4"
                >
                  <span className="text-3xl">🍲</span>
                  <div>
                    <h4 className="font-extrabold text-white text-base group-hover:text-amber-400 transition-colors">Sup Hangat & Berkuah</h4>
                    <p className="text-xs text-slate-400 mt-1">Kuah kaldu gurih berempah aromatik yang menghangatkan tubuh.</p>
                  </div>
                </button>

                <button
                  onClick={() => handleSelectOption("courseType", "Snack")}
                  className="p-6 bg-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-2xl text-left hover:bg-slate-950/80 transition-all cursor-pointer group flex items-start gap-4"
                >
                  <span className="text-3xl">🥗</span>
                  <div>
                    <h4 className="font-extrabold text-white text-base group-hover:text-amber-400 transition-colors">Camilan Gurih / Salad</h4>
                    <p className="text-xs text-slate-400 mt-1">Olahan segar sehat bersiram bumbu kacang atau gorengan gurih.</p>
                  </div>
                </button>

                <button
                  onClick={() => handleSelectOption("courseType", "Dessert")}
                  className="p-6 bg-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-2xl text-left hover:bg-slate-950/80 transition-all cursor-pointer group flex items-start gap-4"
                >
                  <span className="text-3xl">🍧</span>
                  <div>
                    <h4 className="font-extrabold text-white text-base group-hover:text-amber-400 transition-colors">Pencuci Mulut Manis</h4>
                    <p className="text-xs text-slate-400 mt-1">Sensasi manis gula aren dengan kelapa gurih nan dingin memanjakan.</p>
                  </div>
                </button>
              </div>

              <button
                onClick={() => setCurrentStep(1)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Kembali</span>
              </button>
            </div>
          )}

          {/* STEP 3: Region Selection */}
          {currentStep === 3 && (
            <div className="space-y-8 animate-in fade-in duration-200">
              <div className="space-y-2">
                <span className="text-xs text-amber-500 font-bold uppercase tracking-wider">Pertanyaan 3 dari 3</span>
                <h3 className="text-xl sm:text-2xl font-black text-white">{steps[3].desc}</h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  onClick={() => handleSelectOption("regionType", "Sumatera")}
                  className="p-6 bg-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-2xl text-left hover:bg-slate-950/80 transition-all cursor-pointer group flex items-center gap-4"
                >
                  <span className="text-3xl">🏝️</span>
                  <div>
                    <h4 className="font-extrabold text-white text-base group-hover:text-amber-400 transition-colors">Kekayaan Sumatera</h4>
                    <p className="text-xs text-slate-400">Terkenal dengan rasa pedas berani dan rempah santan kental.</p>
                  </div>
                </button>

                <button
                  onClick={() => handleSelectOption("regionType", "Jawa")}
                  className="p-6 bg-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-2xl text-left hover:bg-slate-950/80 transition-all cursor-pointer group flex items-center gap-4"
                >
                  <span className="text-3xl">🌋</span>
                  <div>
                    <h4 className="font-extrabold text-white text-base group-hover:text-amber-400 transition-colors">Eksotisme Jawa</h4>
                    <p className="text-xs text-slate-400">Cita rasa harmonis gurih, manis kecap, dan beraroma aromatik kencur.</p>
                  </div>
                </button>

                <button
                  onClick={() => handleSelectOption("regionType", "Bali")}
                  className="p-6 bg-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-2xl text-left hover:bg-slate-950/80 transition-all cursor-pointer group flex items-center gap-4"
                >
                  <span className="text-3xl">🌅</span>
                  <div>
                    <h4 className="font-extrabold text-white text-base group-hover:text-amber-400 transition-colors">Keindahan Bali & NT</h4>
                    <p className="text-xs text-slate-400">Sensasi Base Gede legendaris dengan cabai rawit pedas tajam alami.</p>
                  </div>
                </button>

                <button
                  onClick={() => handleSelectOption("regionType", "Bebas")}
                  className="p-6 bg-slate-950 border border-slate-800 hover:border-amber-500/40 rounded-2xl text-left hover:bg-slate-950/80 transition-all cursor-pointer group flex items-center gap-4"
                >
                  <span className="text-3xl">🇮🇩</span>
                  <div>
                    <h4 className="font-extrabold text-white text-base group-hover:text-amber-400 transition-colors font-bold">Kejutan Rasa! (Bebas)</h4>
                    <p className="text-xs text-slate-400">Pilihkan rasa terbaik tanpa batasan asal pulau.</p>
                  </div>
                </button>
              </div>

              <button
                onClick={() => setCurrentStep(2)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-300 transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Kembali</span>
              </button>
            </div>
          )}

          {/* STEP 4: Recommendation Results */}
          {currentStep === 4 && recommendedDish && (
            <div className="space-y-8 animate-in zoom-in-95 duration-500">
              <div className="text-center space-y-2">
                <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-400 px-3 py-1.5 rounded-full border border-emerald-500/20 text-xs font-bold uppercase tracking-wider animate-bounce">
                  <CheckCircle className="h-4 w-4" />
                  <span>Kecocokan Sempurna Ditemukan!</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  Rekomendasi Kuliner Anda
                </h3>
              </div>

              {/* Matched Dish Card Display */}
              <div className="grid grid-cols-1 md:grid-cols-12 bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-xl max-w-2xl mx-auto">
                <div className="md:col-span-5 h-48 md:h-full relative">
                  <img
                    src={recommendedDish.image}
                    alt={recommendedDish.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-slate-950 via-slate-950/20 to-transparent" />
                </div>
                <div className="md:col-span-7 p-6 space-y-4 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-amber-500 font-extrabold uppercase tracking-wider block">
                      {recommendedDish.origin}
                    </span>
                    <h4 className="text-xl font-extrabold text-white">
                      {recommendedDish.name}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-3">
                      {recommendedDish.history}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
                    <span>Waktu: <strong className="text-slate-300 font-bold">{recommendedDish.cookTime}</strong></span>
                    <span>Kesulitan: <strong className="text-slate-300 font-bold">{recommendedDish.difficulty}</strong></span>
                  </div>
                </div>
              </div>

              {/* Actions row */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto pt-2">
                <button
                  onClick={() => onOpenRecipe(recommendedDish)}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-slate-950 font-bold rounded-2xl text-sm transition-all hover:scale-105 active:scale-95 cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Buka Resep & Mulai</span>
                </button>

                <button
                  onClick={handleReset}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white font-semibold rounded-2xl text-sm transition-all active:scale-95 cursor-pointer"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Ulangi Kuis</span>
                </button>
              </div>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}
