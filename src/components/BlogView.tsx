import { useState } from 'react';
import { HEALTH_ARTICLES } from '../data/mockData';
import { Search, Calendar, User, Clock, ChevronRight, BookOpen, ArrowLeft } from 'lucide-react';
import { HealthArticle } from '../types';

export default function BlogView() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [readingArticle, setReadingArticle] = useState<HealthArticle | null>(null);

  const categories = ['Semua', 'Jantung', 'Anak', 'Teknologi', 'Nutrisi'];

  // Filter logic
  const filteredArticles = HEALTH_ARTICLES.filter((art) => {
    const matchesSearch = art.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          art.excerpt.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          art.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'Semua' || art.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 space-y-12">
      
      {readingArticle ? (
        /* SINGLE DETAILED ARTICLE VIEW */
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
          <button
            onClick={() => setReadingArticle(null)}
            className="inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-cyan-400 group transition-colors"
          >
            <ArrowLeft className="w-5 h-5 group-hover:translate-x-[-2px] transition-transform" /> Kembali ke Indeks Artikel
          </button>

          <div className="aspect-[21/9] w-full rounded-[32px] overflow-hidden bg-slate-100 border border-slate-100 dark:border-slate-850 shadow-md">
            <img
              src={readingArticle.image}
              alt={readingArticle.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 font-semibold">
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-600 dark:bg-blue-950/30 dark:text-cyan-400 uppercase tracking-wider font-extrabold text-[10px]">
                Kategori {readingArticle.category}
              </span>
              <span className="flex items-center gap-1"><User className="w-3.5 h-3.5 text-slate-400" /> {readingArticle.author}</span>
              <span>&bull;</span>
              <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-slate-400" /> {readingArticle.date}</span>
              <span>&bull;</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-slate-400" /> Est. {readingArticle.readTime} Baca</span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 dark:text-white leading-snug">
              {readingArticle.title}
            </h1>
            
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400 leading-relaxed italic border-l-4 border-blue-500 pl-4 py-1 bg-blue-50/20 rounded-r-xl">
              &ldquo;{readingArticle.excerpt}&rdquo;
            </p>

            {/* Main content body with Markdown simulation */}
            <div className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal whitespace-pre-line space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
              {readingArticle.content}
            </div>

            {/* Back bottom CTA */}
            <div className="pt-8 border-t border-slate-50 dark:border-slate-800 flex justify-end">
              <button
                onClick={() => setReadingArticle(null)}
                className="px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-bold rounded-2xl text-xs hover:bg-blue-600 hover:text-white transition-all duration-300"
              >
                Selesai Membaca & Kembali
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* BLOG INDEX LIST VIEW */
        <div className="space-y-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="px-3 py-1 text-xs font-bold text-blue-600 dark:text-cyan-400 bg-blue-50 dark:bg-blue-950/40 rounded-full uppercase tracking-wider">Edukasi & Tips</span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white">
              Blog Kesehatan & Berita Medika
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Temukan tulisan informatif, kiat hidup bugar, serta pembaruan teknologi kesehatan langsung dari pakar klinis kami.
            </p>
          </div>

          {/* Search & Category Filter */}
          <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 p-6 rounded-[24px] shadow-sm space-y-5">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                <Search className="w-5 h-5" />
              </span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                id="blog-search-input"
                placeholder="Cari kata kunci artikel atau topik edukasi..."
                className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950 text-slate-800 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                    selectedCategory === cat
                      ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                      : 'bg-white dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Articles listing */}
          {filteredArticles.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-[32px]">
              <p className="text-base font-bold text-slate-700 dark:text-slate-300">Artikel tidak ditemukan</p>
              <p className="text-xs text-slate-400 mt-1">Gunakan kata kunci pencarian lain atau ganti kategori penyaringan.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredArticles.map((art) => (
                <article
                  key={art.id}
                  className="group bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full cursor-pointer"
                  onClick={() => setReadingArticle(art)}
                >
                  <div className="relative h-52 overflow-hidden bg-slate-100 shrink-0">
                    <img
                      src={art.image}
                      alt={art.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 text-[10px] font-bold text-white bg-blue-600 dark:bg-cyan-500 px-3 py-1 rounded-full uppercase shadow-md">
                      {art.category}
                    </span>
                  </div>

                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-slate-400 text-[10px] font-bold">
                        <span>{art.author}</span>
                        <span>&bull;</span>
                        <span>{art.date}</span>
                      </div>
                      <h3 className="font-extrabold text-base text-slate-800 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition-colors line-clamp-2">
                        {art.title}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-3 leading-relaxed">
                        {art.excerpt}
                      </p>
                    </div>

                    <button
                      type="button"
                      className="mt-6 font-bold text-xs text-blue-600 dark:text-cyan-400 flex items-center gap-1 group-hover:underline"
                    >
                      Mulai Membaca <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
}
