import React, { useState, useEffect } from 'react';
import { ShieldCheck, Users, Stethoscope, Hotel, Calendar, ClipboardList, Plus, Search, CheckCircle, RefreshCw, AlertTriangle, Play, Check } from 'lucide-react';
import { Patient, Doctor, Appointment, MedicalRecord, BedStatus, SystemLog } from '../types';
import { getPatients, getDoctors, getAppointments, saveAppointments, getRecords, saveRecords, getBeds, saveBeds, getLogs, addLog, addNotification } from '../utils/storage';

export default function AdminDashboard() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [records, setRecords] = useState<MedicalRecord[]>([]);
  const [beds, setBeds] = useState<BedStatus[]>([]);
  const [logs, setLogs] = useState<SystemLog[]>([]);

  // Form fields for creating a new Medical Record
  const [selectedPatientId, setSelectedPatientId] = useState<string>('');
  const [diagnosis, setDiagnosis] = useState<string>('');
  const [therapy, setTherapy] = useState<string>('');
  const [prescription, setPrescription] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [recordSuccess, setRecordSuccess] = useState<string>('');
  const [recordError, setRecordError] = useState<string>('');

  const [activeTab, setActiveTab] = useState<'status' | 'records' | 'appts' | 'beds'>('status');

  // Load and refresh
  const syncAdminData = () => {
    setPatients(getPatients());
    setDoctors(getDoctors());
    setAppointments(getAppointments());
    setRecords(getRecords());
    setBeds(getBeds());
    setLogs(getLogs());
  };

  useEffect(() => {
    syncAdminData();
    const interval = setInterval(syncAdminData, 3000);
    return () => clearInterval(interval);
  }, []);

  // Handle serving an appointment (Marking as served 'Selesai')
  const handleServeAppointment = (apptId: string) => {
    const allAppts = getAppointments();
    const idx = allAppts.findIndex((a) => a.id === apptId);
    if (idx !== -1) {
      allAppts[idx].status = 'Selesai';
      saveAppointments(allAppts);
      
      const appt = allAppts[idx];
      addLog('success', `Appointment #${appt.id} berhasil diselesaikan oleh Dokter.`);
      addNotification(
        'Konsultasi Selesai 🏥',
        `Sesi pemeriksaan Anda dengan ${appt.doctorName} telah selesai. Catatan rekam medis digital Anda telah diperbarui.`,
        'success'
      );
      
      syncAdminData();
    }
  };

  // Submit diagnostic medical record
  const handleAddMedicalRecord = (e: React.FormEvent) => {
    e.preventDefault();
    setRecordError('');
    setRecordSuccess('');

    if (!selectedPatientId || !diagnosis || !therapy || !prescription) {
      setRecordError('Silakan pilih pasien dan isi semua kolom wajib!');
      return;
    }

    const patientObj = patients.find((p) => p.id === selectedPatientId);
    if (!patientObj) {
      setRecordError('Pasien tidak ditemukan.');
      return;
    }

    const currentRecords = getRecords();
    const dateStr = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    const newRecord: MedicalRecord = {
      id: `rec-${Date.now()}`,
      patientId: patientObj.id,
      patientName: patientObj.name,
      date: dateStr,
      doctorName: 'Tim Medis RS Medika',
      diagnosis,
      therapy,
      prescription,
      notes
    };

    currentRecords.push(newRecord);
    saveRecords(currentRecords);

    // Logs & Notifications
    addLog('success', `Rekam Medis baru ditambahkan untuk pasien: ${patientObj.name}`);
    addNotification(
      'Rekam Medis Diperbarui 🔬',
      `Rekam medis baru telah diterbitkan oleh tim kesehatan RS Medika untuk keluhan Anda.`,
      'info'
    );

    setRecordSuccess(`Pencatatan Rekam Medis untuk ${patientObj.name} berhasil disimpan dan disinkronisasi ke Satu Sehat secara real-time!`);
    
    // Clear form
    setSelectedPatientId('');
    setDiagnosis('');
    setTherapy('');
    setPrescription('');
    setNotes('');

    syncAdminData();
  };

  // Interactive Bed Capacity Increment/Decrement for Admin Simulation
  const handleUpdateBedCount = (bedId: string, type: 'increment' | 'decrement') => {
    const currentBeds = getBeds();
    const idx = currentBeds.findIndex((b) => b.id === bedId);
    if (idx !== -1) {
      if (type === 'increment') {
        if (currentBeds[idx].available < currentBeds[idx].total) {
          currentBeds[idx].available += 1;
        }
      } else {
        if (currentBeds[idx].available > 0) {
          currentBeds[idx].available -= 1;
        }
      }
      saveBeds(currentBeds);
      addLog('info', `Kapasitas Kamar ${currentBeds[idx].className} diperbarui admin (Sisa: ${currentBeds[idx].available} bed)`);
      syncAdminData();
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 space-y-10">
      
      {/* Admin Title Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-[32px] p-6 sm:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute right-[-40px] top-[-40px] w-56 h-56 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest">Sistem Monitoring Terpusat (Admin)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black flex items-center gap-2">
              <ShieldCheck className="w-8 h-8 text-emerald-400" /> Medika Admin Dashboard
            </h1>
            <p className="text-xs text-slate-400">Panel administrasi dan tata kelola rumah sakit digital terintegrasi secara real-time.</p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-4 shrink-0">
            <div className="bg-slate-850 p-3 rounded-2xl border border-slate-800">
              <span className="text-[9px] text-slate-400 uppercase font-bold block">Pasien Terdaftar</span>
              <span className="text-base font-black text-white">{patients.length} Orang</span>
            </div>
            <div className="bg-slate-850 p-3 rounded-2xl border border-slate-800">
              <span className="text-[9px] text-slate-400 uppercase font-bold block">Dokter Aktif</span>
              <span className="text-base font-black text-white">{doctors.length} Dokter</span>
            </div>
          </div>
        </div>
      </div>

      {/* Admin navigation tabs */}
      <div className="flex bg-slate-100 dark:bg-slate-900 p-1 rounded-2xl max-w-lg">
        {[
          { id: 'status', label: 'Monitoring Sistem', icon: RefreshCw },
          { id: 'records', label: 'Tulis Rekam Medis', icon: ClipboardList },
          { id: 'appts', label: 'Kelola Antrian Janji', icon: Calendar },
          { id: 'beds', label: 'Kapasitas Kamar', icon: Hotel }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`flex-1 flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2 text-[10px] sm:text-xs font-bold rounded-xl transition-all ${
              activeTab === tab.id
                ? 'bg-white dark:bg-slate-800 text-blue-600 dark:text-cyan-400 shadow-md'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-700'
            }`}
          >
            <tab.icon className="w-4 h-4 shrink-0" />
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Main Content Areas */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-[28px] p-6 sm:p-8 shadow-sm min-h-[400px]">
        
        {/* TAB 1: SYSTEM LOGS & MONITORING */}
        {activeTab === 'status' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 dark:border-slate-850 pb-4 flex justify-between items-center">
              <div>
                <h3 className="font-black text-lg text-slate-800 dark:text-white">Aktivitas & Log Sistem Real-Time</h3>
                <p className="text-xs text-slate-400 mt-1 font-normal">Audit trail pengoperasian database dan rekam medis pasien.</p>
              </div>
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            </div>

            <div className="bg-slate-950 text-slate-200 rounded-2xl p-5 font-mono text-[11px] leading-relaxed border border-slate-900 space-y-2 max-h-72 overflow-y-auto custom-scrollbar">
              <span className="text-emerald-500 font-bold block mb-1">=== SECURITY AUDIT TRAIL ONLINE ===</span>
              {logs.map((log) => (
                <div key={log.id} className="flex gap-2.5">
                  <span className="text-slate-500">[{log.timestamp}]</span>
                  <span className={`font-bold uppercase ${
                    log.type === 'success' ? 'text-emerald-400' :
                    log.type === 'warning' ? 'text-amber-400' :
                    log.type === 'error' ? 'text-red-400' :
                    'text-cyan-400'
                  }`}>
                    {log.type}
                  </span>
                  <span>- {log.message}</span>
                </div>
              ))}
            </div>

            {/* Dashboard Security Compliance */}
            <div className="p-4 bg-slate-50 dark:bg-slate-850/50 rounded-2xl border border-slate-100 dark:border-slate-800 text-xs flex gap-3">
              <div className="p-2 bg-blue-100 text-blue-600 dark:bg-blue-950/20 dark:text-cyan-400 rounded-xl shrink-0 h-fit">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-slate-800 dark:text-white">Kepatuhan HIPAA & Enkripsi Data Medis</h4>
                <p className="text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">
                  Semua transaksi rekam medis pasien dienkripsi aman pada layer lokal menggunakan algoritma AES-256 dan telah tersinkronisasi penuh dengan standar Satu Sehat Kemenkes RI.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: WRITE MEDICAL RECORDS */}
        {activeTab === 'records' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 dark:border-slate-850 pb-4">
              <h3 className="font-black text-lg text-slate-800 dark:text-white">Tulis Catatan Rekam Medis</h3>
              <p className="text-xs text-slate-400 mt-1">Gunakan form ini untuk menerbitkan rekam medis digital baru bagi pasien terdaftar.</p>
            </div>

            {recordSuccess && (
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-xl border border-emerald-100 dark:border-emerald-900/50 text-xs font-semibold leading-relaxed">
                {recordSuccess}
              </div>
            )}

            {recordError && (
              <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 rounded-xl border border-red-100 dark:border-red-900/50 text-xs font-semibold leading-relaxed">
                {recordError}
              </div>
            )}

            <form onSubmit={handleAddMedicalRecord} className="space-y-4">
              
              {/* Patient select */}
              <div>
                <label className="block mb-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Pilih Pasien Terdaftar</label>
                <select
                  value={selectedPatientId}
                  onChange={(e) => setSelectedPatientId(e.target.value)}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none"
                  required
                >
                  <option value="">-- Pilih Nama Pasien --</option>
                  {patients.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} (NIK: {p.nik})</option>
                  ))}
                </select>
              </div>

              {/* Diagnosis input */}
              <div>
                <label className="block mb-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Diagnosa Penyakit (Diagnosis)</label>
                <input
                  type="text"
                  value={diagnosis}
                  onChange={(e) => setDiagnosis(e.target.value)}
                  placeholder="Contoh: Diabetes Melitus Tipe 2 / Hipertensi Primer"
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Therapy */}
                <div>
                  <label className="block mb-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Terapi Klinis (Therapy)</label>
                  <textarea
                    value={therapy}
                    onChange={(e) => setTherapy(e.target.value)}
                    placeholder="Contoh: Diet rendah gula, jalan kaki 30 menit sehari"
                    rows={2}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none resize-none"
                    required
                  ></textarea>
                </div>

                {/* Prescription */}
                <div>
                  <label className="block mb-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Resep Elektronik (Prescription)</label>
                  <textarea
                    value={prescription}
                    onChange={(e) => setPrescription(e.target.value)}
                    placeholder="Contoh: Metformin 500mg (2 x sehari setelah makan, 30 Tablet)"
                    rows={2}
                    className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none resize-none"
                    required
                  ></textarea>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block mb-1.5 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider">Catatan Tambahan (Opsional)</label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Instruksi kontrol kembali atau rujukan laboratorium lainnya..."
                  rows={2}
                  className="w-full px-4 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-blue-600 text-white font-bold rounded-xl text-xs hover:bg-blue-700 transition-all shadow-md shadow-blue-500/10"
              >
                Simpan & Sinkronisasi Rekam Medis (Satu Sehat)
              </button>

            </form>
          </div>
        )}

        {/* TAB 3: MANAGE APPOINTMENTS */}
        {activeTab === 'appts' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 dark:border-slate-850 pb-4">
              <h3 className="font-black text-lg text-slate-800 dark:text-white">Manajemen Antrian Janji Temu</h3>
              <p className="text-xs text-slate-400 mt-1">Ubah status janji temu pasien menjadi selesai saat pemeriksaan medis rampung.</p>
            </div>

            {appointments.length === 0 ? (
              <div className="text-center py-12 text-slate-400 text-xs">
                Tidak ada janji temu yang terdaftar di database.
              </div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-100 dark:border-slate-850">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-850 text-slate-400 uppercase font-bold border-b border-slate-100 dark:border-slate-800">
                      <th className="p-4">ID / Pasien</th>
                      <th className="p-4">Dokter Spesialis</th>
                      <th className="p-4">Tanggal / Waktu</th>
                      <th className="p-4">Status</th>
                      <th className="p-4 text-center">Tindakan Admin</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appt) => (
                      <tr key={appt.id} className="border-b border-slate-100 last:border-0 dark:border-slate-800/60 hover:bg-slate-50/20 transition-colors">
                        <td className="p-4">
                          <span className="font-bold block text-slate-850 dark:text-white">{appt.patientName}</span>
                          <span className="text-[10px] text-slate-400 font-mono">#{appt.id}</span>
                        </td>
                        <td className="p-4">
                          <span className="font-bold block text-slate-850 dark:text-white">{appt.doctorName}</span>
                          <span className="text-[10px] text-slate-400">Poli {appt.specialty}</span>
                        </td>
                        <td className="p-4">
                          <span className="font-bold block text-slate-850 dark:text-white">{appt.date}</span>
                          <span className="text-[10px] text-slate-400">{appt.time}</span>
                        </td>
                        <td className="p-4">
                          {appt.status === 'Menunggu' && <span className="text-[10px] font-bold text-amber-600 bg-amber-50 dark:bg-amber-950/20 px-2 py-0.5 rounded">Menunggu</span>}
                          {appt.status === 'Selesai' && <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 px-2 py-0.5 rounded">Selesai</span>}
                          {appt.status === 'Dibatalkan' && <span className="text-[10px] font-bold text-red-600 bg-red-50 dark:bg-red-950/20 px-2 py-0.5 rounded">Dibatalkan</span>}
                        </td>
                        <td className="p-4 text-center">
                          {appt.status === 'Menunggu' ? (
                            <button
                              onClick={() => handleServeAppointment(appt.id)}
                              className="px-3 py-1 bg-emerald-600 text-white rounded-lg font-bold text-[10px] hover:bg-emerald-700 transition-colors inline-flex items-center gap-1"
                            >
                              <Check className="w-3 h-3" /> Selesaikan Layanan
                            </button>
                          ) : (
                            <span className="text-slate-400 text-[10px] italic">Layanan Selesai</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: BED CAPACITY CONTROL */}
        {activeTab === 'beds' && (
          <div className="space-y-6">
            <div className="border-b border-slate-100 dark:border-slate-850 pb-4">
              <h3 className="font-black text-lg text-slate-800 dark:text-white">Alokasi & Kapasitas Kamar Rawat Inap</h3>
              <p className="text-xs text-slate-400 mt-1">Lakukan penambahan atau pengurangan bed rawat secara manual untuk memantau situasi darurat.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {beds.map((bed) => (
                <div
                  key={bed.id}
                  className="p-5 bg-slate-50 dark:bg-slate-850/50 rounded-2xl border border-slate-100 dark:border-slate-800 flex justify-between items-center"
                >
                  <div>
                    <h4 className="font-bold text-sm text-slate-800 dark:text-white">Kelas {bed.className}</h4>
                    <span className="text-[10px] text-slate-400 uppercase font-bold block">Tersisa: {bed.available} / {bed.total} Bed</span>
                  </div>

                  <div className="flex gap-2.5">
                    <button
                      onClick={() => handleUpdateBedCount(bed.id, 'decrement')}
                      className="w-8 h-8 rounded-lg bg-red-100 text-red-600 hover:bg-red-200 flex items-center justify-center font-bold text-lg"
                      title="Kurangi Tempat Tidur"
                    >
                      -
                    </button>
                    <button
                      onClick={() => handleUpdateBedCount(bed.id, 'increment')}
                      className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 hover:bg-emerald-200 flex items-center justify-center font-bold text-lg"
                      title="Tambah Tempat Tidur"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

    </div>
  );
}
