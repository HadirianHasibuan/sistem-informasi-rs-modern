import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';
import LiveChat from './components/LiveChat';
import HomeView from './components/HomeView';
import ServicesView from './components/ServicesView';
import DoctorsView from './components/DoctorsView';
import DoctorDetailView from './components/DoctorDetailView';
import PatientDashboard from './components/PatientDashboard';
import AdminDashboard from './components/AdminDashboard';
import AboutView from './components/AboutView';
import BlogView from './components/BlogView';
import ContactView from './components/ContactView';

import { initializeDB, addLog } from './utils/storage';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [userSession, setUserSession] = useState<{ role: 'patient' | 'admin'; data: any } | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [authInitialTab, setAuthInitialTab] = useState<'login' | 'register'>('login');

  // Simulated initial application loading screen!
  const [appLoading, setAppLoading] = useState<boolean>(true);

  // Initialize LocalStorage Database on Mount
  useEffect(() => {
    initializeDB();
    addLog('info', 'Sistem Informasi Rumah Sakit Modern Medika Digital Berhasil Dimuat');

    // Simulate loading for 1.2 seconds for extra polish!
    const timer = setTimeout(() => {
      setAppLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // Monitor Dark Mode state changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleToggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleLoginSuccess = (session: { role: 'patient' | 'admin'; data: any }) => {
    setUserSession(session);
    // Auto-navigate to respective dashboard for premium user flow
    if (session.role === 'admin') {
      setCurrentTab('dashboard-admin');
    } else {
      setCurrentTab('dashboard-patient');
    }
  };

  const handleLogout = () => {
    if (userSession) {
      addLog('info', `${userSession.role === 'admin' ? 'Admin' : 'Pasien ' + userSession.data.name} keluar dari portal`);
    }
    setUserSession(null);
    setCurrentTab('home');
  };

  const handleOpenAuth = (tab: 'login' | 'register') => {
    setAuthInitialTab(tab);
    setIsAuthOpen(true);
  };

  const handleSelectDoctor = (doctorId: string) => {
    setSelectedDoctorId(doctorId);
    setCurrentTab('doctor-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDashboard = () => {
    if (!userSession) {
      handleOpenAuth('login');
    } else if (userSession.role === 'admin') {
      setCurrentTab('dashboard-admin');
    } else {
      setCurrentTab('dashboard-patient');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Safe navigation wrapper to reset Doctor detail selection when navigating to other tabs
  const handleTabChange = (tabId: string) => {
    setSelectedDoctorId(null);
    setCurrentTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-white text-slate-800'
      }`}>

      {appLoading ? (
        /* PREMIUM LOADING SCREEN */
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900 text-white space-y-6">
          <div className="relative flex items-center justify-center">
            {/* Pulsing ring */}
            <span className="absolute inline-flex h-20 w-20 rounded-full bg-blue-500/20 animate-ping"></span>

            <div className="relative p-5 bg-gradient-to-br from-blue-600 to-cyan-400 rounded-3xl shadow-xl">
              <svg className="w-10 h-10 text-white animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
              </svg>
            </div>
          </div>

          <div className="text-center space-y-1.5">
            <h2 className="text-lg font-black tracking-tight bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              MEDIKA DIGITAL PORTAL
            </h2>
            <p className="text-xs text-slate-400 animate-pulse">Menghubungkan rekam medis terenkripsi...</p>
          </div>
        </div>
      ) : (
        /* CORE APPLICATION RENDER */
        <div className="flex flex-col min-h-screen">

          {/* Header Navbar */}
          <Navbar
            currentTab={currentTab}
            onTabChange={handleTabChange}
            isDarkMode={isDarkMode}
            onToggleDarkMode={handleToggleDarkMode}
            userSession={userSession}
            onLogout={handleLogout}
            onOpenAuth={handleOpenAuth}
            onOpenDashboard={handleOpenDashboard}
          />

          {/* Main Body view route router */}
          <main className="flex-grow">

            {currentTab === 'home' && (
              <HomeView
                onTabChange={handleTabChange}
                onOpenAuth={handleOpenAuth}
                onSelectDoctor={handleSelectDoctor}
              />
            )}

            {currentTab === 'layanan' && (
              <ServicesView
                onTabChange={handleTabChange}
                onOpenAuth={handleOpenAuth}
                userSession={userSession}
              />
            )}

            {currentTab === 'dokter' && (
              <DoctorsView
                onSelectDoctor={handleSelectDoctor}
              />
            )}

            {currentTab === 'doctor-detail' && selectedDoctorId && (
              <DoctorDetailView
                doctorId={selectedDoctorId}
                onBack={() => handleTabChange('dokter')}
                userSession={userSession}
                onOpenAuth={handleOpenAuth}
                onBookingSuccess={() => setCurrentTab('dashboard-patient')}
              />
            )}

            {currentTab === 'dashboard-patient' && userSession && userSession.role === 'patient' && (
              <PatientDashboard
                patient={userSession.data}
                onLogout={handleLogout}
              />
            )}

            {currentTab === 'dashboard-admin' && userSession && userSession.role === 'admin' && (
              <AdminDashboard />
            )}

            {currentTab === 'tentang-kami' && (
              <AboutView />
            )}

            {currentTab === 'blog' && (
              <BlogView />
            )}

            {currentTab === 'kontak' && (
              <ContactView />
            )}

          </main>

          {/* Persistent support widget */}
          <LiveChat />

          {/* Portal Footer */}
          <Footer onTabChange={handleTabChange} />

          {/* Floating Register & Sign In Form Modal */}
          <AuthModal
            isOpen={isAuthOpen}
            onClose={() => setIsAuthOpen(false)}
            onLoginSuccess={handleLoginSuccess}
            initialTab={authInitialTab}
          />

        </div>
      )}

    </div>
  );
}
