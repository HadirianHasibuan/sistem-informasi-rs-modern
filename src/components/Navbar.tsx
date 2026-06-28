import { useState, useEffect } from 'react';
import { HeartPulse, Sun, Moon, Bell, Menu, X, User, ShieldCheck, LogOut, Wallet } from 'lucide-react';
import { Notification } from '../types';
import { getNotifications, saveNotifications } from '../utils/storage';

interface NavbarProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  userSession: { role: 'patient' | 'admin'; data: any } | null;
  onLogout: () => void;
  onOpenAuth: (tab: 'login' | 'register') => void;
  onOpenDashboard: () => void;
}

export default function Navbar({
  currentTab,
  onTabChange,
  isDarkMode,
  onToggleDarkMode,
  userSession,
  onLogout,
  onOpenAuth,
  onOpenDashboard,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  // Monitor scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync notifications
  useEffect(() => {
    setNotifications(getNotifications());
    const interval = setInterval(() => {
      setNotifications(getNotifications());
    }, 5000); // Check notifications every 5 seconds
    return () => clearInterval(interval);
  }, [userSession]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllAsRead = () => {
    const updated = notifications.map((n) => ({ ...n, read: true }));
    setNotifications(updated);
    saveNotifications(updated);
  };

  const navItems = [
    { id: 'home', label: 'Beranda' },
    { id: 'layanan', label: 'Layanan' },
    { id: 'dokter', label: 'Cari Dokter' },
    { id: 'tentang-kami', label: 'Tentang Kami' },
    { id: 'blog', label: 'Artikel Sehat' },
    { id: 'kontak', label: 'Kontak' },
  ];

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-md shadow-lg border-b border-slate-100 dark:border-slate-900 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <div
            onClick={() => onTabChange('home')}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="p-2 bg-gradient-to-br from-blue-600 to-cyan-400 rounded-xl shadow-md group-hover:rotate-12 transition-transform duration-300">
              <HeartPulse className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 bg-clip-text text-transparent dark:from-cyan-400 dark:to-emerald-400">
              Medika<span className="font-light text-slate-600 dark:text-slate-300">Modern</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange(item.id);
                  setMobileMenuOpen(false);
                }}
                id={`nav-link-${item.id}`}
                className={`px-4 py-2 text-sm font-semibold rounded-xl transition-all duration-300 ${
                  currentTab === item.id
                    ? 'text-blue-600 dark:text-cyan-400 bg-blue-50/50 dark:bg-blue-950/20'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-3">
            
            {/* Dark Mode Toggle */}
            <button
              onClick={onToggleDarkMode}
              id="btn-toggle-dark"
              aria-label="Toggle Dark Mode"
              className="p-2.5 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Notifications Tray */}
            <div className="relative">
              <button
                onClick={() => {
                  setShowNotifications(!showNotifications);
                  if (!showNotifications && unreadCount > 0) {
                    markAllAsRead();
                  }
                }}
                id="btn-notifications"
                className="p-2.5 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors relative"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white ring-2 ring-white dark:ring-slate-950 animate-pulse">
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-3 w-80 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-2xl shadow-xl z-50 overflow-hidden py-2 animate-fade-in">
                  <div className="px-4 py-2 border-b border-slate-50 dark:border-slate-800 flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-800 dark:text-white">Notifikasi Medis</span>
                    <button 
                      onClick={() => {
                        saveNotifications([]);
                        setNotifications([]);
                      }}
                      className="text-[10px] text-slate-400 hover:text-blue-500"
                    >
                      Bersihkan
                    </button>
                  </div>
                  <div className="max-h-64 overflow-y-auto custom-scrollbar">
                    {notifications.length === 0 ? (
                      <div className="px-4 py-8 text-center text-xs text-slate-400">
                        Tidak ada notifikasi medis baru.
                      </div>
                    ) : (
                      notifications.map((notif) => (
                        <div key={notif.id} className={`px-4 py-3 border-b border-slate-50 last:border-0 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-900/50 transition-colors ${!notif.read ? 'bg-blue-50/10 dark:bg-blue-950/10' : ''}`}>
                          <div className="flex justify-between items-start mb-0.5">
                            <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-md ${
                              notif.type === 'success' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400' :
                              notif.type === 'warning' ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400' :
                              'bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-cyan-400'
                            }`}>
                              {notif.type.toUpperCase()}
                            </span>
                            <span className="text-[9px] text-slate-400">{notif.date}</span>
                          </div>
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{notif.title}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-relaxed">{notif.message}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Session Handler */}
            {userSession ? (
              <div className="flex items-center gap-2 border-l border-slate-100 dark:border-slate-800 pl-3">
                <button
                  onClick={onOpenDashboard}
                  id="btn-goto-dashboard"
                  className="flex items-center gap-2 px-3 py-1.5 bg-blue-50/80 dark:bg-slate-800 rounded-xl hover:bg-blue-100 dark:hover:bg-slate-700 transition-colors group"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white dark:bg-cyan-500 flex items-center justify-center font-bold text-sm">
                    {userSession.role === 'admin' ? <ShieldCheck className="w-4 h-4" /> : userSession.data.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider leading-none">
                      {userSession.role === 'admin' ? 'Admin Portal' : 'Pasien'}
                    </p>
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors truncate max-w-[100px]">
                      {userSession.data.name.split(' ')[0]}
                    </p>
                  </div>
                </button>
                <button
                  onClick={onLogout}
                  id="btn-logout"
                  title="Keluar"
                  className="p-2 text-slate-400 hover:text-red-500 dark:hover:text-red-400 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors"
                >
                  <LogOut className="w-4.5 h-4.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onOpenAuth('login')}
                  id="btn-nav-login"
                  className="px-4 py-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-cyan-400 transition-colors"
                >
                  Masuk
                </button>
                <button
                  onClick={() => onOpenAuth('register')}
                  id="btn-nav-register"
                  className="px-5 py-2 text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 dark:bg-cyan-500 dark:hover:bg-cyan-600 rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                >
                  Daftar
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Icon */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onToggleDarkMode}
              className="p-2 text-slate-500 dark:text-slate-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-950"
            >
              {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="btn-mobile-menu"
              className="p-2 text-slate-600 dark:text-slate-400 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-950"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-b border-slate-100 dark:border-slate-900 shadow-xl px-4 pt-2 pb-6 space-y-2 animate-slide-down">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                onTabChange(item.id);
                setMobileMenuOpen(false);
              }}
              className={`block w-full text-left px-4 py-3 text-sm font-semibold rounded-xl transition-colors ${
                currentTab === item.id
                  ? 'text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-950/20'
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
          
          <div className="border-t border-slate-100 dark:border-slate-900 pt-4 mt-2 space-y-2">
            {userSession ? (
              <div className="space-y-2">
                <button
                  onClick={() => {
                    onOpenDashboard();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-3 w-full px-4 py-3 bg-blue-50 dark:bg-slate-900 rounded-xl text-left"
                >
                  <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                    {userSession.data.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-white">{userSession.data.name}</p>
                    <p className="text-[10px] text-slate-400">{userSession.role === 'admin' ? 'Admin Portal' : 'Akun Pasien'}</p>
                  </div>
                </button>
                <button
                  onClick={() => {
                    onLogout();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 text-sm font-bold rounded-xl"
                >
                  <LogOut className="w-4.5 h-4.5" /> Keluar dari Sesi
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    onOpenAuth('login');
                    setMobileMenuOpen(false);
                  }}
                  className="py-2.5 text-center text-sm font-semibold text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 rounded-xl"
                >
                  Masuk
                </button>
                <button
                  onClick={() => {
                    onOpenAuth('register');
                    setMobileMenuOpen(false);
                  }}
                  className="py-2.5 text-center text-sm font-bold text-white bg-blue-600 dark:bg-cyan-500 rounded-xl"
                >
                  Daftar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
