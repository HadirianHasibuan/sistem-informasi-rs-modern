import { useState, useEffect } from 'react';
import { Stethoscope, Calendar, MessageSquare, ShieldAlert, CreditCard, Hotel, ClipboardList, Clock, Search, RefreshCw, CheckCircle, Bed, User, ShieldCheck } from 'lucide-react';
import { getBeds, getQueues, saveQueues } from '../utils/storage';
import { QueueStatus, BedStatus } from '../types';

interface ServicesViewProps {
  onTabChange: (tab: string) => void;
  onOpenAuth: (tab: 'login' | 'register') => void;
  userSession: any;
}

export default function ServicesView({ onTabChange, onOpenAuth, userSession }: ServicesViewProps) {
  const [beds, setBeds] = useState<BedStatus[]>([]);
  const [queues, setQueues] = useState<QueueStatus[]>([]);
  const [selectedBedClass, setSelectedBedClass] = useState<string>('Semua');
  const [simulatedQueueMessage, setSimulatedQueueMessage] = useState<string>('');
  const [activeQueueService, setActiveQueueService] = useState<string | null>(null);

  // Load beds and queues
  useEffect(() => {
    setBeds(getBeds());
    setQueues(getQueues());
  }, []);

  // Simulate real-time queue ticking!
  const refreshQueues = () => {
    const activeQueues = getQueues();
    const updated = activeQueues.map((q) => {
      // Small chance current number advances towards total queue
      let curr = q.currentNumber;
      if (curr < q.totalQueue && Math.random() > 0.3) {
        curr += 1;
      } else if (curr === q.totalQueue) {
        // total queue grows
        q.totalQueue += Math.floor(Math.random() * 3);
      }
      return { ...q, currentNumber: curr };
    });
    setQueues(updated);
    saveQueues(updated);
    setSimulatedQueueMessage('Antrian berhasil diperbarui secara real-time! 📡');
    setTimeout(() => setSimulatedQueueMessage(''), 2500);
  };

  const bedClasses = ['Semua', 'VIP', 'Kelas 1', 'Kelas 2', 'Kelas 3', 'ICU', 'Isolasi'];
  const filteredBeds = selectedBedClass === 'Semua' 
    ? beds 
    : beds.filter((b) => b.className === selectedBedClass);

  const servicesList = [
    {
      id: 'pendaftaran',
      title: 'Pendaftaran Pasien Online 🏥',
      icon: Calendar,
      desc: 'Daftar berobat jalan, rawat inap, atau kontrol berkala secara praktis dari mana saja tanpa perlu mengantre fisik di loket.',
      color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/30 dark:text-cyan-400',
      action: () => onTabChange('dokter'),
      buttonText: 'Cari Dokter & Jadwalkan'
    },
    {
      id: 'antrian',
      title: 'Sistem Antrian Online ⏰',
      icon: Clock,
      desc: 'Pantau posisi nomor antrian Anda di ruang tunggu spesialis secara real-time dari ponsel pintar Anda secara higienis.',
      color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/30 dark:text-cyan-400',
      action: () => {
        const el = document.getElementById('interactive-queue-panel');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
      buttonText: 'Lihat Antrian Live'
    },
    {
      id: 'kamar',
      title: 'Ketersediaan Kamar Rawat 🛏️',
      icon: Hotel,
      desc: 'Informasi real-time kuota tempat tidur kosong di ruang VIP, Kelas 1, 2, 3, ICU, maupun ruang isolasi khusus.',
      color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-400',
      action: () => {
        const el = document.getElementById('interactive-bed-panel');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      },
      buttonText: 'Cek Ketersediaan Bed'
    },
    {
      id: 'konsultasi',
      title: 'Konsultasi Online (Telemedis) 💬',
      icon: MessageSquare,
      desc: 'Konsultasi keluhan kesehatan Anda lewat chat aman dan tatap muka video terenkripsi bersama dokter spesialis.',
      color: 'text-purple-600 bg-purple-50 dark:bg-purple-950/30 dark:text-purple-400',
      action: () => {
        if (!userSession) {
          onOpenAuth('login');
        } else {
          onTabChange('dashboard-patient');
        }
      },
      buttonText: 'Mulai Chat Dokter'
    },
    {
      id: 'rekam-medis',
      title: 'Rekam Medis Digital Aman 🔒',
      icon: ShieldAlert,
      desc: 'Akses riwayat diagnosis, hasil lab, riwayat alergi, serta resep elektronik yang terenkripsi aman standar HIPAA.',
      color: 'text-red-600 bg-red-50 dark:bg-red-950/30 dark:text-red-400',
      action: () => {
        if (!userSession) {
          onOpenAuth('login');
        } else {
          onTabChange('dashboard-patient');
        }
      },
      buttonText: 'Buka Portal Rekam Medis'
    },
    {
      id: 'pembayaran',
      title: 'Pembayaran Digital (QRIS/E-Wallet) 💳',
      icon: CreditCard,
      desc: 'Proses administrasi billing pengobatan digital instan lewat e-wallet, virtual account, maupun debit card.',
      color: 'text-amber-600 bg-amber-50 dark:bg-amber-950/30 dark:text-amber-400',
      action: () => {
        if (!userSession) {
          onOpenAuth('login');
        } else {
          onTabChange('dashboard-patient');
        }
      },
      buttonText: 'Manajemen Billing'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 space-y-20">
      
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3 py-1 text-xs font-bold text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-950/40 rounded-full uppercase tracking-wider">Layanan Terpadu</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
          Pusat Pelayanan Medis Digital
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
          Kombinasi layanan kesehatan premium dan teknologi mutakhir yang dirancang khusus untuk kenyamanan, keselamatan, dan kecepatan pemulihan Anda.
        </p>
      </div>

      {/* Grid of services cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {servicesList.map((srv) => (
          <div
            key={srv.id}
            id={`service-card-${srv.id}`}
            className="group bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-6 shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <div className={`p-3.5 rounded-2xl w-fit ${srv.color}`}>
                <srv.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                {srv.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {srv.desc}
              </p>
            </div>
            
            <button
              onClick={srv.action}
              className="mt-6 w-full py-2.5 text-xs font-bold text-slate-700 dark:text-slate-200 bg-slate-50 dark:bg-slate-800 hover:bg-blue-600 hover:text-white dark:hover:bg-cyan-500 rounded-xl transition-all duration-300"
            >
              {srv.buttonText}
            </button>
          </div>
        ))}
      </div>

      {/* INTERACTIVE COMPONENT 1: LIVE QUEUE MONITOR */}
      <section id="interactive-queue-panel" className="bg-slate-50/50 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-850/50 rounded-[32px] p-8 sm:p-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8 border-b border-slate-100 dark:border-slate-850 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Sistem Antrian Terintegrasi</span>
            </div>
            <h2 className="text-2xl font-black text-slate-800 dark:text-white">Pemantauan Antrian Rawat Jalan Real-Time</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Gunakan tombol segarkan untuk memantau kemajuan nomor antrian dokter spesialis secara akurat.</p>
          </div>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto">
            {simulatedQueueMessage && (
              <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1.5 rounded-xl self-center border border-emerald-100 dark:border-emerald-900/50">
                {simulatedQueueMessage}
              </span>
            )}
            <button
              onClick={refreshQueues}
              id="btn-refresh-queue"
              className="flex items-center justify-center gap-2 px-5 py-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-500 rounded-2xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-cyan-400 transition-all shadow-sm shrink-0"
            >
              <RefreshCw className="w-4 h-4" /> Segarkan Antrian
            </button>
          </div>
        </div>

        {/* Queue listings */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {queues.map((q) => {
            const ratio = q.currentNumber / q.totalQueue;
            const percentage = Math.min(100, Math.round(ratio * 100)) || 0;
            return (
              <div
                key={q.specialty}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
              >
                {/* Decorative micro color accent on top */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-400"></div>

                <div className="flex justify-between items-start mb-3">
                  <div>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Poli Spesialis</span>
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white">{q.specialty}</h4>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] font-bold text-slate-400 block">Waktu Tunggu</span>
                    <span className="text-xs font-black text-blue-600 dark:text-cyan-400">~{q.averageTime} Min/Pasien</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 bg-slate-50 dark:bg-slate-850 p-3 rounded-xl border border-slate-100 dark:border-slate-800">
                  <div className="text-center border-r border-slate-200/50 dark:border-slate-800">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase">Sedang Dilayani</span>
                    <span className="text-2xl font-black text-blue-600 dark:text-cyan-400">#{q.currentNumber.toString().padStart(2, '0')}</span>
                  </div>
                  <div className="text-center">
                    <span className="text-[9px] font-bold text-slate-400 block uppercase">Total Antrian</span>
                    <span className="text-2xl font-black text-slate-700 dark:text-slate-200">#{q.totalQueue.toString().padStart(2, '0')}</span>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-4">
                  <div className="flex justify-between text-[9px] font-bold text-slate-400 mb-1">
                    <span>Kemajuan Pelayanan</span>
                    <span>{percentage}% Selesai</span>
                  </div>
                  <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                    <div className="bg-gradient-to-r from-blue-600 to-cyan-400 h-full rounded-full transition-all duration-500" style={{ width: `${percentage}%` }}></div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* INTERACTIVE COMPONENT 2: BED ROOM AVAILABILITY */}
      <section id="interactive-bed-panel" className="space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block mb-2">Manajemen Rawat Inap</span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Informasi Ketersediaan Kamar Rawat Inap</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Pilih kelas tempat tidur untuk memfilter kuota ketersediaan bed secara langsung.</p>
          </div>

          {/* Bed class filter buttons */}
          <div className="flex flex-wrap gap-2">
            {bedClasses.map((cl) => (
              <button
                key={cl}
                onClick={() => setSelectedBedClass(cl)}
                className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                  selectedBedClass === cl
                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-md shadow-emerald-500/20'
                    : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
              >
                {cl}
              </button>
            ))}
          </div>
        </div>

        {/* Bed Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBeds.map((bed) => {
            const isCritical = bed.available <= 3;
            return (
              <div
                key={bed.id}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-3xl shadow-sm flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-xl ${
                        isCritical 
                          ? 'bg-red-50 text-red-500 dark:bg-red-950/20' 
                          : 'bg-emerald-50 text-emerald-500 dark:bg-emerald-950/20'
                      }`}>
                        <Bed className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-base text-slate-800 dark:text-white">Kelas {bed.className}</h4>
                        <span className="text-[10px] text-slate-400 uppercase font-semibold">Fasilitas Rawat Inap</span>
                      </div>
                    </div>
                    {isCritical ? (
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-red-100 text-red-600 dark:bg-red-950/30 dark:text-red-400 uppercase animate-pulse">Hampir Penuh</span>
                    ) : (
                      <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400 uppercase">Tersedia</span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-center py-2.5 bg-slate-50 dark:bg-slate-850 rounded-xl">
                    <div>
                      <span className="text-[9px] font-bold text-slate-400 block uppercase">Tersedia</span>
                      <span className="text-xl font-extrabold text-slate-800 dark:text-white">{bed.available} <span className="text-xs font-normal text-slate-400">Bed</span></span>
                    </div>
                    <div className="border-l border-slate-200/50 dark:border-slate-850">
                      <span className="text-[9px] font-bold text-slate-400 block uppercase">Total Kapasitas</span>
                      <span className="text-xl font-extrabold text-slate-600 dark:text-slate-400">{bed.total} <span className="text-xs font-normal text-slate-400">Bed</span></span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-50 dark:border-slate-800/50 flex justify-between items-center text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Tarif Per Hari</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200">Rp {bed.pricePerDay.toLocaleString('id-ID')}</span>
                  </div>
                  <button
                    onClick={() => onTabChange('kontak')}
                    className="px-3 py-1.5 bg-blue-50 dark:bg-slate-800 hover:bg-blue-600 hover:text-white dark:hover:bg-cyan-500 rounded-lg font-bold text-blue-600 dark:text-cyan-400 transition-all text-[11px]"
                  >
                    Hubungi Care Center
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
