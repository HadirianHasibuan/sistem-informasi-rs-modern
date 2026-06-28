import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Clock, Globe, ArrowRight, CheckCircle } from 'lucide-react';
import { addLog, addNotification } from '../utils/storage';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess('');

    if (!formData.name || !formData.email || !formData.message) {
      alert('Silakan isi bidang wajib!');
      return;
    }

    addLog('info', `Pesan kontak dikirim oleh: ${formData.name} (${formData.subject})`);
    addNotification(
      'Pesan Kontak Diterima 📧',
      `Terima kasih ${formData.name}, pesan Anda mengenai "${formData.subject || 'Dukungan Umum'}" telah kami terima. Tim Customer Care akan membalas ke email Anda dalam waktu 1x24 jam.`,
      'info'
    );

    setSuccess('Pesan Anda berhasil terkirim! Tim dukungan kami akan membalas secepat mungkin via email.');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    setTimeout(() => setSuccess(''), 4000);
  };

  // Google Map SVG simulation
  const [mapZoom, setMapZoom] = useState(14);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3 py-1 text-xs font-bold text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-950/40 rounded-full uppercase tracking-wider">Hubungi Kami</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Layanan Dukungan & Hubungan Pasien
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Butuh info jadwal praktik, rujukan klinis, atau ada saran terkait kenyamanan rumah sakit? Hubungi tim kami yang siap melayani 24 jam.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Contact Cards + Interactive Map (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Card 1: Address */}
            <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl flex gap-3 shadow-sm">
              <div className="p-3 bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-cyan-400 rounded-xl shrink-0 h-fit">
                <MapPin className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-xs text-slate-800 dark:text-white uppercase tracking-wider">Lokasi Gedung</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Jl. Sudirman No. 45, Semanggi, Jakarta Selatan, 12930.
                </p>
              </div>
            </div>

            {/* Card 2: Hotline */}
            <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl flex gap-3 shadow-sm">
              <div className="p-3 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-xl shrink-0 h-fit">
                <Phone className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-xs text-slate-800 dark:text-white uppercase tracking-wider">Layanan Telepon</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-none font-bold">
                  UGD: 119 (Darurat)
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-none">
                  Hotline: (021) 500-911
                </p>
              </div>
            </div>

            {/* Card 3: Email */}
            <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl flex gap-3 shadow-sm">
              <div className="p-3 bg-purple-50 dark:bg-purple-950/20 text-purple-600 dark:text-purple-400 rounded-xl shrink-0 h-fit">
                <Mail className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-xs text-slate-800 dark:text-white uppercase tracking-wider">Email Dukungan</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  info@medikamodern.id / support@medikamodern.id
                </p>
              </div>
            </div>

            {/* Card 4: Operating Hours */}
            <div className="p-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl flex gap-3 shadow-sm">
              <div className="p-3 bg-amber-50 dark:bg-amber-950/20 text-amber-600 dark:text-amber-400 rounded-xl shrink-0 h-fit">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-xs text-slate-800 dark:text-white uppercase tracking-wider">Waktu Operasional</h4>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  Poli Rawat Jalan: 08:00 - 20:00 <br />UGD & ICU: 24 Jam Non-Stop
                </p>
              </div>
            </div>

          </div>

          {/* Map Section */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-[28px] overflow-hidden shadow-sm">
            <div className="p-4 border-b border-slate-100 dark:border-slate-850 flex justify-between items-center bg-slate-50/50 dark:bg-slate-900">
              <div className="flex items-center gap-2">
                <Globe className="w-4.5 h-4.5 text-blue-500" />
                <span className="font-bold text-xs text-slate-700 dark:text-slate-200">Interactive Location Map</span>
              </div>
              
              <div className="flex gap-1.5 text-[10px] font-bold">
                <button onClick={() => setMapZoom(Math.max(12, mapZoom - 1))} className="px-2 py-1 bg-slate-200 dark:bg-slate-800 rounded">- Out</button>
                <button onClick={() => setMapZoom(Math.min(18, mapZoom + 1))} className="px-2 py-1 bg-slate-200 dark:bg-slate-800 rounded">+ In</button>
              </div>
            </div>

            {/* Simulated Map Graphic with SVG */}
            <div className="relative aspect-video w-full bg-slate-100 dark:bg-slate-950 overflow-hidden flex items-center justify-center">
              
              {/* SVG Map Lines Grid simulating streets */}
              <svg className="absolute inset-0 w-full h-full text-slate-200 dark:text-slate-900 stroke-2" fill="none">
                <line x1="0" y1="50" x2="1000" y2="50" />
                <line x1="0" y1="180" x2="1000" y2="180" />
                <line x1="150" y1="0" x2="150" y2="500" />
                <line x1="450" y1="0" x2="450" y2="500" />
                <circle cx="450" cy="180" r={40 * (mapZoom / 14)} className="stroke-blue-500/10 fill-blue-500/5" strokeWidth="1" />
              </svg>

              {/* Central Map Pin */}
              <div className="relative flex flex-col items-center">
                <div className="w-6 h-6 rounded-full bg-blue-600 dark:bg-cyan-500 border-4 border-white dark:border-slate-900 shadow-md flex items-center justify-center animate-bounce">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                </div>
                <div className="mt-1 bg-slate-900/95 backdrop-blur-md border border-slate-800 text-white px-3 py-1.5 rounded-xl shadow-lg text-[10px] font-bold flex flex-col items-center">
                  <span>Rumah Sakit Medika Modern</span>
                  <span className="text-[8px] text-slate-400 font-normal mt-0.5">Sudirman Kav. 45</span>
                </div>
              </div>

              {/* Grid zoom details */}
              <span className="absolute bottom-2 left-3 text-[9px] font-bold text-slate-400 uppercase font-mono">Zoom Level: {mapZoom}x (Simulated Map)</span>
            </div>
          </div>

        </div>

        {/* Right Column: Contact Message Form (5 cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-[28px] p-6 sm:p-8 shadow-sm space-y-6">
          <div className="border-b border-slate-100 dark:border-slate-850 pb-4">
            <h3 className="font-black text-lg text-slate-800 dark:text-white">Kirim Pesan Dukungan</h3>
            <p className="text-[11px] text-slate-400 mt-1">Kami akan merespons pertanyaan Anda secepat mungkin.</p>
          </div>

          {success && (
            <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400 rounded-xl border border-emerald-100 dark:border-emerald-900/50 text-xs font-bold flex items-start gap-2.5">
              <CheckCircle className="w-5 h-5 shrink-0 text-emerald-500 mt-0.5" />
              <span>{success}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Nama Anda *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Nama Lengkap"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none"
                  required
                />
              </div>
              <div>
                <label className="block mb-1 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Email Anda *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="nama@email.com"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Nomor Telepon</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="081234..."
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block mb-1 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Subjek Pesan</label>
                <input
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="Pertanyaan Jadwal / Kamar"
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block mb-1 text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Isi Pesan Anda *</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tulis pesan lengkap terkait saran, kritik, atau pertanyaan fungsional di sini..."
                rows={4}
                className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none resize-none"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 text-white font-extrabold text-xs rounded-xl transition-all shadow-md shadow-blue-500/10 flex items-center justify-center gap-2"
            >
              Kirim Pesan Sekarang <Send className="w-3.5 h-3.5" />
            </button>

          </form>
        </div>

      </div>

    </div>
  );
}
