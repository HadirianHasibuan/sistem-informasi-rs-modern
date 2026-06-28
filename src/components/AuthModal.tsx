import React, { useState } from 'react';
import { X, Lock, Mail, User, Eye, EyeOff, ShieldCheck, HeartPulse, UserCheck, Phone, MapPin } from 'lucide-react';
import { Patient } from '../types';
import { getPatients, savePatients, addLog, addNotification } from '../utils/storage';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: { role: 'patient' | 'admin'; data: any }) => void;
  initialTab?: 'login' | 'register';
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess, initialTab = 'login' }: AuthModalProps) {
  const [tab, setTab] = useState<'login' | 'register'>(initialTab);
  const [role, setRole] = useState<'patient' | 'admin'>('patient');
  
  // Login fields
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  
  // Register fields
  const [regUsername, setRegUsername] = useState('');
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regNik, setRegNik] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regDob, setRegDob] = useState('');
  const [regGender, setRegGender] = useState<'Laki-laki' | 'Perempuan'>('Laki-laki');
  const [regAddress, setRegAddress] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (role === 'admin') {
      if (username === 'admin' && password === 'admin123') {
        onLoginSuccess({ role: 'admin', data: { name: 'Sistem Admin' } });
        addLog('success', 'Admin berhasil login ke sistem monitoring');
        onClose();
      } else {
        setError('Username atau Password Admin salah (Gunakan: admin / admin123)');
      }
    } else {
      // Patient Login
      const patients = getPatients();
      const patient = patients.find(
        (p) => p.username === username || p.email === username
      );

      // Simple password simulation: for default user 'pasien' password is 'pasien123', for others we allow any password > 5 chars or same as username for ease of use
      if (patient) {
        if (username === 'pasien' && password !== 'pasien123') {
          setError('Password salah! (Gunakan: pasien123)');
          return;
        }
        if (password.length < 3) {
          setError('Password minimal 3 karakter');
          return;
        }

        onLoginSuccess({ role: 'patient', data: patient });
        addLog('info', `Pasien ${patient.name} login ke portal`);
        addNotification(
          'Selamat Datang Kembali!',
          `Halo ${patient.name}, portal rekam medis Anda berhasil diakses.`,
          'info'
        );
        onClose();
      } else {
        setError('Akun tidak ditemukan. Gunakan username "pasien" / "pasien123" atau klik Daftar jika belum punya akun.');
      }
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!regUsername || !regName || !regEmail || !regPassword || !regNik || !regPhone || !regDob || !regAddress) {
      setError('Semua bidang wajib diisi');
      return;
    }

    if (regNik.length !== 16) {
      setError('NIK harus berupa 16 digit angka');
      return;
    }

    const patients = getPatients();
    const exists = patients.some(
      (p) => p.username === regUsername || p.email === regEmail || p.nik === regNik
    );

    if (exists) {
      setError('Username, Email, atau NIK sudah terdaftar');
      return;
    }

    const newPatient: Patient = {
      id: `pat-${Date.now()}`,
      username: regUsername,
      name: regName,
      email: regEmail,
      nik: regNik,
      phone: regPhone,
      dob: regDob,
      gender: regGender,
      address: regAddress,
      balance: 1500000, // Give default balance for appointment demo
      image: regGender === 'Laki-laki' 
        ? 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=250'
        : 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=250'
    };

    patients.push(newPatient);
    savePatients(patients);

    setSuccess('Registrasi berhasil! Silakan masuk menggunakan akun baru Anda.');
    addLog('success', `Pasien baru terdaftar: ${regName}`);
    addNotification(
      'Registrasi Sukses 🎉',
      `Selamat datang di Medika Modern, ${regName}. Saldo digital perdana Rp 1.500.000 telah ditambahkan ke akun Anda untuk keperluan pendaftaran medis.`,
      'success'
    );
    
    // Auto-switch to login tab
    setTimeout(() => {
      setTab('login');
      setUsername(regUsername);
      setRegUsername('');
      setRegName('');
      setRegEmail('');
      setRegPassword('');
      setRegNik('');
      setRegPhone('');
      setRegDob('');
      setRegAddress('');
      setSuccess('');
    }, 2000);
  };

  return (
    <div id="auth-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-all duration-300">
      <div className="relative w-full max-w-lg overflow-hidden bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-100 dark:border-slate-800 transition-all duration-300">
        
        {/* Top Header Design Accent */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-blue-600 via-cyan-400 to-emerald-500"></div>

        {/* Close Button */}
        <button 
          onClick={onClose}
          id="btn-close-auth"
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-8">
          {/* Logo & Icon */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-blue-50 dark:bg-blue-900/30 rounded-2xl border border-blue-100 dark:border-blue-800/50">
              <HeartPulse className="w-6 h-6 text-blue-600 dark:text-cyan-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800 dark:text-white">Medika Modern</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Portal Sistem Informasi Kesehatan Digital</p>
            </div>
          </div>

          {/* Tab Selector */}
          <div className="flex bg-slate-100 dark:bg-slate-800/80 p-1 rounded-2xl mb-6">
            <button
              onClick={() => { setTab('login'); setError(''); }}
              id="tab-login"
              className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${
                tab === 'login'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-cyan-400 shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Masuk (Login)
            </button>
            <button
              onClick={() => { setTab('register'); setError(''); }}
              id="tab-register"
              className={`flex-1 py-2.5 text-sm font-semibold rounded-xl transition-all duration-300 ${
                tab === 'register'
                  ? 'bg-white dark:bg-slate-700 text-blue-600 dark:text-cyan-400 shadow-md'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              Daftar Pasien Baru
            </button>
          </div>

          {/* Role selector (only in login tab) */}
          {tab === 'login' && (
            <div className="grid grid-cols-2 gap-3 mb-6">
              <button
                type="button"
                onClick={() => setRole('patient')}
                id="role-patient"
                className={`flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-xl border transition-all ${
                  role === 'patient'
                    ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-950/20 text-blue-600 dark:text-cyan-400'
                    : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                }`}
              >
                <UserCheck className="w-4 h-4" /> Pasien
              </button>
              <button
                type="button"
                onClick={() => setRole('admin')}
                id="role-admin"
                className={`flex items-center justify-center gap-2 py-2 text-xs font-semibold rounded-xl border transition-all ${
                  role === 'admin'
                    ? 'border-emerald-500 bg-emerald-50/50 dark:bg-emerald-950/20 text-emerald-600 dark:text-emerald-400'
                    : 'border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400'
                }`}
              >
                <ShieldCheck className="w-4 h-4" /> Admin Rumah Sakit
              </button>
            </div>
          )}

          {error && (
            <div className="p-3 mb-4 text-xs font-medium text-red-600 bg-red-50 dark:bg-red-950/30 dark:text-red-400 rounded-xl border border-red-100 dark:border-red-900/50">
              {error}
            </div>
          )}

          {success && (
            <div className="p-3 mb-4 text-xs font-medium text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30 dark:text-emerald-400 rounded-xl border border-emerald-100 dark:border-emerald-900/50">
              {success}
            </div>
          )}

          {tab === 'login' ? (
            /* LOGIN FORM */
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block mb-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">Username atau Email</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <User className="w-4.5 h-4.5" />
                  </span>
                  <input
                    type="text"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    id="input-login-username"
                    placeholder={role === 'admin' ? 'Contoh: admin' : 'Contoh: pasien'}
                    className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">Kata Sandi (Password)</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <Lock className="w-4.5 h-4.5" />
                  </span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    id="input-login-password"
                    placeholder={role === 'admin' ? 'Contoh: admin123' : 'Contoh: pasien123'}
                    className="w-full pl-10 pr-10 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div className="text-right text-xs">
                <a href="#reset" className="font-semibold text-blue-600 dark:text-cyan-400 hover:underline">Lupa password?</a>
              </div>

              <button
                type="submit"
                id="btn-submit-login"
                className="w-full py-3 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 rounded-xl shadow-lg shadow-blue-500/25 dark:shadow-cyan-500/10 hover:shadow-xl transition-all duration-300"
              >
                Masuk Sekarang
              </button>

              <div className="text-center text-xs text-slate-400 mt-4">
                {role === 'patient' ? (
                  <p>
                    Demo Akun Pasien: Username <strong className="text-slate-600 dark:text-slate-200">pasien</strong> & Password <strong className="text-slate-600 dark:text-slate-200">pasien123</strong>
                  </p>
                ) : (
                  <p>
                    Demo Akun Admin: Username <strong className="text-slate-600 dark:text-slate-200">admin</strong> & Password <strong className="text-slate-600 dark:text-slate-200">admin123</strong>
                  </p>
                )}
              </div>
            </form>
          ) : (
            /* REGISTER FORM */
            <form onSubmit={handleRegister} className="space-y-3 max-h-[420px] overflow-y-auto pr-2 custom-scrollbar">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-xs font-semibold text-slate-600 dark:text-slate-400">Username</label>
                  <input
                    type="text"
                    value={regUsername}
                    onChange={(e) => setRegUsername(e.target.value)}
                    placeholder="Contoh: budis"
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-1 text-xs font-semibold text-slate-600 dark:text-slate-400">Nama Lengkap</label>
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block mb-1 text-xs font-semibold text-slate-600 dark:text-slate-400">Email Pasien</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <Mail className="w-3.5 h-3.5" />
                  </span>
                  <input
                    type="email"
                    value={regEmail}
                    onChange={(e) => setRegEmail(e.target.value)}
                    placeholder="budi.santoso@example.com"
                    className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-xs font-semibold text-slate-600 dark:text-slate-400">16 Digit NIK</label>
                  <input
                    type="text"
                    value={regNik}
                    onChange={(e) => setRegNik(e.target.value.replace(/\D/g, '').slice(0, 16))}
                    placeholder="317102030405..."
                    maxLength={16}
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-1 text-xs font-semibold text-slate-600 dark:text-slate-400">Nomor WhatsApp</label>
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                      <Phone className="w-3.5 h-3.5" />
                    </span>
                    <input
                      type="tel"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value.replace(/\D/g, ''))}
                      placeholder="08123456789"
                      className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block mb-1 text-xs font-semibold text-slate-600 dark:text-slate-400">Tanggal Lahir</label>
                  <input
                    type="date"
                    value={regDob}
                    onChange={(e) => setRegDob(e.target.value)}
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>
                <div>
                  <label className="block mb-1 text-xs font-semibold text-slate-600 dark:text-slate-400">Jenis Kelamin</label>
                  <select
                    value={regGender}
                    onChange={(e) => setRegGender(e.target.value as any)}
                    className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="Laki-laki">Laki-laki</option>
                    <option value="Perempuan">Perempuan</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block mb-1 text-xs font-semibold text-slate-600 dark:text-slate-400">Kata Sandi (Password)</label>
                <input
                  type="password"
                  value={regPassword}
                  onChange={(e) => setRegPassword(e.target.value)}
                  placeholder="Min. 6 Karakter"
                  className="w-full px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block mb-1 text-xs font-semibold text-slate-600 dark:text-slate-400">Alamat Lengkap</label>
                <div className="relative">
                  <span className="absolute top-2 left-3 text-slate-400">
                    <MapPin className="w-3.5 h-3.5" />
                  </span>
                  <textarea
                    value={regAddress}
                    onChange={(e) => setRegAddress(e.target.value)}
                    placeholder="Kecamatan, Kota, Provinsi..."
                    rows={2}
                    className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900 text-slate-800 dark:text-white focus:outline-none focus:border-blue-500 resize-none"
                    required
                  ></textarea>
                </div>
              </div>

              <div className="text-xs text-slate-400 flex items-start gap-2 pt-1">
                <input type="checkbox" id="terms" className="mt-0.5 rounded" required />
                <label htmlFor="terms">Saya menyetujui Kebijakan Kerahasiaan Rekam Medis & Keamanan Data Kesehatan Pasien (HIPAA Compliant).</label>
              </div>

              <button
                type="submit"
                id="btn-submit-register"
                className="w-full py-2.5 text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 rounded-xl shadow-lg transition-all"
              >
                Registrasi Akun Baru
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
