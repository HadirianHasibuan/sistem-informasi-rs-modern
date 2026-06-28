import { Doctor, BedStatus, Patient, Appointment, MedicalRecord, SystemLog, Notification, QueueStatus } from '../types';
import { INITIAL_DOCTORS, INITIAL_BEDS, QUEUES, SYSTEM_LOGS } from '../data/mockData';

// Constants for keys
const KEY_DOCTORS = 'rs_doctors';
const KEY_BEDS = 'rs_beds';
const KEY_PATIENTS = 'rs_patients';
const KEY_APPOINTMENTS = 'rs_appointments';
const KEY_RECORDS = 'rs_records';
const KEY_LOGS = 'rs_logs';
const KEY_QUEUES = 'rs_queues';
const KEY_NOTIFICATIONS = 'rs_notifications';

// Default patient for out-of-the-box demo
const DEFAULT_PATIENT: Patient = {
  id: 'pat-budi',
  username: 'pasien',
  name: 'Budi Santoso',
  email: 'budi.santoso@gmail.com',
  nik: '3171020304050001',
  phone: '081234567890',
  dob: '1992-05-12',
  gender: 'Laki-laki',
  address: 'Jl. Sudirman No. 45, Jakarta Selatan',
  balance: 1500000,
  image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=250'
};

const DEFAULT_APPOINTMENTS: Appointment[] = [
  {
    id: 'apt-101',
    patientId: 'pat-budi',
    patientName: 'Budi Santoso',
    doctorId: 'doc-1',
    doctorName: 'Dr. Adrian Pratama, Sp.JP',
    specialty: 'Jantung',
    date: '2026-06-15',
    time: '09:00 - 11:00',
    status: 'Selesai',
    paymentStatus: 'Lunas',
    price: 150000,
    notes: 'Konsultasi keluhan sesak napas ringan setelah berjalan jauh.',
    createdAt: '2026-06-12T10:00:00Z'
  },
  {
    id: 'apt-102',
    patientId: 'pat-budi',
    patientName: 'Budi Santoso',
    doctorId: 'doc-5',
    doctorName: 'Dr. Hendra Kusuma, Sp.PD',
    specialty: 'Penyakit Dalam',
    date: '2026-07-05',
    time: '14:00 - 16:00',
    status: 'Menunggu',
    paymentStatus: 'Lunas',
    price: 160000,
    notes: 'Pemeriksaan rutin gula darah dan diabetes melitus.',
    createdAt: '2026-06-27T08:30:00Z'
  }
];

const DEFAULT_RECORDS: MedicalRecord[] = [
  {
    id: 'rec-201',
    patientId: 'pat-budi',
    patientName: 'Budi Santoso',
    date: '2026-06-15',
    doctorName: 'Dr. Adrian Pratama, Sp.JP',
    diagnosis: 'Hipertensi Ringan (Tahap 1)',
    therapy: 'Terapi farmakologis, olahraga kardio intensitas sedang 3x seminggu, diet rendah garam (DASH diet).',
    prescription: 'Amlodipine 5mg (1 x sehari pagi hari setelah makan, 30 Tablet)',
    notes: 'Kadar kolesterol dalam batas normal. Kontrol kembali 1 bulan lagi untuk memantau tekanan darah.',
    labResultUrl: 'https://images.unsplash.com/photo-1579154204601-01588f351167?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'rec-202',
    patientId: 'pat-budi',
    patientName: 'Budi Santoso',
    date: '2026-05-10',
    doctorName: 'Dr. Hendra Kusuma, Sp.PD',
    diagnosis: 'Dispepsia Fungsional',
    therapy: 'Makan porsi kecil tapi sering, kurangi makanan berlemak, pedas, asam, kafein, dan hindari stres berkepanjangan.',
    prescription: 'Omeprazole 20mg (2 x sehari 30 menit sebelum makan, 14 Kapsul), Antasida Syrup (3 x sehari 1 sendok makan)',
    notes: 'Keluhan perih di ulu hati berkurang jika makan teratur.'
  }
];

const DEFAULT_NOTIFICATIONS: Notification[] = [
  {
    id: 'notif-1',
    title: 'Pembayaran Berhasil 🎉',
    message: 'Pembayaran appointment untuk Dr. Hendra Kusuma sebesar Rp 160.000 telah sukses dikonfirmasi.',
    date: '28 Juni 2026',
    read: false,
    type: 'success'
  },
  {
    id: 'notif-2',
    title: 'Hasil Lab Tersedia 🔬',
    message: 'Hasil pemeriksaan laboratorium darah lengkap Anda pada 15 Juni 2026 telah diunggah oleh laboratorium.',
    date: '16 Juni 2026',
    read: true,
    type: 'info'
  },
  {
    id: 'notif-3',
    title: 'Pengingat Janji Temu ⏰',
    message: 'Jangan lupa janji temu dengan Dr. Adrian Pratama besok jam 09:00 pagi.',
    date: '14 Juni 2026',
    read: true,
    type: 'warning'
  }
];

// Initialize database with default data if not present
export const initializeDB = () => {
  if (typeof window === 'undefined') return;

  if (!localStorage.getItem(KEY_DOCTORS)) {
    localStorage.setItem(KEY_DOCTORS, JSON.stringify(INITIAL_DOCTORS));
  } else {
    // Sync images and details for default doctors to ensure any missing or stale photos are updated
    try {
      const stored = JSON.parse(localStorage.getItem(KEY_DOCTORS) || '[]');
      let updated = false;
      const updatedDoctors = stored.map((doc: any) => {
        const initDoc = INITIAL_DOCTORS.find((d) => d.id === doc.id);
        if (initDoc && (!doc.image || doc.image === '' || doc.image !== initDoc.image)) {
          doc.image = initDoc.image;
          updated = true;
        }
        return doc;
      });
      if (updated) {
        localStorage.setItem(KEY_DOCTORS, JSON.stringify(updatedDoctors));
      }
    } catch (e) {
      console.error('Error syncing doctor photos:', e);
    }
  }
  if (!localStorage.getItem(KEY_BEDS)) {
    localStorage.setItem(KEY_BEDS, JSON.stringify(INITIAL_BEDS));
  }
  if (!localStorage.getItem(KEY_PATIENTS)) {
    localStorage.setItem(KEY_PATIENTS, JSON.stringify([DEFAULT_PATIENT]));
  } else {
    // Sync default patient details like image to ensure it is populated for existing sessions
    try {
      const stored = JSON.parse(localStorage.getItem(KEY_PATIENTS) || '[]');
      let updated = false;
      const updatedPatients = stored.map((pat: any) => {
        if (pat.id === DEFAULT_PATIENT.id && (!pat.image || pat.image === '')) {
          pat.image = DEFAULT_PATIENT.image;
          updated = true;
        } else if (!pat.image || pat.image === '') {
          // fallback based on gender for any custom registered patient who didn't get an image
          pat.image = pat.gender === 'Perempuan'
            ? 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250'
            : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250';
          updated = true;
        }
        return pat;
      });
      if (updated) {
        localStorage.setItem(KEY_PATIENTS, JSON.stringify(updatedPatients));
      }
    } catch (e) {
      console.error('Error syncing patient photo:', e);
    }
  }
  if (!localStorage.getItem(KEY_APPOINTMENTS)) {
    localStorage.setItem(KEY_APPOINTMENTS, JSON.stringify(DEFAULT_APPOINTMENTS));
  }
  if (!localStorage.getItem(KEY_RECORDS)) {
    localStorage.setItem(KEY_RECORDS, JSON.stringify(DEFAULT_RECORDS));
  }
  if (!localStorage.getItem(KEY_LOGS)) {
    localStorage.setItem(KEY_LOGS, JSON.stringify(SYSTEM_LOGS));
  }
  if (!localStorage.getItem(KEY_QUEUES)) {
    localStorage.setItem(KEY_QUEUES, JSON.stringify(QUEUES));
  }
  if (!localStorage.getItem(KEY_NOTIFICATIONS)) {
    localStorage.setItem(KEY_NOTIFICATIONS, JSON.stringify(DEFAULT_NOTIFICATIONS));
  }
};

// Generic getters and setters
export const getData = <T>(key: string): T[] => {
  initializeDB();
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

export const saveData = <T>(key: string, data: T[]): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

// Doctors API
export const getDoctors = (): Doctor[] => getData<Doctor>(KEY_DOCTORS);
export const saveDoctors = (doctors: Doctor[]) => saveData(KEY_DOCTORS, doctors);

// Beds API
export const getBeds = (): BedStatus[] => getData<BedStatus>(KEY_BEDS);
export const saveBeds = (beds: BedStatus[]) => saveData(KEY_BEDS, beds);

// Patients API
export const getPatients = (): Patient[] => getData<Patient>(KEY_PATIENTS);
export const savePatients = (patients: Patient[]) => saveData(KEY_PATIENTS, patients);

// Appointments API
export const getAppointments = (): Appointment[] => getData<Appointment>(KEY_APPOINTMENTS);
export const saveAppointments = (appointments: Appointment[]) => saveData(KEY_APPOINTMENTS, appointments);

// Records API
export const getRecords = (): MedicalRecord[] => getData<MedicalRecord>(KEY_RECORDS);
export const saveRecords = (records: MedicalRecord[]) => saveData(KEY_RECORDS, records);

// Logs API
export const getLogs = (): SystemLog[] => getData<SystemLog>(KEY_LOGS);
export const saveLogs = (logs: SystemLog[]) => saveData(KEY_LOGS, logs);
export const addLog = (type: 'info' | 'success' | 'warning' | 'error', message: string) => {
  const logs = getLogs();
  const now = new Date();
  const timestamp = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  const newLog: SystemLog = {
    id: `log-${Date.now()}`,
    timestamp,
    type,
    message
  };
  saveLogs([newLog, ...logs].slice(0, 50)); // limit 50 logs
};

// Queues API
export const getQueues = (): QueueStatus[] => getData<QueueStatus>(KEY_QUEUES);
export const saveQueues = (queues: QueueStatus[]) => saveData(KEY_QUEUES, queues);

// Notifications API
export const getNotifications = (): Notification[] => getData<Notification>(KEY_NOTIFICATIONS);
export const saveNotifications = (notifications: Notification[]) => saveData(KEY_NOTIFICATIONS, notifications);
export const addNotification = (title: string, message: string, type: 'info' | 'success' | 'warning' = 'info') => {
  const notifications = getNotifications();
  const dateStr = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const newNotif: Notification = {
    id: `notif-${Date.now()}`,
    title,
    message,
    date: dateStr,
    read: false,
    type
  };
  saveNotifications([newNotif, ...notifications]);
};
