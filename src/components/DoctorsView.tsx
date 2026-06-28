import { useState } from 'react';
import { Search, Star, Stethoscope, Award, Calendar, ChevronRight, Filter } from 'lucide-react';
import { getDoctors } from '../utils/storage';
import { Doctor } from '../types';

interface DoctorsViewProps {
  onSelectDoctor: (doctorId: string) => void;
}

export default function DoctorsView({ onSelectDoctor }: DoctorsViewProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('Semua');

  const doctors = getDoctors();

  const specialties = ['Semua', 'Jantung', 'Anak', 'Saraf', 'Kulit', 'Penyakit Dalam', 'Umum'];

  // Filter logic
  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          doc.specialty.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'Semua' || doc.specialty === selectedSpecialty;
    return matchesSearch && matchesSpecialty;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3 py-1 text-xs font-bold text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-950/40 rounded-full uppercase tracking-wider">Tim Medis Hebat</span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
          Temukan Dokter Spesialis Terbaik
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Konsultasikan keluhan medis Anda dengan jajaran dokter ahli yang bersertifikat internasional dan berpengalaman puluhan tahun di bidangnya.
        </p>
      </div>

      {/* Search and Filters Layout */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-[24px] shadow-sm space-y-5">
        
        {/* Search Bar */}
        <div className="relative">
          <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
            <Search className="w-5 h-5" />
          </span>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            id="doctor-search-input"
            placeholder="Cari nama dokter atau spesialisasi (Contoh: Adrian, Anak, Jantung)..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
          />
        </div>

        {/* Specialty Filter Buttons */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-400">
            <Filter className="w-3.5 h-3.5" /> FILTER SPESIALISASI:
          </div>
          <div className="flex flex-wrap gap-2">
            {specialties.map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpecialty(spec)}
                id={`filter-specialty-${spec.toLowerCase().replace(' ', '-')}`}
                className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                  selectedSpecialty === spec
                    ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/20 dark:bg-cyan-500 dark:border-cyan-500'
                    : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
              >
                {spec}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Grid of Doctors */}
      {filteredDoctors.length === 0 ? (
        <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-[32px] p-8">
          <div className="text-slate-300 dark:text-slate-700 text-6xl font-bold mb-4">🏥</div>
          <p className="text-base font-bold text-slate-700 dark:text-slate-300">Dokter tidak ditemukan</p>
          <p className="text-xs text-slate-400 mt-1">Cobalah menggunakan kata kunci pencarian lain atau ubah filter spesialisasi Anda.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDoctors.map((doc) => (
            <div
              key={doc.id}
              id={`doctor-card-${doc.id}`}
              className="group bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl hover:translate-y-[-4px] transition-all duration-300 flex flex-col h-full"
            >
              {/* Image & Specialty Ribbon */}
              <div className="relative h-64 bg-slate-100 shrink-0 overflow-hidden">
                <img
                  src={doc.image}
                  alt={doc.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                />
                
                {/* Specialty badge */}
                <div className="absolute top-4 left-4 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-100 dark:border-slate-850 px-3 py-1.5 rounded-2xl flex items-center gap-1.5 shadow-md">
                  <Stethoscope className="w-3.5 h-3.5 text-blue-600 dark:text-cyan-400" />
                  <span className="text-[11px] font-black text-slate-800 dark:text-slate-200">Spesialis {doc.specialty}</span>
                </div>

                {/* Rating badge */}
                <div className="absolute bottom-4 right-4 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-xl flex items-center gap-1 text-white shadow-md">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-bold">{doc.rating}</span>
                  <span className="text-[10px] text-slate-300">({doc.reviews.length})</span>
                </div>
              </div>

              {/* Doctor Details */}
              <div className="p-6 flex flex-col flex-grow justify-between">
                <div className="space-y-3">
                  <h3 className="font-extrabold text-lg text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors">
                    {doc.name}
                  </h3>
                  
                  <div className="flex items-center gap-2 text-slate-400 text-xs">
                    <Award className="w-4 h-4 text-emerald-500" />
                    <span>Pengalaman: <strong>{doc.experience} Tahun</strong></span>
                  </div>

                  <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                    {doc.bio}
                  </p>

                  <div className="pt-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Jadwal Praktik</span>
                    <div className="flex flex-wrap gap-1">
                      {doc.schedule.map((sch) => (
                        <span key={sch.day} className="text-[9px] font-bold px-2 py-0.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 rounded">
                          {sch.day}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Booking controls */}
                <div className="mt-6 pt-4 border-t border-slate-50 dark:border-slate-800/50 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block font-semibold uppercase leading-none">Tarif Konsultasi</span>
                    <span className="text-sm font-black text-slate-800 dark:text-slate-100">Rp {doc.price.toLocaleString('id-ID')}</span>
                  </div>

                  <button
                    onClick={() => onSelectDoctor(doc.id)}
                    id={`btn-book-doctor-${doc.id}`}
                    className="flex items-center gap-1.5 px-4.5 py-2.5 bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-500/10 hover:shadow-lg hover:scale-[1.02] transition-all duration-300"
                  >
                    Buat Janji <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
