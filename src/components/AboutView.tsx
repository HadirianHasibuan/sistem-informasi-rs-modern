import { Award, ShieldCheck, HeartPulse, Sparkles, Building, Briefcase, BookOpen, MapPin } from 'lucide-react';

export default function AboutView() {
  const values = [
    { title: 'Inovasi Digital', desc: 'Kami terus mengadopsi teknologi digital termutakhir, mulai dari rekam medis elektronik hingga telemedis instan, demi efisiensi optimal.', icon: Sparkles, color: 'text-blue-500 bg-blue-50 dark:bg-blue-950/20' },
    { title: 'Empati Maksimal', desc: 'Setiap pasien adalah prioritas utama kami. Tim medis melayani dengan tulus, menghargai martabat manusia, dan mengutamakan rasa nyaman.', icon: HeartPulse, color: 'text-red-500 bg-red-50 dark:bg-red-950/20' },
    { title: 'Keamanan Data', desc: 'Mematuhi standar kepatuhan HIPAA untuk enkripsi rekam medis digital demi menjamin hak privasi data kesehatan pasien secara utuh.', icon: ShieldCheck, color: 'text-emerald-500 bg-emerald-50 dark:bg-emerald-950/20' },
  ];

  const floors = [
    { level: 'Lantai 3', services: 'ICU, Ruang Operasi Utama, Pusat Kardiologi Terpadu, Ruang VIP' },
    { level: 'Lantai 2', services: 'Poli Anak (Pediatrik), Poli Saraf (Neurologi), Poli Penyakit Dalam, Poli Kulit & Kecantikan' },
    { level: 'Lantai 1', services: 'Instalasi Gawat Darurat (IGD 24 Jam), Laboratorium Rontgen, Loket Pendaftaran Digital, Apotek Medika' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 space-y-20">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3 py-1 text-xs font-bold text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-950/40 rounded-full uppercase tracking-wider">Profil RS</span>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 dark:text-white leading-tight">
          Rumah Sakit Medika Modern
        </h1>
        <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400">
          Visi besar kami adalah menjadi pelopor kesehatan digital modern terpercaya di Indonesia yang memadukan keahlian medis klinis bintang lima dengan teknologi mutakhir.
        </p>
      </div>

      {/* Building level virtual map layout mockup */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left column: Building diagram mockup */}
        <div className="lg:col-span-5 relative">
          <div className="bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-3xl opacity-10 blur-2xl absolute inset-0 -rotate-3 scale-95"></div>
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-[32px] shadow-lg relative z-10 space-y-4">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block">Virtual Building Layout Map</span>
            <div className="space-y-3">
              {floors.map((fl) => (
                <div key={fl.level} className="p-4 bg-slate-50 dark:bg-slate-850 rounded-2xl border border-slate-100/50 dark:border-slate-800 flex gap-4">
                  <div className="p-2.5 bg-blue-600 text-white dark:bg-cyan-500 rounded-xl font-extrabold text-xs text-center shrink-0 w-14 h-fit uppercase">
                    {fl.level}
                  </div>
                  <div>
                    <h4 className="font-bold text-xs text-slate-800 dark:text-white">{fl.level} RS Medika</h4>
                    <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{fl.services}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="text-[9px] text-slate-400 text-center flex items-center justify-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-blue-500 shrink-0" /> Panduan Denah Fisik Gedung Rumah Sakit
            </div>
          </div>
        </div>

        {/* Right column: Vision & Mission details */}
        <div className="lg:col-span-7 space-y-6">
          <span className="text-xs font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-widest block">Visi & Misi Kami</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Pelayanan Kesehatan Modern Berbasis Teknologi Digital</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-normal">
            RS Medika Modern didirikan pada tahun 2018 dengan komitmen mutlak untuk merevolusi ekosistem pelayanan medis nasional. Kami percaya bahwa keselamatan pasien dan akurasi klinis dapat ditingkatkan secara eksponensial dengan mendigitalisasi rekam medis secara aman dan memangkas waktu tunggu administrasi.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 border border-slate-100 dark:border-slate-850 rounded-2xl bg-white dark:bg-slate-900 shadow-sm space-y-1">
              <h4 className="font-extrabold text-slate-800 dark:text-white uppercase text-[10px]">VISI KAMI</h4>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">Menjadi rumah sakit digital utama tingkat nasional pada tahun 2028 dengan mutu layanan bintang lima yang setara dengan rumah sakit terkemuka di Asia Tenggara.</p>
            </div>
            <div className="p-4 border border-slate-100 dark:border-slate-850 rounded-2xl bg-white dark:bg-slate-900 shadow-sm space-y-1">
              <h4 className="font-extrabold text-slate-800 dark:text-white uppercase text-[10px]">MISI KAMI</h4>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">Mengintegrasikan rekam medis digital secara aman, memberdayakan talenta medis bersertifikat internasional, dan melayani dengan empati penuh.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Visi Values */}
      <section className="space-y-10">
        <div className="text-center">
          <span className="text-xs font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-widest block mb-2">Nilai Utama Kami</span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">Fokus pada Kesembuhan & Keamanan</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((val) => (
            <div
              key={val.title}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className={`p-3.5 rounded-2xl w-fit ${val.color} mb-4`}>
                <val.icon className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-lg text-slate-800 dark:text-white">{val.title}</h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
                {val.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications showcase */}
      <section className="bg-slate-50 dark:bg-slate-900/40 rounded-[32px] p-8 sm:p-10 border border-slate-100 dark:border-slate-850 text-center space-y-6">
        <div className="max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-bold text-amber-500 uppercase tracking-widest block">KREDENSIAL INTERNASIONAL</span>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">Sertifikasi & Kemitraan Strategis</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">Rumah Sakit Medika Modern secara berkala diuji oleh lembaga audit medis nasional dan internasional demi menjamin kepatuhan protokol klinis tertinggi.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-4 max-w-4xl mx-auto">
          {[
            { title: 'KARS PARIPURNA', body: 'Bintang 5 Akreditasi Nasional', label: 'Nasional' },
            { title: 'ISO 27001 SECURE', body: 'Enkripsi Data HIPAA Compliant', label: 'Keamanan' },
            { title: 'SATU SEHAT READY', body: 'Kemenkes RI Terintegrasi', label: 'Integrasi' },
            { title: 'BPJS KESEHATAN', body: 'Mitra Faskes Tingkat Lanjut', label: 'Kemitraan' }
          ].map((item, i) => (
            <div key={i} className="p-4 bg-white dark:bg-slate-900 border border-slate-100/60 dark:border-slate-850 rounded-2xl flex flex-col justify-between text-center space-y-2 shadow-sm">
              <span className="text-[8px] font-bold uppercase px-2 py-0.5 rounded bg-blue-50 text-blue-600 dark:bg-slate-800 dark:text-cyan-400 w-fit mx-auto">{item.label}</span>
              <h4 className="font-black text-xs text-slate-800 dark:text-white">{item.title}</h4>
              <p className="text-[9px] text-slate-400">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
