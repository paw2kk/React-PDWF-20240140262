import React, { useState } from "react";
import { Calendar, User, Mail, Phone, Clock, ArrowRight, ShieldCheck, ChevronRight, X } from "lucide-react";
import { virtualClasses } from "../data/culinaryData";

export default function CookingClass() {
  const [classesList, setClassesList] = useState(virtualClasses);
  const [selectedClass, setSelectedClass] = useState(null); // class object when modal is open
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [formErrors, setFormErrors] = useState({});
  const [isSuccess, setIsSuccess] = useState(false);

  const handleOpenForm = (cls) => {
    if (cls.spotsLeft <= 0) return;
    setSelectedClass(cls);
    setFormData({ name: "", email: "", phone: "" });
    setFormErrors({});
    setIsSuccess(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (formErrors[name]) {
      setFormErrors({ ...formErrors, [name]: "" });
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = "Nama lengkap wajib diisi";
    if (!formData.email.trim()) {
      errors.email = "Email wajib diisi";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Format email tidak valid";
    }
    if (!formData.phone.trim()) {
      errors.phone = "Nomor telepon wajib diisi";
    } else if (!/^[0-9+]{8,15}$/.test(formData.phone.replace(/[\s-]/g, ""))) {
      errors.phone = "Nomor telepon tidak valid (min 8-15 digit)";
    }
    return errors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    // Success flow: Simulate reservation
    setIsSuccess(true);

    // Decrease spots left dynamically
    setClassesList((prevList) =>
      prevList.map((cls) =>
        cls.id === selectedClass.id
          ? { ...cls, spotsLeft: Math.max(0, cls.spotsLeft - 1) }
          : cls
      )
    );
  };

  return (
    <section id="kelas" className="py-24 bg-slate-900 text-white relative">
      <div className="absolute top-1/4 right-0 w-80 h-80 bg-orange-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs uppercase font-extrabold tracking-widest text-orange-500 px-3 py-1.5 rounded-full bg-orange-500/10 inline-block border border-orange-500/20">
            Akademi Memasak
          </span>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Kelas Kuliner Virtual Eksklusif
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Pelajari teknik memasak rahasia dari chef profesional langsung dari dapur Anda sendiri. Kelas virtual interaktif lengkap dengan tanya-jawab langsung.
          </p>
        </div>

        {/* Classes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {classesList.map((cls) => (
            <div
              key={cls.id}
              className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden flex flex-col shadow-xl hover:shadow-2xl transition-all duration-300 hover:border-slate-700 group"
            >
              {/* Cover Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={cls.image}
                  alt={cls.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
                
                {/* Difficulty level badge */}
                <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-sm border border-slate-800 px-3 py-1 rounded-xl">
                  <span className="text-[10px] text-amber-500 font-extrabold uppercase tracking-wider">
                    {cls.level}
                  </span>
                </div>

                {/* Spot warning badge */}
                {cls.spotsLeft <= 5 && cls.spotsLeft > 0 && (
                  <div className="absolute top-4 right-4 bg-rose-500 text-slate-950 px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider animate-pulse">
                    Tersisa {cls.spotsLeft} Slot!
                  </div>
                )}
                {cls.spotsLeft === 0 && (
                  <div className="absolute top-4 right-4 bg-slate-800 text-slate-400 px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider">
                    Habis Terjual
                  </div>
                )}
              </div>

              {/* Class Info */}
              <div className="p-6 flex-grow flex flex-col justify-between space-y-6">
                <div className="space-y-3">
                  <span className="text-xs text-orange-500 font-bold block">{cls.chef}</span>
                  <h3 className="text-xl font-extrabold text-white group-hover:text-amber-400 transition-colors line-clamp-2">
                    {cls.title}
                  </h3>
                  
                  {/* Meta Time/Date */}
                  <div className="space-y-2 pt-2 text-slate-400 text-xs sm:text-sm font-semibold">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-orange-500" />
                      <span>{cls.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-orange-500" />
                      <span>{cls.time}</span>
                    </div>
                  </div>
                </div>

                {/* Pricing & CTA */}
                <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                  <div>
                    <span className="block text-[10px] text-slate-500 uppercase font-bold tracking-wider">Biaya Investasi</span>
                    <span className="text-lg font-black text-white">{cls.price}</span>
                  </div>
                  
                  <button
                    onClick={() => handleOpenForm(cls)}
                    disabled={cls.spotsLeft <= 0}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      cls.spotsLeft > 0
                        ? "bg-orange-500 hover:bg-orange-600 text-slate-950 hover:scale-105 active:scale-95"
                        : "bg-slate-800 text-slate-500 cursor-not-allowed"
                    }`}
                  >
                    <span>{cls.spotsLeft > 0 ? "Daftar Kelas" : "Penuh"}</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* Modal Booking Form Sheet */}
        {selectedClass && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 duration-200">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedClass(null)}
                className="absolute top-4 right-4 p-1.5 bg-slate-950/70 hover:bg-slate-950 border border-slate-800 rounded-full text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              {/* Form Content */}
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-orange-500 font-extrabold uppercase tracking-wider block">
                      Pendaftaran Kelas
                    </span>
                    <h3 className="text-xl font-extrabold text-white leading-tight">
                      {selectedClass.title}
                    </h3>
                    <p className="text-xs text-slate-400">
                      Isi data diri Anda di bawah untuk mengamankan slot belajar virtual Anda.
                    </p>
                  </div>

                  {/* Inputs */}
                  <div className="space-y-4">
                    {/* Name input */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Nama Lengkap
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <input
                          type="text"
                          name="name"
                          placeholder="Masukkan nama lengkap"
                          value={formData.name}
                          onChange={handleInputChange}
                          className={`w-full pl-10 pr-4 py-2.5 bg-slate-950 border focus:outline-none rounded-xl text-sm ${
                            formErrors.name ? "border-rose-500" : "border-slate-800 focus:border-orange-500"
                          }`}
                        />
                      </div>
                      {formErrors.name && (
                        <p className="text-rose-500 text-[10px] font-semibold">{formErrors.name}</p>
                      )}
                    </div>

                    {/* Email input */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Alamat Email
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <input
                          type="text"
                          name="email"
                          placeholder="nama@email.com"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full pl-10 pr-4 py-2.5 bg-slate-950 border focus:outline-none rounded-xl text-sm ${
                            formErrors.email ? "border-rose-500" : "border-slate-800 focus:border-orange-500"
                          }`}
                        />
                      </div>
                      {formErrors.email && (
                        <p className="text-rose-500 text-[10px] font-semibold">{formErrors.email}</p>
                      )}
                    </div>

                    {/* Phone input */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                        Nomor WhatsApp
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
                        <input
                          type="text"
                          name="phone"
                          placeholder="08123456xxx"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className={`w-full pl-10 pr-4 py-2.5 bg-slate-950 border focus:outline-none rounded-xl text-sm ${
                            formErrors.phone ? "border-rose-500" : "border-slate-800 focus:border-orange-500"
                          }`}
                        />
                      </div>
                      {formErrors.phone && (
                        <p className="text-rose-500 text-[10px] font-semibold">{formErrors.phone}</p>
                      )}
                    </div>
                  </div>

                  {/* Submission Row */}
                  <div className="flex gap-3 justify-end pt-2">
                    <button
                      type="button"
                      onClick={() => setSelectedClass(null)}
                      className="px-5 py-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 rounded-xl text-xs font-semibold text-slate-300 transition-colors"
                    >
                      Batal
                    </button>
                    <button
                      type="submit"
                      className="flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-orange-500 to-rose-500 text-slate-950 font-black rounded-xl text-xs transition-all hover:scale-105 active:scale-95 cursor-pointer"
                    >
                      <span>Konfirmasi & Bayar</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              ) : (
                // SUCCESS SCREEN
                <div className="text-center py-6 space-y-6 animate-in fade-in duration-300">
                  <div className="mx-auto w-16 h-16 bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 p-4 rounded-full flex items-center justify-center">
                    <ShieldCheck className="h-8 w-8 stroke-[2.5]" />
                  </div>
                  
                  <div className="space-y-2">
                    <h3 className="text-xl font-extrabold text-white">
                      Pendaftaran Berhasil!
                    </h3>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
                      Terima kasih <strong className="text-white">{formData.name}</strong>. Tempat belajar Anda di kelas <strong className="text-orange-400">{selectedClass.title}</strong> telah resmi terpesan.
                    </p>
                  </div>

                  {/* Virtual Link detail box */}
                  <div className="bg-slate-950 border border-slate-850 p-4 rounded-2xl text-left space-y-2.5 text-xs text-slate-300 font-semibold">
                    <p className="border-b border-slate-850 pb-1.5 text-slate-400">DETAIL AKSES KELAS:</p>
                    <p>Tanggal: <span className="text-white font-bold">{selectedClass.date}</span></p>
                    <p>Waktu: <span className="text-white font-bold">{selectedClass.time}</span></p>
                    <p className="text-emerald-400">Tautan Zoom Rapat dan resep PDF akan dikirimkan otomatis ke WhatsApp Anda (<span className="text-white">{formData.phone}</span>) & email (<span className="text-white">{formData.email}</span>).</p>
                  </div>

                  <button
                    onClick={() => setSelectedClass(null)}
                    className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold rounded-2xl text-xs transition-colors cursor-pointer"
                  >
                    Tutup Halaman Ini
                  </button>
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
