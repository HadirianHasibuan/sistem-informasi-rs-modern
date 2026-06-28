import { useState } from 'react';
import { MessageSquare, X, Send, HeartPulse, Sparkles } from 'lucide-react';

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ sender: 'ai' | 'user'; text: string; time: string }[]>([
    {
      sender: 'ai',
      text: 'Halo! Saya Siska, asisten pintar RS Medika Modern. Ada yang bisa saya bantu hari ini? Anda dapat menanyakan tentang pendaftaran, ketersediaan kamar, atau jadwal dokter spesialis.',
      time: 'Baru saja'
    }
  ]);
  const [input, setInput] = useState('');

  const handleSendMessage = (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const now = new Date();
    const timeStr = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;

    // Add user message
    const updated = [...messages, { sender: 'user' as const, text, time: timeStr }];
    setMessages(updated);
    setInput('');

    // Simulate supportive automated reply
    setTimeout(() => {
      let aiReply = 'Terima kasih atas pesan Anda. Mohon maaf, saya sedang mengalami kepadatan antrean percakapan. Hubungi tim kami di WhatsApp (0812-3456-7890) untuk konsultasi instan!';
      
      const query = text.toLowerCase();
      if (query.includes('kamar') || query.includes('bed') || query.includes('icu')) {
        aiReply = 'Untuk ketersediaan Kamar Rawat Inap, Anda dapat langsung memeriksa "Informasi Ketersediaan Kamar" secara real-time pada tab "Layanan" di menu navigasi utama.';
      } else if (query.includes('daftar') || query.includes('pendaftaran') || query.includes('janji')) {
        aiReply = 'Pendaftaran pasien rawat jalan dapat dilakukan dengan mudah lewat menu "Cari Dokter" pada navigasi utama, lalu klik "Buat Janji" pada dokter spesialis yang dituju.';
      } else if (query.includes('darurat') || query.includes('ugd') || query.includes('ambulans')) {
        aiReply = '⚠️ PENTING: Untuk situasi gawat darurat klinis, mohon segera menghubungi UGD RS Medika Modern di nomor 119 atau hotline darurat (021) 500-911.';
      } else if (query.includes('rekam') || query.includes('medis') || query.includes('hasil')) {
        aiReply = 'Hasil rekam medis digital dan hasil tes laboratorium terenkripsi dapat Anda akses secara rahasia dengan melakukan login ke Portal Pasien pada tombol "Masuk" di navigasi utama.';
      }

      setMessages((prev) => [...prev, { sender: 'ai', text: aiReply, time: timeStr }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {/* Floating Pill Icon */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          id="btn-open-chat"
          className="p-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-700 hover:to-cyan-600 text-white rounded-full shadow-2xl hover:scale-105 transition-all flex items-center justify-center relative group"
          aria-label="Open support chat"
        >
          <MessageSquare className="w-6 h-6" />
          <span className="absolute top-[-4px] right-[-4px] flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
          </span>
          <span className="absolute right-14 bg-slate-900 text-white text-[10px] font-bold px-2.5 py-1 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            Butuh Bantuan? Tanya Siska 💬
          </span>
        </button>
      )}

      {/* Chat window */}
      {isOpen && (
        <div className="w-80 sm:w-85 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col z-50 animate-slide-up">
          
          {/* Header */}
          <div className="p-4 bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500 text-white flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-white/20 rounded-xl">
                <HeartPulse className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-xs">Siska - AI Triage Care</h4>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-[9px] text-emerald-100 font-semibold">Aktif 24 Jam</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              id="btn-close-chat"
              className="p-1 hover:bg-white/10 rounded-lg text-white"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Messages Body */}
          <div className="p-4 flex-grow h-64 overflow-y-auto space-y-3 bg-slate-50/50 dark:bg-slate-950/30 custom-scrollbar text-[11px] leading-relaxed">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`px-3 py-2.5 rounded-2xl max-w-[85%] ${
                    m.sender === 'user'
                      ? 'bg-blue-600 text-white rounded-br-none'
                      : 'bg-white dark:bg-slate-800 text-slate-850 dark:text-slate-100 border border-slate-100 dark:border-slate-750/50 rounded-bl-none'
                  }`}
                >
                  <p>{m.text}</p>
                </div>
                <span className="text-[9px] text-slate-400 mt-0.5 px-1">{m.time}</span>
              </div>
            ))}
          </div>

          {/* Preset Helper Fast Options */}
          <div className="px-4 py-2 border-t border-slate-50 dark:border-slate-800/50 flex flex-wrap gap-1.5 bg-white dark:bg-slate-900">
            {[
              { label: 'Cek Kamar Rawat 🛏️', query: 'Bagaimana ketersediaan kamar rawat inap saat ini?' },
              { label: 'Cara Pendaftaran 🏥', query: 'Bagaimana cara melakukan pendaftaran dokter online?' },
              { label: 'Darurat UGD 🚨', query: 'Saya mengalami situasi darurat medis, apa nomor UGD?' }
            ].map((option) => (
              <button
                key={option.label}
                onClick={() => handleSendMessage(option.query)}
                className="px-2.5 py-1 bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-750 rounded-lg text-[9px] font-bold text-slate-600 dark:text-slate-300 border border-slate-200/50 dark:border-slate-700 transition-colors"
              >
                {option.label}
              </button>
            ))}
          </div>

          {/* Message Input bar */}
          <div className="p-3 border-t border-slate-50 dark:border-slate-800 bg-white dark:bg-slate-900 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Tulis pertanyaan medis Anda..."
              className="flex-1 px-3 py-2 text-[11px] rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-white focus:outline-none"
            />
            <button
              onClick={() => handleSendMessage()}
              className="p-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

        </div>
      )}
    </div>
  );
}
