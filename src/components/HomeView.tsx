import { useState } from 'react';
import { Calendar, Users, Stethoscope, Hotel, ArrowRight, HeartPulse, Shield, Star, Plus, CheckCircle, ChevronDown, Award } from 'lucide-react';
import { FAQS, HEALTH_ARTICLES } from '../data/mockData';
import { getDoctors, getBeds } from '../utils/storage';

interface HomeViewProps {
  onTabChange: (tab: string) => void;
  onOpenAuth: (tab: 'login' | 'register') => void;
  onSelectDoctor: (doctorId: string) => void;
}

export default function HomeView({ onTabChange, onOpenAuth, onSelectDoctor }: HomeViewProps) {
  const [openFaq, setOpenFaq] = useState<string | null>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const doctors = getDoctors();
  const beds = getBeds();
  const availableBeds = beds.reduce((sum, b) => sum + b.available, 0);

  const stats = [
    { id: 'stat-doctors', label: 'Dokter Spesialis', value: `${doctors.length}+`, icon: Stethoscope, color: 'text-blue-600 bg-blue-50 dark:bg-blue-950/30 dark:text-cyan-400' },
    { id: 'stat-patients', label: 'Pasien Aktif Terlayani', value: '12,500+', icon: Users, color: 'text-cyan-600 bg-cyan-50 dark:bg-cyan-950/30 dark:text-cyan-400' },
    { id: 'stat-beds', label: 'Kamar Rawat Tersedia', value: `${availableBeds} Bed`, icon: Hotel, color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-400' },
    { id: 'stat-rating', label: 'Kepuasan Layanan', value: '4.9/5.0', icon: Star, color: 'text-amber-500 bg-amber-50 dark:bg-amber-950/30' },
  ];

  const testimonials = [
    {
      id: 1,
      name: 'Rudi Hermawan',
      age: 45,
      disease: 'Pasien Rawat Jalan Jantung',
      text: 'Pelayanan di Medika Modern luar biasa cepat. Pendaftaran online sangat membantu saya tidak perlu antre panjang sejak subuh. Dokter Adrian sangat detail memberikan diagnosa.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
    },
    {
      id: 2,
      name: 'Amalia Siregar',
      age: 29,
      disease: 'Ibu dari Pasien Anak (Bayi)',
      text: 'Sistem rekam medis digitalnya top banget. Semua riwayat imunisasi dan resep anak saya tercatat rapi dan bisa saya lihat kapan saja dari HP. Suster dan Dokter Sarah sangat ramah!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200'
    },
    {
      id: 3,
      name: 'Yusuf Maulana',
      age: 38,
      disease: 'Pasien Konsultasi Saraf',
      text: 'Sistem antrian online di sini sangat transparan. Saya bisa lihat nomor antrian yang sedang berjalan dari rumah, jadi baru berangkat ke RS saat nomor saya sudah dekat. Sangat efisien!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200'
    }
  ];

  return (
    <div className="space-y-24 pb-16">
      
      {/* 1. HERO SECTION WITH GLASSMORPHISM AND MODERN GRAPHICS */}
      <section id="hero-section" className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-b from-blue-50/50 via-white to-transparent dark:from-slate-950 dark:via-slate-900/50 dark:to-slate-950">
        
        {/* Decorative Grid and Ambient Lights */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl dark:bg-cyan-500/5"></div>
        <div className="absolute top-1/3 right-1/10 w-96 h-96 bg-emerald-400/10 rounded-full blur-3xl dark:bg-emerald-500/5"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Headlines & CTA */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/50 border border-blue-100/50 dark:border-blue-900/30 text-xs font-semibold text-blue-600 dark:text-cyan-400">
                <Shield className="w-3.5 h-3.5 text-blue-500" /> Rumah Sakit Pintar Terakreditasi Paripurna
              </div>
              
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
                Pelayanan Kesehatan <br />
                <span className="bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent dark:from-cyan-400 dark:to-emerald-400">
                  Digital Cepat & Modern
                </span> 🏥
              </h1>
              
              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Nikmati kemudahan pendaftaran pasien online, pemantauan antrian real-time, konsultasi dokter virtual, rekam medis terenkripsi, dan monitoring kamar rawat dalam satu platform kesehatan futuristik.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  onClick={() => onOpenAuth('register')}
                  id="btn-hero-register"
                  className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-500 dark:from-cyan-500 dark:to-emerald-500 text-white font-bold rounded-2xl shadow-lg shadow-blue-500/20 hover:shadow-xl hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Daftar Sekarang <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onTabChange('dokter')}
                  id="btn-hero-appointment"
                  className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-800 font-bold rounded-2xl shadow-sm hover:bg-slate-50 dark:hover:bg-slate-800 hover:scale-[1.02] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Buat Janji Dokter <Calendar className="w-5 h-5 text-blue-500" />
                </button>
              </div>

              {/* Safety Badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-100 dark:border-slate-900 max-w-md mx-auto lg:mx-0">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400">HIPAA Secured</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400">Satu Sehat</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="text-[11px] font-bold text-slate-600 dark:text-slate-400">KARS Bintang 5</span>
                </div>
              </div>
            </div>

            {/* Right Column: High Quality Graphic / Dashboard Illustration */}
            <div className="lg:col-span-5 relative mt-10 lg:mt-0">
              
              {/* Backglow Circle */}
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-cyan-400 rounded-[40px] opacity-10 dark:opacity-20 blur-2xl rotate-6 scale-95"></div>
              
              {/* Main Premium Floating Illustration */}
              <div className="relative rounded-[32px] overflow-hidden border border-slate-100 dark:border-slate-850 shadow-2xl bg-white dark:bg-slate-900 p-4 transition-all duration-300 hover:shadow-blue-500/5">
                
                {/* Header of Mockup App */}
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-850">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                    <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-0.5 rounded-full uppercase">Medika Portal v2.4</span>
                </div>

                <div className="space-y-4">
                  {/* Doctor Card Mockup */}
                  <div className="p-3.5 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl text-white relative overflow-hidden shadow-md">
                    <div className="absolute right-[-20px] top-[-20px] w-32 h-32 bg-white/5 rounded-full"></div>
                    <div className="flex items-start justify-between relative z-10">
                      <div>
                        <p className="text-[10px] text-blue-100 font-bold uppercase tracking-wider">Sedang Bertugas Hari Ini</p>
                        <h4 className="font-bold text-base mt-1">Dr. Adrian Pratama, Sp.JP</h4>
                        <p className="text-xs text-cyan-100">Spesialis Jantung & Pembuluh Darah</p>
                      </div>
                      <div className="px-2 py-1 bg-white/20 rounded-lg text-[10px] font-bold backdrop-blur-md">Poli Jantung</div>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-[11px] bg-black/10 p-2 rounded-xl backdrop-blur-sm">
                      <span>Antrian saat ini: <strong>No. 08</strong></span>
                      <span>Estimasi: <strong>15 Menit</strong></span>
                    </div>
                  </div>

                  {/* Bed and Stats Miniature */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-800">
                      <p className="text-[10px] text-slate-400 font-bold">KAMAR ICU TERSEDIA</p>
                      <p className="text-xl font-black text-slate-800 dark:text-white mt-1">2 <span className="text-xs text-red-500 font-bold">Kritis</span></p>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div className="bg-red-500 h-full rounded-full" style={{ width: '85%' }}></div>
                      </div>
                    </div>
                    
                    <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-800">
                      <p className="text-[10px] text-slate-400 font-bold">PASIEN RAWAT JALAN</p>
                      <p className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-1">112 <span className="text-xs font-bold text-slate-400">Aktif</span></p>
                      <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full mt-2 overflow-hidden">
                        <div className="bg-emerald-500 h-full rounded-full" style={{ width: '45%' }}></div>
                      </div>
                    </div>
                  </div>

                  {/* Activity Log Mini Panel */}
                  <div className="p-3 bg-slate-50 dark:bg-slate-850 rounded-xl border border-slate-100 dark:border-slate-800">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold text-slate-400">AKSES LOG AMAN</span>
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping"></span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 flex justify-between">
                        <span>[08:15] Rekam Medis Enkripsi</span>
                        <span className="text-emerald-500">SUKSES</span>
                      </div>
                      <div className="text-[10px] font-mono text-slate-500 dark:text-slate-400 flex justify-between">
                        <span>[08:02] Cloud Backup Server</span>
                        <span className="text-emerald-500">TERHUBUNG</span>
                      </div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Decorative Tiny Elements */}
              <div className="absolute top-[-10px] left-[-20px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-3 rounded-2xl shadow-lg flex items-center gap-2.5 animate-bounce" style={{ animationDuration: '4s' }}>
                <div className="p-1.5 bg-emerald-50 dark:bg-emerald-950/20 rounded-lg text-emerald-500">
                  <HeartPulse className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold">Detak Jantung</p>
                  <p className="text-xs font-black text-slate-800 dark:text-white">72 bpm (Normal)</p>
                </div>
              </div>

              <div className="absolute bottom-[-15px] right-[-10px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-3 rounded-2xl shadow-lg flex items-center gap-2.5 animate-bounce" style={{ animationDuration: '6s' }}>
                <div className="p-1.5 bg-amber-50 dark:bg-amber-950/20 rounded-lg text-amber-500">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-bold">Sertifikat RS</p>
                  <p className="text-xs font-black text-slate-800 dark:text-white">KARS Paripurna ⭐</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* 2. STATS SECTION */}
      <section id="stats-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="p-6 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl shadow-sm hover:shadow-md transition-all duration-300"
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-2xl shrink-0 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-400 leading-none">{stat.label}</p>
                  <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1.5">{stat.value}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. LATEST MEDICAL ARTICLES */}
      <section id="featured-blog-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-widest block mb-2">Edukasi Medis</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Artikel Kesehatan Terkini</h2>
          </div>
          <button
            onClick={() => onTabChange('blog')}
            className="group mt-4 md:mt-0 flex items-center gap-1.5 text-sm font-bold text-blue-600 dark:text-cyan-400 hover:underline"
          >
            Lihat Semua Artikel <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {HEALTH_ARTICLES.slice(0, 3).map((article) => (
            <article
              key={article.id}
              className="group bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-3xl shadow-sm hover:shadow-lg overflow-hidden transition-all duration-300 flex flex-col h-full"
            >
              <div className="relative h-48 overflow-hidden shrink-0 bg-slate-100">
                <img
                  src={article.image}
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-4 left-4 text-[10px] font-bold text-white bg-blue-600 dark:bg-cyan-500 px-3 py-1 rounded-full uppercase shadow-md">
                  {article.category}
                </span>
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-slate-400 text-[11px] font-semibold">
                    <span>{article.author}</span>
                    <span>&bull;</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="font-bold text-lg text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {article.excerpt}
                  </p>
                </div>
                <button
                  onClick={() => onTabChange('blog')}
                  className="mt-5 text-xs font-bold text-blue-600 dark:text-cyan-400 flex items-center gap-1 group-hover:underline"
                >
                  Baca Selengkapnya <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. TESTIMONIALS CAROUSEL SECTION */}
      <section id="testimonials-section" className="relative py-20 bg-slate-50/50 dark:bg-slate-900/40 border-y border-slate-100 dark:border-slate-900">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-widest block mb-2">Suara Pasien Kami</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Ulasan Jujur dari Mereka yang Pulih</h2>
          </div>

          <div className="relative p-8 sm:p-12 rounded-[32px] bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 shadow-xl overflow-hidden">
            {/* Quote design background */}
            <div className="absolute top-6 left-8 text-slate-100 dark:text-slate-800 text-7xl font-serif select-none pointer-events-none">&ldquo;</div>
            <div className="absolute bottom-6 right-8 text-slate-100 dark:text-slate-800 text-7xl font-serif select-none pointer-events-none">&rdquo;</div>

            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl overflow-hidden bg-slate-100 shadow-md shrink-0 ring-4 ring-blue-50 dark:ring-slate-800">
                <img
                  src={testimonials[activeTestimonial].image}
                  alt={testimonials[activeTestimonial].name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-4 text-center md:text-left flex-1">
                <div className="flex justify-center md:justify-start gap-1">
                  {[...Array(Math.round(testimonials[activeTestimonial].rating))].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-sm sm:text-base italic text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                  &ldquo;{testimonials[activeTestimonial].text}&rdquo;
                </p>
                <div>
                  <h4 className="font-bold text-base text-slate-800 dark:text-white">
                    {testimonials[activeTestimonial].name} <span className="text-xs font-normal text-slate-400">({testimonials[activeTestimonial].age} Tahun)</span>
                  </h4>
                  <p className="text-xs text-blue-600 dark:text-cyan-400 font-bold uppercase mt-0.5">{testimonials[activeTestimonial].disease}</p>
                </div>
              </div>
            </div>

            {/* Testimonials indicator dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                    activeTestimonial === index ? 'w-8 bg-blue-600 dark:bg-cyan-400' : 'bg-slate-200 dark:bg-slate-700'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ SECTION */}
      <section id="faq-section" className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-widest block mb-2">Pusat Bantuan</span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">Pertanyaan yang Sering Diajukan (FAQ)</h2>
          <p className="text-xs text-slate-400 mt-2">Dapatkan jawaban instan seputar operasional, keandalan, dan privasi medis di Medika Modern.</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpened = openFaq === faq.id;
            return (
              <div
                key={faq.id}
                className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl overflow-hidden shadow-sm transition-all duration-300"
              >
                <button
                  onClick={() => setOpenFaq(isOpened ? null : faq.id)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left font-bold text-sm sm:text-base text-slate-800 dark:text-white hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isOpened ? 'rotate-180 text-blue-500' : ''}`} />
                </button>
                <div
                  className={`transition-all duration-300 overflow-hidden ${
                    isOpened ? 'max-h-48 border-t border-slate-50 dark:border-slate-800' : 'max-h-0'
                  }`}
                >
                  <div className="p-6 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed bg-slate-50/30 dark:bg-slate-900/50">
                    {faq.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
