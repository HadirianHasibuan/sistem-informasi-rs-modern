import { HeartPulse, Phone, Mail, MapPin, Shield, Star, Award, Instagram, Facebook, Youtube } from 'lucide-react';

interface FooterProps {
  onTabChange: (tab: string) => void;
}

export default function Footer({ onTabChange }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="main-footer" className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t border-slate-800 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Hospital Logo and Profile */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => onTabChange('home')}>
              <div className="p-2 bg-gradient-to-br from-blue-600 to-cyan-400 rounded-xl shadow-md">
                <HeartPulse className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-extrabold tracking-tight text-white">
                Medika<span className="font-light text-slate-400">Modern</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Pelayanan kesehatan modern berbasis digital dengan memadukan keahlian medis terbaik dunia, teknologi diagnostik canggih, dan empati penuh kasih sayang.
            </p>
            {/* Accreditation Badge */}
            <div className="p-3 bg-slate-850 border border-slate-800 rounded-2xl flex items-center gap-3">
              <div className="p-1.5 bg-amber-500/10 rounded-lg">
                <Award className="w-5 h-5 text-amber-500" />
              </div>
              <div>
                <p className="text-[11px] font-bold text-white uppercase leading-none">Akreditasi KARS</p>
                <p className="text-[10px] text-slate-400">Tingkat Paripurna (Bintang 5)</p>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-5">Navigasi Utama</h3>
            <ul className="space-y-3 text-sm">
              {[
                { id: 'home', label: 'Halaman Utama' },
                { id: 'layanan', label: 'Portal Layanan Medis' },
                { id: 'dokter', label: 'Cari Dokter Spesialis' },
                { id: 'tentang-kami', label: 'Visi, Misi & Profil' },
                { id: 'blog', label: 'Edukasi & Artikel Sehat' },
                { id: 'kontak', label: 'Kontak & Dukungan' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onTabChange(link.id)}
                    className="hover:text-cyan-400 transition-colors hover:translate-x-1 duration-200 transform inline-flex items-center"
                  >
                    <span className="mr-1">&rsaquo;</span> {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Medical Services Highlight */}
          <div>
            <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-5">Layanan Unggulan</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <span className="text-white font-semibold block text-xs">Pusat Jantung & Pembuluh Darah</span>
                <span className="text-[11px]">Kateterisasi, ring jantung, & pasang alat pacu</span>
              </li>
              <li>
                <span className="text-white font-semibold block text-xs">Layanan Gawat Darurat (UGD 24 Jam)</span>
                <span className="text-[11px]">Respons cepat darurat & ambulans pintar</span>
              </li>
              <li>
                <span className="text-white font-semibold block text-xs">Poli Anak & Tumbuh Kembang</span>
                <span className="text-[11px]">Imunisasi terpadu & konsultasi gizi anak</span>
              </li>
              <li>
                <span className="text-white font-semibold block text-xs">Digital Tele-Consultation</span>
                <span className="text-[11px]">Chat dengan dokter langsung dari rumah</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Support */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm tracking-wider uppercase">Kontak & Lokasi</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <span className="text-xs">Jl. Sudirman No. 45, Karet Semanggi, Jakarta Selatan, 12930</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-xs">Hotline: (021) 500-911 / UGD: 119</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-5 h-5 text-blue-400 shrink-0" />
                <span className="text-xs">info@medikamodern.id</span>
              </li>
            </ul>
            
            {/* Social Icons */}
            <div className="flex gap-3 pt-2">
              <a href="#instagram" className="p-2 bg-slate-800 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-red-500 hover:to-purple-600 rounded-xl text-slate-400 hover:text-white transition-all duration-300">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#facebook" className="p-2 bg-slate-800 hover:bg-blue-600 rounded-xl text-slate-400 hover:text-white transition-all duration-300">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#youtube" className="p-2 bg-slate-800 hover:bg-red-600 rounded-xl text-slate-400 hover:text-white transition-all duration-300">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Footer Bottom Rights */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500">
          <p>&copy; {currentYear} Rumah Sakit Medika Modern. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#privacy" className="hover:text-white transition-colors">Kebijakan Privasi</a>
            <a href="#terms" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
            <a href="#hipaa" className="hover:text-white transition-colors">Keamanan Data (HIPAA)</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
