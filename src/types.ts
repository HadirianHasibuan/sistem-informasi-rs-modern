export interface Doctor {
  id: string;
  name: string;
  specialty: 'Jantung' | 'Anak' | 'Saraf' | 'Kulit' | 'Penyakit Dalam' | 'Umum';
  rating: number;
  experience: number; // in years
  image: string;
  bio: string;
  certifications: string[];
  reviews: {
    id: string;
    patientName: string;
    rating: number;
    text: string;
    date: string;
  }[];
  schedule: {
    day: 'Senin' | 'Selasa' | 'Rabu' | 'Kamis' | 'Jumat' | 'Sabtu';
    slots: string[];
  }[];
  price: number;
}

export interface Patient {
  id: string;
  username: string;
  name: string;
  email: string;
  nik: string;
  phone: string;
  dob: string;
  gender: 'Laki-laki' | 'Perempuan';
  address: string;
  balance: number;
  image?: string;
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  doctorName: string;
  diagnosis: string;
  therapy: string;
  prescription: string;
  notes: string;
  labResultUrl?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  status: 'Menunggu' | 'Selesai' | 'Dibatalkan';
  paymentStatus: 'Belum Bayar' | 'Lunas';
  price: number;
  notes: string;
  createdAt: string;
}

export interface BedStatus {
  id: string;
  className: 'VIP' | 'Kelas 1' | 'Kelas 2' | 'Kelas 3' | 'ICU' | 'Isolasi';
  total: number;
  available: number;
  pricePerDay: number;
}

export interface HealthArticle {
  id: string;
  title: string;
  category: 'Gaya Hidup' | 'Nutrisi' | 'Teknologi' | 'Anak' | 'Jantung';
  author: string;
  date: string;
  excerpt: string;
  content: string;
  image: string;
  readTime: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface QueueStatus {
  specialty: string;
  currentNumber: number;
  totalQueue: number;
  averageTime: number; // in minutes
}

export interface SystemLog {
  id: string;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'error';
  message: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  date: string;
  read: boolean;
  type: 'info' | 'success' | 'warning';
}
