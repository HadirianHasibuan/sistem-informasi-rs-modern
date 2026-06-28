import { Doctor, BedStatus, HealthArticle, FAQItem, QueueStatus, SystemLog } from '../types';

export const INITIAL_DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Adrian Pratama, Sp.JP',
    specialty: 'Jantung',
    rating: 4.9,
    experience: 12,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    bio: 'Dr. Adrian adalah dokter spesialis jantung lulusan Universitas Indonesia dengan pengalaman lebih dari satu dekade dalam menangani gangguan kardiovaskular kronis, kateterisasi jantung, dan pencegahan stroke.',
    certifications: [
      'Spesialis Jantung & Pembuluh Darah (UI)',
      'Fellow of the Indonesian Heart Association (IHA)',
      'Advanced Cardiac Life Support Certified'
    ],
    reviews: [
      { id: 'rev-1', patientName: 'Siti Rahma', rating: 5, text: 'Sangat sabar menjelaskan kondisi jantung ayah saya. Pengobatannya sangat tepat.', date: '2026-06-15' },
      { id: 'rev-2', patientName: 'Budi Santoso', rating: 4.8, text: 'Sangat ahli, ramah, dan kliniknya sangat futuristik.', date: '2026-06-10' }
    ],
    schedule: [
      { day: 'Senin', slots: ['09:00 - 11:00', '13:00 - 15:00'] },
      { day: 'Rabu', slots: ['09:00 - 11:00', '16:00 - 18:00'] },
      { day: 'Jumat', slots: ['10:00 - 12:00', '14:00 - 16:00'] }
    ],
    price: 150000
  },
  {
    id: 'doc-2',
    name: 'Dr. Sarah Wijaya, Sp.A',
    specialty: 'Anak',
    rating: 4.8,
    experience: 8,
    image: 'https://images.unsplash.com/photo-1673865641073-4479f93a7776?auto=format&fit=crop&crop=faces&q=80&w=400',
    bio: 'Dr. Sarah berfokus pada tumbuh kembang anak, imunisasi terjadwal, dan penanganan penyakit infeksi akut pada bayi hingga remaja. Pendekatannya yang hangat membuat anak-anak merasa sangat nyaman.',
    certifications: [
      'Spesialis Ilmu Kesehatan Anak (Airlangga)',
      'Ikatan Dokter Anak Indonesia (IDAI) Member',
      'Sertifikasi Konsultan Tumbuh Kembang'
    ],
    reviews: [
      { id: 'rev-3', patientName: 'Dewi Lestari', rating: 5, text: 'Dokter anak paling sabar yang pernah saya temui. Anak saya tidak takut saat diperiksa.', date: '2026-06-20' },
      { id: 'rev-4', patientName: 'Reza Fahmi', rating: 4.6, text: 'Saran nutrisinya sangat membantu mengatasi GTM pada anak.', date: '2026-06-18' }
    ],
    schedule: [
      { day: 'Selasa', slots: ['08:00 - 10:00', '13:00 - 15:00'] },
      { day: 'Kamis', slots: ['08:00 - 10:00', '15:00 - 17:00'] },
      { day: 'Sabtu', slots: ['09:00 - 12:00'] }
    ],
    price: 120000
  },
  {
    id: 'doc-3',
    name: 'Dr. Gunawan Wibisono, Sp.S',
    specialty: 'Saraf',
    rating: 4.7,
    experience: 15,
    image: 'https://images.unsplash.com/photo-1758691463582-11aea602cd4a?auto=format&fit=crop&crop=faces&q=80&w=400',
    bio: 'Dr. Gunawan mengkhususkan diri dalam pengobatan penyakit saraf pusat dan perifer, seperti migrain kronis, saraf terjepit, stroke, Parkinson, dan gangguan memori.',
    certifications: [
      'Spesialis Neurologi (Gadjah Mada)',
      'Perhimpunan Dokter Spesialis Saraf Indonesia (PERDOSSI)',
      'Sertifikasi Bedah Mikro Saraf Terapan'
    ],
    reviews: [
      { id: 'rev-5', patientName: 'Hendarto', rating: 4.5, text: 'Terapi vertigo dari dokter Gunawan sangat ampuh, sekarang sudah jarang kambuh.', date: '2026-06-22' }
    ],
    schedule: [
      { day: 'Senin', slots: ['10:00 - 12:00', '15:00 - 17:00'] },
      { day: 'Selasa', slots: ['10:00 - 12:00', '14:00 - 16:00'] },
      { day: 'Kamis', slots: ['13:00 - 15:00', '16:00 - 18:00'] }
    ],
    price: 140000
  },
  {
    id: 'doc-4',
    name: 'Dr. Amanda Lestari, Sp.KK',
    specialty: 'Kulit',
    rating: 4.9,
    experience: 6,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    bio: 'Dr. Amanda melayani perawatan dermatologi medis dan kosmetik. Ahli dalam menangani masalah jerawat kronis, alergi kulit, psoriasis, serta terapi laser modern.',
    certifications: [
      'Spesialis Kulit & Kelamin (UI)',
      'Indonesian Society of Dermatology and Venereology (PERDOSKI)',
      'Laser & Aesthetic Medicine Certified (Seoul, South Korea)'
    ],
    reviews: [
      { id: 'rev-6', patientName: 'Vania Amanda', rating: 5, text: 'Masalah jerawat menahun saya selesai berkat resep dan treatment laser di sini. Sangat puas!', date: '2026-06-25' }
    ],
    schedule: [
      { day: 'Rabu', slots: ['13:00 - 15:00', '18:00 - 20:00'] },
      { day: 'Jumat', slots: ['13:00 - 15:00', '16:00 - 18:00'] },
      { day: 'Sabtu', slots: ['13:00 - 16:00'] }
    ],
    price: 130000
  },
  {
    id: 'doc-5',
    name: 'Dr. Hendra Kusuma, Sp.PD',
    specialty: 'Penyakit Dalam',
    rating: 4.8,
    experience: 18,
    image: 'https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?auto=format&fit=crop&crop=faces&q=80&w=400',
    bio: 'Dr. Hendra adalah konsultan penyakit dalam senior yang ahli dalam manajemen diabetes melitus, hipertensi, gangguan ginjal, dan masalah pencernaan kompleks.',
    certifications: [
      'Spesialis Penyakit Dalam (UI)',
      'Sub-spesialis Endokrinologi & Metabolik',
      'Perhimpunan Peneliti Hati Indonesia (PPHI)'
    ],
    reviews: [
      { id: 'rev-7', patientName: 'Aris Nugroho', rating: 4.8, text: 'Konsultasi diabetes berkala selalu memuaskan. Kadar gula saya sekarang terkendali.', date: '2026-06-12' }
    ],
    schedule: [
      { day: 'Senin', slots: ['08:00 - 10:00', '14:00 - 16:00'] },
      { day: 'Selasa', slots: ['08:00 - 10:00', '16:00 - 18:00'] },
      { day: 'Kamis', slots: ['09:00 - 11:00', '14:00 - 16:00'] }
    ],
    price: 160000
  },
  {
    id: 'doc-6',
    name: 'Dr. Rian Hidayat',
    specialty: 'Umum',
    rating: 4.6,
    experience: 5,
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    bio: 'Dr. Rian siap melayani konsultasi kesehatan primer, pemeriksaan fisik berkala, diagnosis penyakit umum, rujukan spesialis, serta edukasi gaya hidup sehat.',
    certifications: [
      'Dokter Umum (Universitas Padjadjaran)',
      'Sertifikasi Penanganan Gawat Darurat (ATLS/ACLS)',
      'Sertifikasi Kedokteran Preventif'
    ],
    reviews: [
      { id: 'rev-8', patientName: 'Rahmat', rating: 4.7, text: 'Dokternya ramah, solutif, dan komunikatif sekali.', date: '2026-06-24' }
    ],
    schedule: [
      { day: 'Senin', slots: ['08:00 - 12:00', '13:00 - 17:00'] },
      { day: 'Selasa', slots: ['08:00 - 12:00', '13:00 - 17:00'] },
      { day: 'Rabu', slots: ['08:00 - 12:00', '13:00 - 17:00'] },
      { day: 'Kamis', slots: ['08:00 - 12:00', '13:00 - 17:00'] },
      { day: 'Jumat', slots: ['08:00 - 12:00', '13:00 - 17:00'] }
    ],
    price: 80000
  }
];

export const INITIAL_BEDS: BedStatus[] = [
  { id: 'bed-1', className: 'VIP', total: 15, available: 4, pricePerDay: 1500000 },
  { id: 'bed-2', className: 'Kelas 1', total: 40, available: 12, pricePerDay: 800000 },
  { id: 'bed-3', className: 'Kelas 2', total: 60, available: 18, pricePerDay: 500000 },
  { id: 'bed-4', className: 'Kelas 3', total: 100, available: 32, pricePerDay: 250000 },
  { id: 'bed-5', className: 'ICU', total: 12, available: 2, pricePerDay: 2000000 },
  { id: 'bed-6', className: 'Isolasi', total: 20, available: 7, pricePerDay: 950000 }
];

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    id: 'art-1',
    title: '5 Tips Menjaga Kesehatan Jantung Sejak Usia Muda',
    category: 'Jantung',
    author: 'Dr. Adrian Pratama, Sp.JP',
    date: '24 Juni 2026',
    excerpt: 'Kesehatan kardiovaskular dibentuk sejak masa muda. Pelajari pola makan sehat, latihan fisik terbaik, dan kebiasaan yang wajib dihindari.',
    content: 'Penyakit jantung tidak lagi hanya menyerang usia lanjut. Saat ini, gaya hidup sedenter, konsumsi makanan cepat saji berlebih, dan tingkat stres yang tinggi memicu peningkatan kasus kardiovaskular pada usia produktif.\n\nBerikut adalah 5 langkah utama menjaga jantung Anda:\n1. **Kurangi Makanan Olahan**: Batasi asupan garam, lemak jenuh, dan gula berlebih.\n2. **Rutin Berolahraga**: Lakukan kardio ringan seperti jalan cepat atau bersepeda selama 150 menit per minggu.\n3. **Kelola Stres**: Meditasi, yoga, atau waktu istirahat yang cukup sangat menurunkan tekanan darah.\n4. **Hindari Rokok & Alkohol**: Zat berbahaya dalam rokok merusak dinding pembuluh darah secara permanen.\n5. **Pemeriksaan Berkala**: Lakukan pengecekan kolesterol dan tekanan darah minimal sekali setahun.',
    image: 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?auto=format&fit=crop&q=80&w=600',
    readTime: '4 Menit'
  },
  {
    id: 'art-2',
    title: 'Pentingnya Vaksinasi Lengkap pada Anak di Masa Tumbuh Kembang',
    category: 'Anak',
    author: 'Dr. Sarah Wijaya, Sp.A',
    date: '18 Juni 2026',
    excerpt: 'Imunisasi adalah perisai pelindung anak dari penyakit berbahaya. Ketahui daftar vaksinasi wajib dan pengaruhnya bagi masa depan si kecil.',
    content: 'Vaksinasi bekerja dengan melatih sistem kekebalan tubuh anak untuk mengenali dan melawan virus atau bakteri tertentu. Melewatkan jadwal imunisasi dasar dapat menempatkan si kecil pada risiko infeksi fatal seperti campak, polio, difteri, dan meningitis.\n\nJangan menunda imunisasi hanya karena khawatir efek samping ringan seperti demam ringan atau kemerahan di bekas suntikan. Efek ini wajar dan merupakan tanda kekebalan anak sedang aktif terbangun. Pastikan berkonsultasi dengan dokter spesialis anak untuk mendapatkan jadwal catch-up jika ada imunisasi yang terlambat.',
    image: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&q=80&w=600',
    readTime: '5 Menit'
  },
  {
    id: 'art-3',
    title: 'Teknologi Medis Futuristik: AI dalam Diagnosis Kesehatan Modern',
    category: 'Teknologi',
    author: 'Tim Riset Medika Modern',
    date: '10 Juni 2026',
    excerpt: 'Bagaimana kecerdasan buatan membantu mendeteksi penyakit kanker dan jantung dengan tingkat akurasi mencapai 99%?',
    content: 'Integrasi Artificial Intelligence (AI) di dunia medis sedang mengubah lanskap kesehatan secara global. Dengan kemampuan menganalisis jutaan citra medis dalam hitungan detik, AI membantu ahli radiologi mendeteksi tumor mikroskopis sebelum berkembang.\n\nDi Rumah Sakit Medika Modern, kami mulai menerapkan sistem deteksi dini berbasis algoritma cerdas pada pemeriksaan CT Scan dan MRI. Hal ini mempercepat waktu diagnosis hingga 60%, memungkinkan dokter segera memulai tindakan preventif yang menyelamatkan nyawa pasien.',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=600',
    readTime: '6 Menit'
  },
  {
    id: 'art-4',
    title: 'Panduan Nutrisi Diet Seimbang untuk Penderita Diabetes',
    category: 'Nutrisi',
    author: 'Dr. Hendra Kusuma, Sp.PD',
    date: '02 Juni 2026',
    excerpt: 'Menjaga kadar gula darah stabil tidak berarti Anda harus berhenti makan enak. Simak rahasia pengaturan karbohidrat kompleks di sini.',
    content: 'Manajemen diabetes berfokus pada pengendalian glukosa darah melalui pemilihan indeks glikemik yang tepat. Beralih ke karbohidrat kompleks seperti nasi merah, oat, dan ubi jalar dapat memberikan energi stabil tanpa memicu lonjakan insulin secara mendadak.\n\nSelain itu, perbanyak asupan serat dari sayuran hijau dan protein bebas lemak seperti dada ayam atau ikan. Hindari pemanis buatan berlebih dan biasakan membaca label nutrisi makanan kemasan sebelum membelinya.',
    image: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=600',
    readTime: '5 Menit'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'Bagaimana cara mendaftar konsultasi online?',
    answer: 'Anda perlu masuk (login) ke akun pasien Anda, lalu buka menu "Konsultasi Online" di layanan. Pilih dokter spesialis yang tersedia, jadwalkan waktu konsultasi, dan lakukan pembayaran digital secara instan.',
    category: 'Layanan'
  },
  {
    id: 'faq-2',
    question: 'Apakah hasil rekam medis digital saya aman dan terenkripsi?',
    answer: 'Sangat aman. Sistem Informasi Medika Modern menggunakan enkripsi standar industri (AES-256) untuk melindungi data pribadi, riwayat medis, dan hasil tes laboratorium Anda. Hanya dokter yang menangani dan Anda sendiri yang memiliki akses penuh.',
    category: 'Keamanan'
  },
  {
    id: 'faq-3',
    question: 'Berapa lama estimasi waktu tunggu antrian online?',
    answer: 'Rata-rata waktu tunggu antrian online adalah 10-15 menit per pasien. Anda dapat memantau nomor antrian secara real-time langsung dari smartphone Anda di halaman Layanan Antrian.',
    category: 'Layanan'
  },
  {
    id: 'faq-4',
    question: 'Bagaimana prosedur klaim asuransi kesehatan?',
    answer: 'Kami bekerja sama dengan berbagai asuransi nasional (termasuk BPJS Kesehatan) dan asuransi swasta utama. Anda cukup mengunggah kartu kepesertaan asuransi pada profil pasien Anda atau menunjukkannya di loket administrasi digital saat pendaftaran janji temu.',
    category: 'Administrasi'
  }
];

export const QUEUES: QueueStatus[] = [
  { specialty: 'Jantung', currentNumber: 8, totalQueue: 14, averageTime: 15 },
  { specialty: 'Anak', currentNumber: 15, totalQueue: 22, averageTime: 12 },
  { specialty: 'Saraf', currentNumber: 4, totalQueue: 9, averageTime: 20 },
  { specialty: 'Kulit', currentNumber: 6, totalQueue: 11, averageTime: 15 },
  { specialty: 'Penyakit Dalam', currentNumber: 12, totalQueue: 19, averageTime: 18 },
  { specialty: 'Umum', currentNumber: 24, totalQueue: 35, averageTime: 8 }
];

export const SYSTEM_LOGS: SystemLog[] = [
  { id: 'log-1', timestamp: '08:15', type: 'success', message: 'Sistem Sinkronisasi Rekam Medis Digital Berhasil' },
  { id: 'log-2', timestamp: '08:02', type: 'info', message: 'Server Backup Cloud Otomatis Berhasil Diperbarui' },
  { id: 'log-3', timestamp: '07:45', type: 'warning', message: 'Kapasitas Ruang ICU mendekati batas maksimum (Tersisa 2 Kamar)' },
  { id: 'log-4', timestamp: '07:30', type: 'info', message: 'Sistem Pembayaran Digital Gateway Terhubung' }
];
