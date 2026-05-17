import React, { useState } from "react";
import { Star, MessageSquare, Plus, Check, StarOff, Sparkles } from "lucide-react";
import { testimonialReviews } from "../data/culinaryData";

export default function Reviews() {
  const [reviewsList, setReviewsList] = useState(testimonialReviews);
  const [showAddForm, setShowAddForm] = useState(false);
  
  // Custom review form states
  const [newReview, setNewReview] = useState({
    name: "",
    location: "",
    comment: "",
    rating: 5,
    role: "Pecinta Kuliner Nusantara"
  });
  const [hoverRating, setHoverRating] = useState(0);
  const [formError, setFormError] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError("");

    if (!newReview.name.trim() || !newReview.location.trim() || !newReview.comment.trim()) {
      setFormError("Semua bidang wajib diisi.");
      return;
    }

    const createdReview = {
      id: reviewsList.length + 1,
      name: newReview.name,
      role: newReview.role,
      location: newReview.location,
      rating: newReview.rating,
      comment: newReview.comment,
      date: "Hari ini",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" // generic premium profile
    };

    setReviewsList([createdReview, ...reviewsList]);
    setIsSuccess(true);

    // Reset form states
    setTimeout(() => {
      setNewReview({
        name: "",
        location: "",
        comment: "",
        rating: 5,
        role: "Pecinta Kuliner Nusantara"
      });
      setIsSuccess(false);
      setShowAddForm(false);
    }, 1500);
  };

  return (
    <section id="ulasan" className="py-24 bg-slate-950 text-white relative">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-rose-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4 max-w-2xl text-left">
            <span className="text-xs uppercase font-extrabold tracking-widest text-rose-500 px-3 py-1.5 rounded-full bg-rose-500/10 inline-block border border-rose-500/20">
              Kata Pengunjung
            </span>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Apresiasi Cita Rasa Kami
            </h2>
            <p className="text-slate-400 text-sm sm:text-base">
              RasaNusantara dicintai oleh ribuan keluarga, juru masak mandiri, hingga turis asing. Bacalah pengalaman gastronomi mereka atau bagikan ulasan pribadi Anda.
            </p>
          </div>

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-1.5 px-6 py-3.5 bg-gradient-to-r from-rose-500 to-amber-500 text-slate-950 font-black rounded-2xl text-sm transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-lg shadow-rose-500/10"
          >
            <Plus className="h-4.5 w-4.5 stroke-[2.5]" />
            <span>Tulis Ulasan Anda</span>
          </button>
        </div>

        {/* Collapsible Write Review Form */}
        <div
          className={`transition-all duration-500 ease-in-out overflow-hidden ${
            showAddForm ? "max-h-[600px] opacity-100 mb-12" : "max-h-0 opacity-0 mb-0"
          }`}
        >
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-xl mx-auto shadow-2xl">
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-lg font-extrabold text-white border-b border-slate-850 pb-2.5 flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-rose-500" />
                  Bagikan Pengalaman Kuliner Anda
                </h3>

                {formError && (
                  <p className="text-xs text-rose-500 font-semibold bg-rose-500/10 border border-rose-500/20 px-3 py-2 rounded-xl">
                    {formError}
                  </p>
                )}

                {/* Rating star interactive selector */}
                <div className="space-y-2">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Rating Bintang Anda
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({ ...newReview, rating: star })}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="text-2xl transition-transform hover:scale-110 focus:outline-none cursor-pointer"
                      >
                        <Star
                          className={`h-7 w-7 ${
                            star <= (hoverRating || newReview.rating)
                              ? "text-amber-400 fill-amber-400"
                              : "text-slate-700"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name & Location Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Nama Lengkap
                    </label>
                    <input
                      type="text"
                      placeholder="Masukkan nama"
                      value={newReview.name}
                      onChange={(e) => setNewReview({ ...newReview, name: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-950 border border-slate-850 focus:border-rose-500 focus:outline-none rounded-xl text-sm text-slate-200"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Kota & Provinsi
                    </label>
                    <input
                      type="text"
                      placeholder="Cth: Sleman, Yogyakarta"
                      value={newReview.location}
                      onChange={(e) => setNewReview({ ...newReview, location: e.target.value })}
                      className="w-full px-4 py-2.5 bg-slate-950 border border-slate-850 focus:border-rose-500 focus:outline-none rounded-xl text-sm text-slate-200"
                    />
                  </div>
                </div>

                {/* Review Text */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Komentar / Pengalaman
                  </label>
                  <textarea
                    rows="3"
                    placeholder="Ceritakan kepuasan Anda memasak atau menjelajah resep kami..."
                    value={newReview.comment}
                    onChange={(e) => setNewReview({ ...newReview, comment: e.target.value })}
                    className="w-full px-4 py-2.5 bg-slate-950 border border-slate-850 focus:border-rose-500 focus:outline-none rounded-xl text-sm text-slate-200"
                  />
                </div>

                {/* Button actions */}
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddForm(false)}
                    className="px-5 py-2.5 bg-slate-950 hover:bg-slate-850 border border-slate-850 rounded-xl text-xs font-semibold text-slate-400"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-gradient-to-r from-rose-500 to-amber-500 text-slate-950 font-black rounded-xl text-xs transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                  >
                    Kirim Ulasan
                  </button>
                </div>

              </form>
            ) : (
              // Success notice
              <div className="text-center py-8 space-y-4 animate-in fade-in duration-300">
                <div className="mx-auto w-12 h-12 bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center justify-center">
                  <Check className="h-6 w-6 stroke-[3]" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-white text-lg">Ulasan Terkirim!</h4>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
                    Ulasan Anda telah dipublikasikan dan dipajang secara langsung di papan testimonial di bawah.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Reviews Cards List Board */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviewsList.map((review) => (
            <div
              key={review.id}
              className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 flex flex-col justify-between hover:border-rose-500/20 hover:shadow-2xl transition-all duration-300 relative group animate-in slide-in-from-bottom-6 duration-500"
            >
              <div className="space-y-4">
                
                {/* Stars Display */}
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4.5 w-4.5 ${
                        i < review.rating ? "text-amber-400 fill-amber-400" : "text-slate-700"
                      }`}
                    />
                  ))}
                </div>

                <p className="text-slate-300 text-sm sm:text-base font-normal italic leading-relaxed">
                  "{review.comment}"
                </p>

              </div>

              {/* User Bio row */}
              <div className="flex items-center gap-3 pt-6 border-t border-slate-800/80 mt-6 flex-shrink-0">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-11 h-11 object-cover rounded-full border border-slate-850"
                />
                <div>
                  <h4 className="font-bold text-white text-sm sm:text-base group-hover:text-amber-400 transition-colors">
                    {review.name}
                  </h4>
                  <span className="block text-[10px] text-slate-500 font-semibold uppercase">
                    {review.role} • {review.location}
                  </span>
                </div>
              </div>

              {/* Highlight badge for new reviews */}
              {review.date === "Hari ini" && (
                <div className="absolute top-4 right-4 bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full text-[9px] font-black uppercase tracking-wider">
                  Baru
                </div>
              )}

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
