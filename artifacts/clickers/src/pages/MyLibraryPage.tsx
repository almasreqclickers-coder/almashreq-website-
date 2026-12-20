import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { BookOpen, Search, Clock, Calendar, ArrowLeft, ArrowRight, Library, Sparkles } from 'lucide-react';
import { format } from 'date-fns';
import { useAuth } from '@/contexts/useAuth';
import { useMyEbookLibrary } from '@/services/supabase.hooks';
import { useLanguage } from '@/i18n/LanguageContext';

type LibraryFilter = 'all' | 'in_progress' | 'completed' | 'unread';
type LibrarySort = 'recent_read' | 'recent_purchased' | 'title';

export function MyLibraryPage() {
  const { user, isLoading: authLoading } = useAuth();
  const { isRTL, language } = useLanguage();
  const { data, isLoading, error } = useMyEbookLibrary(user?.id);

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<LibraryFilter>('all');
  const [sortBy, setSortBy] = useState<LibrarySort>('recent_read');

  const items = data?.items || [];

  const filteredItems = useMemo(() => {
    let list = [...items];

    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((it) => {
        const title = `${it.book.title_ar || ''} ${it.book.title_en || ''}`.toLowerCase();
        const author = `${it.book.authors?.name_ar || ''} ${it.book.authors?.name_en || ''}`.toLowerCase();
        return title.includes(q) || author.includes(q);
      });
    }

    if (filter !== 'all') {
      list = list.filter((it) => {
        const pct = Number(it.progress?.progress_percent || 0);
        if (filter === 'completed') return pct >= 98 || Boolean(it.progress?.completed_at);
        if (filter === 'in_progress') return pct > 0 && pct < 98;
        if (filter === 'unread') return pct === 0;
        return true;
      });
    }

    list.sort((a, b) => {
      if (sortBy === 'recent_read') {
        const dateA = a.progress?.last_read_at ? new Date(a.progress.last_read_at).getTime() : 0;
        const dateB = b.progress?.last_read_at ? new Date(b.progress.last_read_at).getTime() : 0;
        if (dateB !== dateA) return dateB - dateA;
        return new Date(b.purchasedAt).getTime() - new Date(a.purchasedAt).getTime();
      }
      if (sortBy === 'recent_purchased') {
        return new Date(b.purchasedAt).getTime() - new Date(a.purchasedAt).getTime();
      }
      const titleA = language === 'ar'
        ? (a.book.title_ar || a.book.title_en || '')
        : (a.book.title_en || a.book.title_ar || '');
      const titleB = language === 'ar'
        ? (b.book.title_ar || b.book.title_en || '')
        : (b.book.title_en || b.book.title_ar || '');
      return titleA.localeCompare(titleB);
    });

    return list;
  }, [items, search, filter, sortBy, language]);

  if (!authLoading && !user) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-32 pb-32 bg-transparent font-arabic">
        <div className="text-center p-10 rounded-3xl max-w-md mx-4 bg-white/95 backdrop-blur-xl border border-[#DCE6F7] shadow-2xl">
          <Library size={56} className="mx-auto mb-4 text-[#F5B841]" />
          <h1 className="font-black text-2xl text-[#0F2B6B] mb-2">
            {isRTL ? 'مكتبتي الرقمية' : 'My Ebooks Library'}
          </h1>
          <p className="text-sm text-[#526582] mb-6">
            {isRTL ? 'يُرجى تسجيل الدخول للوصول إلى كتبك الإلكترونية ومتابعة القراءة.' : 'Please sign in to access your purchased ebooks.'}
          </p>
          <Link href="/auth">
            <button className="px-8 py-3.5 rounded-full font-bold bg-[#0F2B6B] text-white hover:bg-[#173D8C] transition-all shadow-md">
              {isRTL ? 'تسجيل الدخول' : 'Sign In'}
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-32 pb-32 bg-transparent font-arabic text-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className={`mb-10 ${isRTL ? 'text-right' : 'text-left'}`}>
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#F5B841] block mb-2">
            {isRTL ? 'خزانتك الرقمية المحمية' : 'Protected Digital Collection'}
          </span>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl sm:text-5xl font-black text-[#0F2B6B]">
                {isRTL ? 'مكتبتي الرقمية' : 'My Ebooks'}
              </h1>
              <p className="text-sm text-[#526582] mt-2">
                {isRTL
                  ? `${items.length} كتاب إلكتروني متاح للقراءة الفورية عبر قارئ دار المشرق العربي`
                  : `${items.length} digital edition(s) ready to read in Dar Al-Mashreq Al-Arabi Reader`}
              </p>
            </div>
            <Link href="/store">
              <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/95 backdrop-blur-xl border border-[#DCE6F7] text-xs font-bold text-[#0F2B6B] hover:border-[#D49B1A] cursor-pointer transition-all shadow-sm">
                <Sparkles size={14} className="text-[#F5B841]" />
                <span>{isRTL ? 'استكشف كتباً جديدة' : 'Browse More Ebooks'}</span>
              </span>
            </Link>
          </div>
        </motion.div>

        {/* Search, Filter & Sort Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 mb-8 items-center">
          <div className="relative flex-1 w-full">
            <Search size={17} className={`absolute top-1/2 -translate-y-1/2 text-[#526582] ${isRTL ? 'right-4' : 'left-4'}`} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isRTL ? 'ابحث في مكتبتك بالعنوان أو اسم المؤلف...' : 'Search your ebooks by title or author...'}
              className={`w-full py-3.5 ${isRTL ? 'pr-11 pl-4 text-right' : 'pl-11 pr-4 text-left'} bg-white/95 backdrop-blur-xl border border-[#DCE6F7] rounded-full text-sm font-semibold text-[#0F2B6B] placeholder-[#526582]/60 focus:outline-none focus:border-[#D49B1A] shadow-sm`}
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {(
              [
                { key: 'all', label: isRTL ? 'الكل' : 'All' },
                { key: 'in_progress', label: isRTL ? 'قيد القراءة' : 'Reading' },
                { key: 'completed', label: isRTL ? 'مكتمل' : 'Completed' },
                { key: 'unread', label: isRTL ? 'جديد' : 'Unread' },
              ] as { key: LibraryFilter; label: string }[]
            ).map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-4 py-2.5 rounded-full text-xs font-bold transition-all backdrop-blur-xl ${
                  filter === f.key
                    ? 'bg-[#0F2B6B] text-white'
                    : 'bg-white/95 border border-[#DCE6F7] text-[#0F2B6B] hover:border-[#D49B1A]'
                }`}
              >
                {f.label}
              </button>
            ))}

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as LibrarySort)}
              className="px-4 py-2.5 rounded-full bg-white/95 backdrop-blur-xl border border-[#DCE6F7] text-xs font-bold text-[#0F2B6B] focus:outline-none shadow-sm"
            >
              <option value="recent_read" className="bg-white text-[#0F2B6B]">{isRTL ? 'الأحدث قراءة' : 'Recently Read'}</option>
              <option value="recent_purchased" className="bg-white text-[#0F2B6B]">{isRTL ? 'الأحدث شراءً' : 'Recently Purchased'}</option>
              <option value="title" className="bg-white text-[#0F2B6B]">{isRTL ? 'حسب العنوان' : 'Title (A–Z)'}</option>
            </select>
          </div>
        </div>

        {/* Library Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-64 rounded-3xl bg-white/80 border border-[#DCE6F7] animate-pulse" />
            ))}
          </div>
        ) : error ? (
          <div className="p-10 text-center rounded-3xl bg-white/95 border border-[#DCE6F7] shadow-xl">
            <p className="text-sm font-bold text-red-300">{(error as Error).message}</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="py-24 text-center rounded-3xl bg-white/95 backdrop-blur-xl border border-[#DCE6F7] px-6 max-w-xl mx-auto shadow-xl">
            <BookOpen size={44} className="mx-auto mb-4 text-[#F5B841]" />
            <h2 className="text-xl font-black text-[#0F2B6B] mb-2">
              {items.length === 0
                ? (isRTL ? 'مكتبتك الرقمية فارغة حالياً' : 'Your digital library is empty')
                : (isRTL ? 'لا توجد كتب مطابقة للبحث' : 'No matching ebooks found')}
            </h2>
            <p className="text-sm text-[#526582] mb-6">
              {items.length === 0
                ? (isRTL ? 'عند شرائك لأي كتاب إلكتروني وتأكيد الدفع سيظهر هنا مباشرة للقراءة.' : 'Purchased ebooks appear here immediately once payment is confirmed.')
                : (isRTL ? 'جرّب تغيير كلمات البحث أو الفلتر.' : 'Try adjusting your search or filter.')}
            </p>
            <Link href="/store">
              <button className="px-7 py-3 rounded-full bg-[#0F2B6B] text-white font-bold text-xs hover:bg-[#173D8C] transition-all">
                {isRTL ? 'تصفح الكتب الإلكترونية' : 'Explore Ebooks'}
              </button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item, idx) => {
              const title = language === 'ar'
                ? (item.book.title_ar || item.book.title_en || '')
                : (item.book.title_en || item.book.title_ar || '');
              const authorName = item.book.authors
                ? (language === 'ar' ? item.book.authors.name_ar : item.book.authors.name_en)
                : (isRTL ? 'دار المشرق العربي' : 'Dar Al-Mashreq Al-Arabi');
              const pct = Math.round(Number(item.progress?.progress_percent || 0));
              const hasStarted = pct > 0 || Number(item.progress?.char_offset || 0) > 0;

              return (
                <motion.div
                  key={item.ownershipId}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white/95 backdrop-blur-xl border border-[#DCE6F7] rounded-3xl p-5 shadow-lg hover:shadow-[0_14px_34px_rgba(212,155,26,0.18)] hover:border-[#D49B1A] transition-all flex flex-col justify-between gap-4"
                >
                  <div className="flex gap-4">
                    <div className="w-24 h-36 rounded-2xl overflow-hidden bg-[#EFF4FF] border border-[#DCE6F7] flex-shrink-0">
                      {item.book.cover_url ? (
                        <img src={item.book.cover_url} alt={title} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#F5B841]">
                          <BookOpen size={28} />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <p className="text-xs font-bold text-[#526582] truncate mb-1">{authorName}</p>
                        <h3 className="font-black text-base text-[#0F2B6B] line-clamp-2 leading-snug mb-2">{title}</h3>
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-[#526582]">
                          <span className="inline-flex items-center gap-1">
                            <Calendar size={11} className="text-[#F5B841]" />
                            <span>{format(new Date(item.purchasedAt), 'dd/MM/yyyy')}</span>
                          </span>
                          {item.edition?.estimated_read_minutes ? (
                            <span className="inline-flex items-center gap-1">
                              <Clock size={11} className="text-[#F5B841]" />
                              <span>{item.edition.estimated_read_minutes} {isRTL ? 'د' : 'm'}</span>
                            </span>
                          ) : null}
                        </div>
                      </div>

                      {/* Progress Bar */}
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-[11px] font-bold mb-1">
                          <span className="text-[#526582]">
                            {pct >= 98
                              ? (isRTL ? 'مكتمل' : 'Completed')
                              : hasStarted
                                ? (isRTL ? 'قيد القراءة' : 'In Progress')
                                : (isRTL ? 'لم يبدأ بعد' : 'Not started')}
                          </span>
                          <span className="text-[#C68E17]">{pct}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-[#EFF4FF] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-gradient-to-l from-[#F5B841] to-[#E09422] transition-all"
                            style={{ width: `${Math.max(pct, hasStarted ? 4 : 0)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <Link href={`/reader/${item.bookId}`}>
                    <motion.span
                      className="w-full py-3 rounded-full bg-gradient-to-r from-[#0F2B6B] to-[#173D8C] hover:from-[#173D8C] hover:to-[#0F2B6B] border border-[#D49B1A]/45 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-sm transition-all"
                      whileTap={{ scale: 0.98 }}
                    >
                      <BookOpen size={15} className="text-[#F5B841]" />
                      <span>
                        {hasStarted
                          ? (isRTL ? 'متابعة القراءة' : 'Continue Reading')
                          : (isRTL ? 'ابدأ القراءة الآن' : 'Start Reading')}
                      </span>
                      {isRTL ? <ArrowLeft size={14} /> : <ArrowRight size={14} />}
                    </motion.span>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
