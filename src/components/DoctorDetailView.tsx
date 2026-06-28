import React, { useState } from 'react';
import { ChevronLeft, Star, Calendar, Clock, Stethoscope, Award, ShieldAlert, CheckCircle, Wallet, ArrowLeft } from 'lucide-react';
import { Doctor, Appointment, Patient } from '../types';
import { getDoctors, getAppointments, saveAppointments, getPatients, savePatients, addLog, addNotification } from '../utils/storage';

interface DoctorDetailViewProps {
  doctorId: string;
  onBack: () => void;
  userSession: { role: 'patient' | 'admin'; data: any } | null;
  onOpenAuth: (tab: 'login' | 'register') => void;
  onBookingSuccess: () => void;
}

export default function DoctorDetailView({
  doctorId,
  onBack,
  userSession,
  onOpenAuth,
  onBookingSuccess,
}: DoctorDetailViewProps) {
  const doctors = getDoctors();
  const doctor = doctors.find((d) => d.id === doctorId);

  if (!doctor) {
    return (
      <div className="pt-32 pb-16 text-center">
        <p className="text-red-500">Dokter tidak ditemukan.</p>
        <button onClick={onBack} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl">Kembali</button>
      </div>
    );
  }

  // Interactive schedule calendar state
  const [selectedDay, setSelectedDay] = useState<string>('');
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [patientNote, setPatientNote] = useState<string>('');
  
  // Status states
  const [bookingError, setBookingError] = useState<string>('');
  const [bookingSuccessMsg, setBookingSuccessMsg] = useState<string>('');

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError('');
    setBookingSuccessMsg('');

    if (!userSession) {
      setBookingError('Silakan masuk (login) terlebih dahulu sebagai pasien untuk membuat janji temu.');
      onOpenAuth('login');
      return;
    }

    if (userSession.role !== 'patient') {
      setBookingError('Hanya akun pasien yang diperbolehkan membuat janji temu.');
      return;
    }

    if (!selectedDay || !selectedSlot) {
      setBookingError('Silakan pilih Hari dan Slot Waktu praktik terlebih dahulu.');
      return;
    }

    const currentPatient: Patient = userSession.data;
    const patients = getPatients();
    const patientIndex = patients.findIndex((p) => p.id === currentPatient.id);

    if (patientIndex === -1) {
      setBookingError('Data pasien tidak valid. Silakan coba login kembali.');
      return;
    }

    const patientData = patients[patientIndex];

    // Check balance
    if (patientData.balance < doctor.price) {
      setBookingError(`Saldo e-wallet Anda tidak mencukupi. Tarif: Rp ${doctor.price.toLocaleString('id-ID')}, Saldo Anda: Rp ${patientData.balance.toLocaleString('id-ID')}. Silakan melakukan top-up di Dashboard Anda.`);
      return;
    }

    // Deduct balance
    patientData.balance -= doctor.price;
    patients[patientIndex] = patientData;
    savePatients(patients);

    // Create Appointment
    // Generate simple date string: let's pick a simulated future date matching the day
    const dayMap: { [key: string]: number } = { Senin: 1, Selasa: 2, Rabu: 3, Kamis: 4, Jumat: 5, Sabtu: 6 };
    const today = new Date();
    const todayDay = today.getDay();
    const targetDayNum = dayMap[selectedDay] || 1;
    let daysDiff = targetDayNum - todayDay;
    if (daysDiff <= 0) daysDiff += 7; // force next week if day already passed today
    
    const appointmentDate = new Date();
    appointmentDate.setDate(today.getDate() + daysDiff);
    const dateStr = appointmentDate.toISOString().split('T')[0];

    const appointments = getAppointments();
    const newAppointment: Appointment = {
      id: `apt-${Date.now()}`,
      patientId: patientData.id,
      patientName: patientData.name,
      doctorId: doctor.id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      date: dateStr,
      time: selectedSlot,
      status: 'Menunggu',
      paymentStatus: 'Lunas',
      price: doctor.price,
      notes: patientNote || 'Pemeriksaan rutin keluhan pasien.',
      createdAt: new Date().toISOString()
    };

    appointments.push(newAppointment);
    saveAppointments(appointments);

    // Log & Notification
    addLog('success', `Janji temu baru terkonfirmasi: ${patientData.name} dengan ${doctor.name}`);
    addNotification(
      'Janji Temu Terkonfirmasi 🗓️',
      `Janji temu dengan ${doctor.name} pada ${selectedDay}, ${dateStr} jam ${selectedSlot} berhasil dibuat. Pembayaran Rp ${doctor.price.toLocaleString('id-ID')} lunas.`,
      'success'
    );

    // Update userSession state in parent
    userSession.data.balance = patientData.balance;

    setBookingSuccessMsg(`Selamat! Janji temu berhasil dijadwalkan pada hari ${selectedDay} (${dateStr}) jam ${selectedSlot}. Saldo Anda berhasil dipotong sebesar Rp ${doctor.price.toLocaleString('id-ID')}.`);
    
    // Clear selections
    setSelectedDay('');
    setSelectedSlot('');
    setPatientNote('');

    setTimeout(() => {
      onBookingSuccess();
    }, 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 space-y-12">
      
      {/* Back button */}
      <button
        onClick={onBack}
        id="btn-back-to-doctors"
        className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 group transition-colors"
      >
        <ArrowLeft className="w-5 h-5 group-hover:translate-x-[-2px] transition-transform" /> Kembali ke Daftar Dokter
      </button>

      {/* Grid: Left Column (Doctor Profile Info), Right Column (Interactive Booking) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left: Doctor Information Panel (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Main Info Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-[32px] p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row gap-6">
            <div className="w-full sm:w-44 h-52 rounded-2xl overflow-hidden shrink-0 bg-slate-100 border border-slate-100 dark:border-slate-800">
              <img
                src={doctor.image}
                alt={doctor.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="space-y-4 flex-1">
              <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/30 border border-blue-100/50 dark:border-blue-900/30 text-[11px] font-black text-blue-600 dark:text-cyan-400 uppercase tracking-wider">
                Spesialis {doctor.specialty}
              </span>
              <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white leading-tight">{doctor.name}</h2>
              <div className="flex items-center gap-4 text-xs text-slate-400">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-bold text-slate-700 dark:text-slate-200">{doctor.rating}</span>
                  <span>({doctor.reviews.length} Ulasan)</span>
                </div>
                <span>&bull;</span>
                <div className="flex items-center gap-1">
                  <Award className="w-4 h-4 text-emerald-500" />
                  <span>Pengalaman <strong>{doctor.experience} Tahun</strong></span>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-normal">
                {doctor.bio}
              </p>
            </div>
          </div>

          {/* Certifications Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-[32px] p-6 sm:p-8 shadow-sm space-y-4">
            <h3 className="font-black text-base text-slate-850 dark:text-white flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-500" /> Sertifikasi & Kredensial Medis
            </h3>
            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
              {doctor.certifications.map((cert, index) => (
                <li key={index} className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold shrink-0">&bull;</span>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Review List Card */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-[32px] p-6 sm:p-8 shadow-sm space-y-5">
            <h3 className="font-black text-base text-slate-850 dark:text-white flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-400 fill-amber-400" /> Ulasan Pasien Sembuh ({doctor.reviews.length})
            </h3>
            <div className="space-y-4 max-h-72 overflow-y-auto pr-2 custom-scrollbar">
              {doctor.reviews.map((rev) => (
                <div key={rev.id} className="p-4 bg-slate-50 dark:bg-slate-850/50 rounded-2xl border border-slate-100/50 dark:border-slate-800">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-xs text-slate-800 dark:text-slate-200">{rev.patientName}</span>
                    <span className="text-[10px] text-slate-400">{rev.date}</span>
                  </div>
                  <div className="flex gap-0.5 mb-2">
                    {[...Array(Math.round(rev.rating))].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-[11px] sm:text-xs text-slate-600 dark:text-slate-400 leading-relaxed italic">
                    &ldquo;{rev.text}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right: Interactive Booking Portal (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-[32px] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-850 pb-4">
            <h3 className="font-black text-lg text-slate-800 dark:text-white">Reservasi Konsultasi Online</h3>
            <p className="text-[11px] text-slate-400 mt-1">Konfirmasi instan dengan digital payment e-wallet.</p>
          </div>

          {bookingError && (
            <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-xl border border-red-100 dark:border-red-900/50 text-xs font-semibold leading-relaxed">
              {bookingError}
            </div>
          )}

          {bookingSuccessMsg && (
            <div className="p-4 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-xl border border-emerald-100 dark:border-emerald-900/50 text-xs font-bold leading-relaxed flex items-start gap-2.5">
              <CheckCircle className="w-5 h-5 shrink-0 text-emerald-500 mt-0.5" />
              <span>{bookingSuccessMsg}</span>
            </div>
          )}

          <form onSubmit={handleBooking} className="space-y-5">
            
            {/* Step 1: Select Day */}
            <div className="space-y-2">
              <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                1. Pilih Hari Praktik Dokter
              </label>
              <div className="grid grid-cols-3 gap-2">
                {doctor.schedule.map((sch) => (
                  <button
                    key={sch.day}
                    type="button"
                    onClick={() => {
                      setSelectedDay(sch.day);
                      setSelectedSlot('');
                    }}
                    className={`p-3 text-xs font-bold rounded-xl border text-center transition-all ${
                      selectedDay === sch.day
                        ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-cyan-400'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <Calendar className="w-4.5 h-4.5 mx-auto mb-1 opacity-70" />
                    {sch.day}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Select Slot */}
            {selectedDay && (
              <div className="space-y-2 animate-fade-in">
                <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  2. Pilih Jam Konsultasi
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {doctor.schedule
                    .find((s) => s.day === selectedDay)
                    ?.slots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`p-2.5 text-[11px] font-bold rounded-xl border text-center transition-all flex items-center justify-center gap-1.5 ${
                          selectedSlot === slot
                            ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-cyan-400'
                            : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
                        }`}
                      >
                        <Clock className="w-3.5 h-3.5 opacity-60" /> {slot}
                      </button>
                    ))}
                </div>
              </div>
            )}

            {/* Step 3: Symptom note */}
            <div className="space-y-2">
              <label className="block text-xs font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                3. Deskripsi Keluhan Medis (Opsional)
              </label>
              <textarea
                value={patientNote}
                onChange={(e) => setPatientNote(e.target.value)}
                placeholder="Tulis keluhan utama, alergi obat, atau obat-obatan rutin yang sedang Anda konsumsi..."
                rows={3}
                className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 text-xs resize-none"
              ></textarea>
            </div>

            {/* Cost and Balance Summary */}
            <div className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl space-y-2.5 border border-slate-100 dark:border-slate-800/60">
              <div className="flex justify-between text-xs text-slate-500">
                <span>Biaya Konsultasi</span>
                <span className="font-bold text-slate-800 dark:text-white">Rp {doctor.price.toLocaleString('id-ID')}</span>
              </div>
              
              {userSession && userSession.role === 'patient' && (
                <div className="flex justify-between text-xs text-slate-500 pt-2 border-t border-slate-200/50 dark:border-slate-850">
                  <span>E-Wallet Pasien</span>
                  <span className={`font-bold flex items-center gap-1 ${
                    userSession.data.balance >= doctor.price ? 'text-emerald-500' : 'text-red-500'
                  }`}>
                    <Wallet className="w-3.5 h-3.5" /> Rp {userSession.data.balance.toLocaleString('id-ID')}
                  </span>
                </div>
              )}
            </div>

            {/* Submit button */}
            <button
              type="submit"
              id="btn-confirm-appointment"
              className="w-full py-4 text-xs font-extrabold text-white bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 rounded-2xl shadow-lg shadow-blue-500/10 hover:shadow-xl hover:scale-[1.01] transition-all duration-300"
            >
              Bayar & Konfirmasi Janji Temu
            </button>
          </form>

          {/* Secure disclaimer */}
          <div className="text-[10px] text-slate-400 leading-relaxed text-center flex items-center justify-center gap-1">
            <ShieldAlert className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> Data medis dan resep dilindungi undang-undang kerahasiaan pasien.
          </div>

        </div>

      </div>

    </div>
  );
}
