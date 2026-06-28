import { useState, useEffect } from 'react';
import { User, Wallet, Calendar, ClipboardList, Bell, Plus, Shield, Search, CheckCircle, Clock, AlertCircle, Trash2, HeartPulse, Sparkles, Check } from 'lucide-react';
import { Patient, Appointment, MedicalRecord, Notification } from '../types';
import { getPatients, savePatients, getAppointments, saveAppointments, getRecords, getNotifications, saveNotifications, addLog, addNotification } from '../utils/storage';

interface PatientDashboardProps {
  patient: Patient;
  onLogout: () => void;
}

export default function PatientDashboard({ patient: initialPatient, onLogout }: PatientDashboardProps) {
  const [patient, setPatient] = useState<Patient>(initialPatient);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  
  // Interactive top-up state
  const [topupAmount, setTopupAmount] = useState<string>('');
  const [topupSuccess, setTopupSuccess] = useState<string>('');
  const [activeTab, setActiveTab] = useState<'profil' | 'janji' | 'rekam' | 'notif'>('profil');

  const [viewRecordDetail, setViewRecordDetail] = useState<MedicalRecord | null>(null);

  // Sync data on load and periodically
  const syncDashboardData = () => {
    const patients = getPatients();
    const current = patients.find((p) => p.id === initialPatient.id);
    if (current) {
      setPatient(current);
    }
    
    // Appointments matching this patient
    const allAppts = getAppointments();
    setAppointments(allAppts.filter((a) => a.patientId === initialPatient.id));

    // Records matching this patient
    const allRecords = getRecords();
    setRecords(allRecords.filter((r) => r.patientId === initialPatient.id));

    // Notifications
    setNotifications(getNotifications());
  };

  useEffect(() => {
    syncDashboardData();
    const interval = setInterval(syncDashboardData, 3000);
    return () => clearInterval(interval);
  }, [initialPatient]);

  // Handle Top-Up Simulation
  const handleTopup = (amountPreset?: number) => {
    const value = amountPreset || parseInt(topupAmount);
    if (isNaN(value) || value <= 0) {
      alert('Silakan masukkan jumlah top-up nominal yang valid');
      return;
    }

    const patients = getPatients();
    const idx = patients.findIndex((p) => p.id === patient.id);
    if (idx !== -1) {
      patients[idx].balance += value;
      savePatients(patients);
      setPatient(patients[idx]);
      
      setTopupSuccess(`Top-up Rp ${value.toLocaleString('id-ID')} berhasil ditambahkan secara instan ke e-wallet Medika Anda! 💳`);
      setTopupAmount('');
      
      addLog('success', `Pasien ${patient.name} melakukan Top-Up Wallet sebesar Rp ${value.toLocaleString('id-ID')}`);
      addNotification(
        'Top-up Berhasil 💳',
        `Top-up e-wallet sebesar Rp ${value.toLocaleString('id-ID')} berhasil. Saldo e-wallet Anda sekarang adalah Rp ${patients[idx].balance.toLocaleString('id-ID')}.`,
        'success'
      );

      setTimeout(() => setTopupSuccess(''), 4000);
    }
  };

  // Cancel Appointment and Refund
  const handleCancelAppointment = (apptId: string) => {
    const allAppts = getAppointments();
    const apptIdx = allAppts.findIndex((a) => a.id === apptId);
    
    if (apptIdx !== -1) {
      const appt = allAppts[apptIdx];
      if (appt.status !== 'Menunggu') {
        alert('Hanya janji temu dengan status "Menunggu" yang dapat dibatalkan.');
        return;
      }

      const confirmCancel = window.confirm('Apakah Anda yakin ingin membatalkan janji temu ini? Biaya konsultasi akan dikembalikan penuh ke saldo e-wallet Anda.');
      if (!confirmCancel) return;

      // Update status to Canceled
      appt.status = 'Dibatalkan';
      allAppts[apptIdx] = appt;
      saveAppointments(allAppts);

      // Refund patient
      const patients = getPatients();
      const pIdx = patients.findIndex((p) => p.id === patient.id);
      if (pIdx !== -1) {
        patients[pIdx].balance += appt.price;
        savePatients(patients);
        setPatient(patients[pIdx]);
      }

      addLog('warning', `Pasien ${patient.name} membatalkan janji temu #${appt.id}. Refund Rp ${appt.price.toLocaleString('id-ID')} dilakukan.`);
      addNotification(
        'Janji Temu Dibatalkan & Refund 💸',
        `Janji temu dengan ${appt.doctorName} dibatalkan. Pengembalian dana Rp ${appt.price.toLocaleString('id-ID')} sukses masuk ke e-wallet Anda.`,
        'warning'
      );

      syncDashboardData();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 space-y-10">
      
      {/* Top Welcome Title */}
      <div className="bg-gradient-to-r from-blue-900 to-slate-900 rounded-[32px] p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute right-[-40px] top-[-40px] w-56 h-56 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            {/* Patient Image / Photo */}
            <div className="relative shrink-0">
              {patient.image ? (
                <img
                  src={patient.image}
                  alt={patient.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 rounded-2xl object-cover border-2 border-white/20 shadow-lg"
                />
              ) : (
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 text-white font-black text-xl flex items-center justify-center border-2 border-white/20 shadow-lg">
                  {patient.name.charAt(0)}
                </div>
              )}
              <span className="absolute bottom-[-2px] right-[-2px] block h-4 w-4 rounded-full bg-emerald-500 ring-2 ring-slate-900" title="Satu Sehat Terkoneksi"></span>
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span className="text-[10px] font-extrabold text-cyan-300 uppercase tracking-widest">Dashboard Pasien Digital</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-black text-white">Halo, {patient.name}! 👋</h1>
              <p className="text-xs text-slate-300">Semoga Anda dalam keadaan sehat selalu. NIK: <span className="font-mono text-cyan-300 font-semibold">{patient.nik}</span> &bull; BPJS Aktif</p>
            </div>
          </div>

          {/* Quick Wallet Info */}
          <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex items-center gap-4 shrink-0">
            <div className="p-3 bg-cyan-500/20 text-cyan-300 rounded-xl">
              <Wallet className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] text-slate-300 font-bold uppercase">Saldo Medika E-Wallet</p>
              <p className="text-lg sm:text-xl font-black">Rp {patient.balance.toLocaleString('id-ID')}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Main Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side Navigation (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-[28px] p-5 shadow-sm space-y-1">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block px-3 mb-2">MENU PORTAL</span>
            {[
              { id: 'profil', label: 'Profil Saya', icon: User },
              { id: 'janji', label: 'Janji Temu Dokter', icon: Calendar, badge: appointments.filter((a) => a.status === 'Menunggu').length },
              { id: 'rekam', label: 'Rekam Medis Digital', icon: ClipboardList, badge: records.length },
              { id: 'notif', label: 'Kotak Masuk Medis', icon: Bell, badge: notifications.filter((n) => !n.read).length }
            ].map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id as any)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  activeTab === t.id
                    ? 'bg-blue-600 text-white dark:bg-cyan-500 shadow-md shadow-blue-500/10'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850'
                }`}
              >
                <div className="flex items-center gap-3">
                  <t.icon className="w-4.5 h-4.5" />
                  <span>{t.label}</span>
                </div>
                {t.badge && t.badge > 0 ? (
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    activeTab === t.id ? 'bg-white text-blue-600 dark:text-slate-900' : 'bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-cyan-400'
                  }`}>
                    {t.badge}
                  </span>
                ) : null}
              </button>
            ))}
          </div>

          {/* Quick Deposit Widget */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-[28px] p-6 shadow-sm space-y-4">
            <div>
              <h4 className="font-bold text-sm text-slate-800 dark:text-white">Top-Up Saldo Instan</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">Isi saldo untuk mempercepat booking dokter tanpa kendala.</p>
            </div>

            {topupSuccess && (
              <div className="p-3 text-[10px] font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900/50 rounded-xl leading-relaxed">
                {topupSuccess}
              </div>
            )}

            <div className="space-y-3">
              <input
                type="text"
                value={topupAmount}
                onChange={(e) => setTopupAmount(e.target.value.replace(/\D/g, ''))}
                id="input-topup-amount"
                placeholder="Jumlah (Contoh: 100000)"
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
              />
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleTopup(100000)}
                  className="py-1.5 text-[10px] font-bold border border-slate-200 dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850"
                >
                  + Rp 100K
                </button>
                <button
                  type="button"
                  onClick={() => handleTopup(250000)}
                  className="py-1.5 text-[10px] font-bold border border-slate-200 dark:border-slate-800 rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850"
                >
                  + Rp 250K
                </button>
              </div>
              <button
                type="button"
                onClick={() => handleTopup()}
                id="btn-trigger-topup"
                className="w-full py-2 bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 text-white text-xs font-bold rounded-xl transition-all"
              >
                Top-Up Saldo Sekarang
              </button>
            </div>
          </div>
        </div>

        {/* Right Side Content Panel (8 cols) */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-[28px] p-6 sm:p-8 shadow-sm min-h-[400px]">
          
          {/* TAB 1: PROFILE TAB */}
          {activeTab === 'profil' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 dark:border-slate-850 pb-4">
                <h3 className="font-black text-lg text-slate-800 dark:text-white">Informasi Profil Pasien</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Kelola data demografi Anda untuk kebutuhan pencatatan Satu Sehat.</p>
              </div>

              {/* Visual Profile Hero Card with Avatar Image */}
              <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-slate-850/50 dark:to-slate-900 rounded-3xl border border-blue-100/50 dark:border-slate-800/80">
                <div className="relative shrink-0">
                  {patient.image ? (
                    <img
                      src={patient.image}
                      alt={patient.name}
                      referrerPolicy="no-referrer"
                      className="w-24 h-24 rounded-2xl object-cover border-4 border-white dark:border-slate-800 shadow-xl"
                    />
                  ) : (
                    <div className="w-24 h-24 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white font-black text-3xl flex items-center justify-center border-4 border-white dark:border-slate-800 shadow-xl">
                      {patient.name.charAt(0)}
                    </div>
                  )}
                  <span className="absolute bottom-1 right-1 block h-5 w-5 rounded-full bg-emerald-500 ring-4 ring-white dark:ring-slate-850" title="Koneksi Satu Sehat Terverifikasi"></span>
                </div>
                
                <div className="text-center sm:text-left space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-black uppercase bg-emerald-50 dark:bg-emerald-950/30 text-emerald-600 dark:text-emerald-400 border border-emerald-100/50 dark:border-emerald-900/50">
                    <Check className="w-3.5 h-3.5" /> Profil Satu Sehat Terverifikasi
                  </div>
                  <h2 className="text-xl font-extrabold text-slate-850 dark:text-white">{patient.name}</h2>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    ID Rekam Medis: <span className="font-mono font-bold text-blue-600 dark:text-cyan-400">{patient.id.toUpperCase()}</span> &bull; Status: <span className="text-emerald-600 dark:text-emerald-400 font-bold">Pasien Aktif</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs leading-relaxed">
                <div className="space-y-1 p-4 bg-slate-50 dark:bg-slate-850/50 rounded-2xl border border-slate-100/50 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[9px] block">Nama Lengkap Pasien</span>
                  <span className="font-extrabold text-sm text-slate-850 dark:text-white">{patient.name}</span>
                </div>
                
                <div className="space-y-1 p-4 bg-slate-50 dark:bg-slate-850/50 rounded-2xl border border-slate-100/50 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[9px] block">Username Portal</span>
                  <span className="font-extrabold text-sm text-slate-850 dark:text-white">{patient.username}</span>
                </div>

                <div className="space-y-1 p-4 bg-slate-50 dark:bg-slate-850/50 rounded-2xl border border-slate-100/50 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[9px] block">Nomor Induk Kependudukan (NIK)</span>
                  <span className="font-extrabold text-sm text-slate-850 dark:text-white">{patient.nik}</span>
                </div>

                <div className="space-y-1 p-4 bg-slate-50 dark:bg-slate-850/50 rounded-2xl border border-slate-100/50 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[9px] block">Email Resmi</span>
                  <span className="font-extrabold text-sm text-slate-850 dark:text-white">{patient.email}</span>
                </div>

                <div className="space-y-1 p-4 bg-slate-50 dark:bg-slate-850/50 rounded-2xl border border-slate-100/50 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[9px] block">Nomor Telepon (WhatsApp)</span>
                  <span className="font-extrabold text-sm text-slate-850 dark:text-white">{patient.phone}</span>
                </div>

                <div className="space-y-1 p-4 bg-slate-50 dark:bg-slate-850/50 rounded-2xl border border-slate-100/50 dark:border-slate-800">
                  <span className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[9px] block">Tanggal Lahir & Gender</span>
                  <span className="font-extrabold text-sm text-slate-850 dark:text-white">{patient.dob} &bull; {patient.gender}</span>
                </div>
              </div>

              <div className="space-y-1 p-4 bg-slate-50 dark:bg-slate-850/50 rounded-2xl border border-slate-100/50 dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400 font-bold uppercase text-[9px] block">Alamat Tinggal Sesuai KTP</span>
                <span className="font-extrabold text-xs text-slate-700 dark:text-slate-300">{patient.address}</span>
              </div>
            </div>
          )}

          {/* TAB 2: APPOINTMENTS TAB */}
          {activeTab === 'janji' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 dark:border-slate-850 pb-4">
                <h3 className="font-black text-lg text-slate-800 dark:text-white">Daftar Janji Temu Dokter</h3>
                <p className="text-xs text-slate-400 mt-1">Pantau, jadwalkan, atau batalkan konsultasi medis terjadwal Anda.</p>
              </div>

              {appointments.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  Tidak ada janji temu dokter yang dijadwalkan saat ini.
                </div>
              ) : (
                <div className="space-y-4">
                  {appointments.map((appt) => {
                    const isPending = appt.status === 'Menunggu';
                    return (
                      <div
                        key={appt.id}
                        className="p-4 bg-slate-50 dark:bg-slate-850/50 rounded-2xl border border-slate-100/50 dark:border-slate-800 space-y-4"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[9px] font-bold text-slate-400 uppercase">Spesialis {appt.specialty}</span>
                            <h4 className="font-extrabold text-sm text-slate-800 dark:text-white mt-0.5">{appt.doctorName}</h4>
                          </div>
                          
                          <div className="flex items-center gap-1.5">
                            {appt.status === 'Menunggu' && (
                              <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400 flex items-center gap-1">
                                <Clock className="w-3 h-3" /> MENUNGGU JADWAL
                              </span>
                            )}
                            {appt.status === 'Selesai' && (
                              <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400 flex items-center gap-1">
                                <CheckCircle className="w-3 h-3" /> KONSULTASI SELESAI
                              </span>
                            )}
                            {appt.status === 'Dibatalkan' && (
                              <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-red-50 text-red-600 dark:bg-red-950/30 dark:text-red-400 flex items-center gap-1">
                                <AlertCircle className="w-3 h-3" /> DIBATALKAN
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-[11px] bg-white dark:bg-slate-900/50 p-3 rounded-xl border border-slate-100 dark:border-slate-800/80">
                          <div>
                            <span className="text-slate-400 block font-semibold">TANGGAL</span>
                            <span className="font-bold text-slate-700 dark:text-slate-300">{appt.date}</span>
                          </div>
                          <div>
                            <span className="text-slate-400 block font-semibold">JAM KONSULTASI</span>
                            <span className="font-bold text-slate-700 dark:text-slate-300">{appt.time}</span>
                          </div>
                        </div>

                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="font-bold text-slate-600 dark:text-slate-300">Catatan Keluhan:</span> {appt.notes}
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-slate-200/50 dark:border-slate-800/50">
                          <div className="text-[11px]">
                            <span className="text-slate-400 font-semibold block leading-none">BIAYA TERBAYAR (LUNAS)</span>
                            <span className="font-black text-slate-800 dark:text-slate-200">Rp {appt.price.toLocaleString('id-ID')}</span>
                          </div>

                          {isPending && (
                            <button
                              onClick={() => handleCancelAppointment(appt.id)}
                              className="px-3.5 py-1.5 text-xs font-bold text-red-600 hover:text-white border border-red-200 dark:border-red-900/50 hover:bg-red-600 rounded-lg flex items-center gap-1.5 transition-all"
                            >
                              <Trash2 className="w-3.5 h-3.5" /> Batalkan Janji
                            </button>
                          )}
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: MEDICAL RECORDS TAB */}
          {activeTab === 'rekam' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 dark:border-slate-850 pb-4">
                <h3 className="font-black text-lg text-slate-800 dark:text-white">Rekam Medis Digital Pasien</h3>
                <p className="text-xs text-slate-400 mt-1">Akses aman dan rahasia riwayat pemeriksaan medis digital Anda.</p>
              </div>

              {records.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  Belum ada rekam medis digital yang tercatat di portal Anda.
                </div>
              ) : (
                <div className="space-y-4">
                  {records.map((rec) => (
                    <div
                      key={rec.id}
                      className="p-5 bg-slate-50 dark:bg-slate-850/50 border border-slate-100/50 dark:border-slate-800 rounded-2xl space-y-4"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase block">{rec.date}</span>
                          <h4 className="font-extrabold text-sm text-slate-800 dark:text-white mt-0.5">Pemeriksaan Rawat Jalan</h4>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-cyan-400 border border-blue-100 dark:border-blue-900/40 uppercase">
                          Satu Sehat Terkoneksi
                        </span>
                      </div>

                      <div className="space-y-2 text-xs">
                        <div>
                          <span className="text-slate-400 font-bold block uppercase text-[9px]">DOKTER PEMERIKSA</span>
                          <span className="font-extrabold text-slate-700 dark:text-slate-200">{rec.doctorName}</span>
                        </div>
                        
                        <div>
                          <span className="text-slate-400 font-bold block uppercase text-[9px]">DIAGNOSA MEDIS</span>
                          <span className="font-extrabold text-slate-800 dark:text-white text-sm bg-blue-500/5 px-2 py-0.5 rounded border border-blue-500/10 inline-block">{rec.diagnosis}</span>
                        </div>

                        <div>
                          <span className="text-slate-400 font-bold block uppercase text-[9px]">TERAPI KLINIS</span>
                          <span className="text-slate-600 dark:text-slate-300 leading-relaxed block">{rec.therapy}</span>
                        </div>

                        <div>
                          <span className="text-slate-400 font-bold block uppercase text-[9px]">RESEP ELEKTRONIK (E-PRESCRIPTION)</span>
                          <span className="text-slate-800 dark:text-slate-200 leading-relaxed block font-semibold">{rec.prescription}</span>
                        </div>

                        {rec.notes && (
                          <div className="p-2.5 bg-yellow-500/5 border border-yellow-500/10 rounded-lg text-[11px] text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                            <span className="font-bold text-amber-600 dark:text-amber-400">Catatan Tambahan:</span> {rec.notes}
                          </div>
                        )}

                        {rec.labResultUrl && (
                          <div className="pt-2">
                            <button
                              type="button"
                              onClick={() => setViewRecordDetail(rec)}
                              className="text-xs font-bold text-blue-600 dark:text-cyan-400 hover:underline flex items-center gap-1"
                            >
                              🔬 Lihat Hasil Laboratorium & Rontgen
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Lab Result Popup Mockup */}
              {viewRecordDetail && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
                  <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 max-w-lg w-full space-y-4">
                    <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-850 pb-3">
                      <span className="font-bold text-slate-800 dark:text-white text-sm">Hasil Laboratorium Elektronik</span>
                      <button onClick={() => setViewRecordDetail(null)} className="text-slate-400 hover:text-slate-600 dark:hover:text-white font-bold text-xs">Tutup</button>
                    </div>
                    
                    <div className="aspect-video w-full rounded-2xl overflow-hidden bg-slate-100 border">
                      <img src={viewRecordDetail.labResultUrl} alt="Laboratory Result Report" className="w-full h-full object-cover" />
                    </div>

                    <div className="space-y-1 text-xs">
                      <p><strong>Diagnosis:</strong> {viewRecordDetail.diagnosis}</p>
                      <p><strong>Dokter Pengirim:</strong> {viewRecordDetail.doctorName}</p>
                      <p><strong>Tanggal Rilis:</strong> {viewRecordDetail.date}</p>
                    </div>

                    <button
                      onClick={() => setViewRecordDetail(null)}
                      className="w-full py-2.5 bg-blue-600 text-white font-bold rounded-xl text-xs"
                    >
                      Selesai Meninjau
                    </button>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 4: NOTIFICATIONS TAB */}
          {activeTab === 'notif' && (
            <div className="space-y-6">
              <div className="border-b border-slate-100 dark:border-slate-850 pb-4">
                <h3 className="font-black text-lg text-slate-800 dark:text-white">Kotak Masuk Medis</h3>
                <p className="text-xs text-slate-400 mt-1">Dapatkan update terkini tentang status kesehatan dan pendaftaran medis Anda.</p>
              </div>

              {notifications.length === 0 ? (
                <div className="text-center py-12 text-slate-400 text-xs">
                  Tidak ada pemberitahuan medis saat ini.
                </div>
              ) : (
                <div className="space-y-4">
                  {notifications.map((notif) => (
                    <div
                      key={notif.id}
                      className={`p-4 rounded-xl border flex gap-3 ${
                        notif.type === 'success' ? 'bg-emerald-50 border-emerald-100 dark:bg-emerald-950/10 dark:border-emerald-900/50' :
                        notif.type === 'warning' ? 'bg-amber-50 border-amber-100 dark:bg-amber-950/10 dark:border-amber-900/50' :
                        'bg-blue-50 border-blue-100 dark:bg-blue-950/10 dark:border-blue-900/50'
                      }`}
                    >
                      <div className="mt-1">
                        {notif.type === 'success' ? <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" /> :
                         notif.type === 'warning' ? <AlertCircle className="w-5 h-5 text-amber-500 shrink-0" /> :
                         <Bell className="w-5 h-5 text-blue-500 shrink-0" />}
                      </div>
                      <div className="space-y-1">
                        <div className="flex justify-between items-center w-full">
                          <span className="font-bold text-xs text-slate-800 dark:text-slate-100">{notif.title}</span>
                          <span className="text-[10px] text-slate-400">{notif.date}</span>
                        </div>
                        <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">{notif.message}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
