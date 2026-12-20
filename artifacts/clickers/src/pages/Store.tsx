import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearch } from 'wouter';
import { SlidersHorizontal, Search, BookOpen, RotateCcw } from 'lucide-react';
import { BookCard } from '@/components/BookCard';
import { SectionHeader } from '@/components/SectionHeader';
import { useLanguage } from '@/i18n/LanguageContext';
import { useBooks } from '@/services/supabase.hooks';
import { useSmartSearch } from '@/hooks/useSmartSearch';
import { useDiscovery } from '@/hooks/useDiscovery';
import { BOOK_CATEGORIES, findCategory, getCategoryLabel, matchesCategory, type GenreFilter } from '@/lib/categories';

type SortOption = 'newest' | 'popular' | 'priceAsc' | 'priceDesc';
type FormatFilter = 'all' | 'digital' | 'physical';

export function Store() {
  const { t, isRTL, language } = useLanguage();
  const searchString = useSearch();
  const { data: books, isLoading } = useBooks({ status: undefined });
  const [search, setSearch] = useState('');
  const [selectedGenre, setSelectedGenre] = useState<GenreFilter>(() => {
    const param = new URLSearchParams(searchString).get('genre');
    return param ? (findCategory(param)?.key || param) : 'all';
  });
  const [selectedFormat, setSelectedFormat] = useState<FormatFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [showFilters, setShowFilters] = useState(false);

  const { results: searchResults } = useSmartSearch(search);
  const { trackSearch } = useDiscovery();

  useEffect(() => {
    const param = new URLSearchParams(searchString).get('genre');
    if (param) {
      setSelectedGenre(findCategory(param)?.key || param);
    }
  }, [searchString]);

  // Combine canonical categories with any extra dynamic categories from DB books without duplicates
  const categoryOptions = useMemo(() => {
    const list: { key: string; label: string }[] = BOOK_CATEGORIES.map((cat) => ({
      key: cat.key,
      label: language === 'ar' ? cat.labelAr : cat.labelEn,
    }));

    for (const b of books || []) {
      const raw = (b.genre || b.genre_ar || '').trim();
      if (!raw) continue;
      if (!findCategory(raw) && !list.some((item) => item.key.toLowerCase() === raw.toLowerCase())) {
        list.push({
          key: raw,
          label: getCategoryLabel(b.genre, b.genre_ar, language),
        });
      }
    }

    return [
      { key: 'all', label: language === 'ar' ? 'جميع الإصدارات' : 'All Titles' },
      ...list,
    ];
  }, [books, language]);

  useEffect(() => {
    if (search.trim().length >= 3) {
      trackSearch(search);
    }
  }, [search, trackSearch]);

  const filteredBooks = useMemo(() => {
    let result = [...(books || [])];

    if (search.trim()) {
      result = searchResults;
    }

    if (selectedGenre !== 'all') {
      result = result.filter((b) => matchesCategory(b, selectedGenre));
    }

    if (selectedFormat !== 'all') {
      if (selectedFormat === 'digital') {
        result = result.filter(
          (b: any) => (b.ebook_available && b.ebook_status === 'published') || b.format === 'digital' || b.format === 'both'
        );
      } else {
        result = result.filter(
          (b: any) => (b.physical_available ?? (b.format === 'physical' || b.format === 'both'))
        );
      }
    }

    switch (sortBy) {
      case 'newest':
        result.sort((a, b) => new Date(b.published_date || 0).getTime() - new Date(a.published_date || 0).getTime());
        break;
      case 'priceAsc':
        result.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case 'priceDesc':
        result.sort((a, b) => Number(b.price) - Number(a.price));
        break;
      case 'popular':
      default:
        result.sort((a, b) => (b.review_count || 0) - (a.review_count || 0));
        break;
    }

    return result;
  }, [books, search, searchResults, selectedGenre, selectedFormat, sortBy]);

  return (
    <div className="min-h-screen pt-28 pb-32 bg-transparent font-arabic">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold text-[#F5B841] tracking-widest uppercase block mb-2">
            {isRTL ? 'مكتبة دار المشرق العربي' : 'The Library of Dar Al-Mashreq Al-Arabi'}
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0F2B6B] tracking-tight mb-4">
            {isRTL ? 'إصدارات دار المشرق العربي' : 'Publications & Titles'}
          </h1>
          <p className="text-base text-[#526582] leading-relaxed">
            {isRTL
              ? 'تصفح باقة مختارة من أمهات الكتب والروايات والدراسات الفكرية المطبوعة بعناية استثنائية.'
              : 'Browse our curated collection of literature, history, and thought, bound with exquisite craftsmanship.'}
          </p>
        </div>

        {/* Search and Action Bar */}
        <div className={`flex flex-col lg:flex-row gap-4 mb-10 items-center ${isRTL ? 'lg:flex-row' : ''}`}>
          
          {/* Search Input */}
          <div className="relative flex-1 w-full group">
            <div className={`absolute inset-y-0 ${isRTL ? 'right-4' : 'left-4'} flex items-center pointer-events-none text-[#526582] group-focus-within:text-[#0F2B6B] transition-colors`}>
              <Search size={18} />
            </div>
            <input 
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isRTL ? 'ابحث عن عنوان كتاب أو مؤلف...' : 'Search titles or authors...'}
              className={`w-full py-3.5 sm:py-4 ${isRTL ? 'pr-12 pl-4 text-right' : 'pl-12 pr-4 text-left'} bg-white/95 backdrop-blur-xl border border-[#DCE6F7] rounded-full text-sm sm:text-base text-[#0F2B6B] font-semibold placeholder-[#526582]/60 focus:outline-none focus:border-[#D49B1A] focus:ring-2 focus:ring-[#D49B1A]/20 shadow-lg transition-all`}
            />
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 w-full lg:w-auto">
            {/* Filter Toggle Button */}
            <motion.button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 sm:px-6 py-3.5 sm:py-4 rounded-full border transition-all font-bold text-xs shadow-lg backdrop-blur-xl ${
                showFilters 
                  ? 'bg-[#0F2B6B] text-white border-[#0F2B6B]' 
                  : 'bg-white/95 border-[#DCE6F7] text-[#0F2B6B] hover:border-[#D49B1A]'
              }`}
              whileTap={{ scale: 0.96 }}
            >
              <SlidersHorizontal size={16} className={showFilters ? 'text-[#F5B841]' : 'text-[#0F2B6B]'} />
              <span>{isRTL ? 'تصفية النتائج' : 'Filters'}</span>
            </motion.button>

            {/* Sort Select */}
            <div className="relative flex-1 lg:flex-none min-w-0 sm:min-w-[170px]">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full appearance-none bg-white/95 backdrop-blur-xl border border-[#DCE6F7] rounded-full px-4 sm:px-5 py-3.5 sm:py-4 font-bold text-xs text-[#0F2B6B] focus:outline-none focus:border-[#D49B1A] cursor-pointer shadow-lg hover:border-[#D49B1A] transition-colors"
              >
                <option value="popular" className="bg-white text-[#0F2B6B]">{isRTL ? 'الأكثر طلباً' : 'Most Popular'}</option>
                <option value="newest" className="bg-white text-[#0F2B6B]">{isRTL ? 'الأحدث إصداراً' : 'Newest'}</option>
                <option value="priceAsc" className="bg-white text-[#0F2B6B]">{isRTL ? 'السعر: من الأقل' : 'Price: Low to High'}</option>
                <option value="priceDesc" className="bg-white text-[#0F2B6B]">{isRTL ? 'السعر: من الأعلى' : 'Price: High to Low'}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Filter Drawer / Panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-10 p-6 sm:p-8 bg-white/95 backdrop-blur-xl rounded-3xl border border-[#DCE6F7] shadow-[0_18px_40px_-15px_rgba(15,43,107,0.12)] overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xs font-bold text-[#F5B841] uppercase tracking-wider mb-4">
                    {isRTL ? 'تصنيف النشر' : 'Genre Categories'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {categoryOptions.map((cat) => (
                      <button
                        key={cat.key}
                        onClick={() => setSelectedGenre(cat.key)}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                          selectedGenre === cat.key 
                            ? 'bg-[#0F2B6B] text-white shadow-sm' 
                            : 'bg-[#EFF4FF] text-[#0F2B6B] hover:border-[#D49B1A] border border-[#DCE6F7]'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold text-[#F5B841] uppercase tracking-wider mb-4">
                    {isRTL ? 'صيغة الكتاب' : 'Book Format'}
                  </h4>
                  <div className="flex gap-2">
                    {(['all', 'physical', 'digital'] as FormatFilter[]).map((f) => (
                      <button
                        key={f}
                        onClick={() => setSelectedFormat(f)}
                        className={`flex-1 px-4 py-2.5 rounded-full text-xs font-bold transition-all ${
                          selectedFormat === f 
                            ? 'bg-[#0F2B6B] text-white shadow-sm' 
                            : 'bg-[#EFF4FF] text-[#0F2B6B] hover:border-[#D49B1A] border border-[#DCE6F7]'
                        }`}
                      >
                        {f === 'all' 
                          ? (language === 'ar' ? 'الكل' : 'All') 
                          : f === 'physical' 
                            ? (language === 'ar' ? 'نسخة ورقية' : 'Hardcover') 
                            : (language === 'ar' ? 'نسخة رقمية' : 'Digital')}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Counter & Reset */}
        <div className="flex items-center justify-between mb-8 text-xs font-bold text-[#526582]">
          <p>
            {isRTL ? 'يعرض' : 'Showing'} <span className="text-[#C68E17] font-black">{filteredBooks.length}</span> {isRTL ? 'كتاباً' : 'titles'}
          </p>

          {(selectedGenre !== 'all' || selectedFormat !== 'all' || search) && (
            <button 
              onClick={() => { setSearch(''); setSelectedGenre('all'); setSelectedFormat('all'); }}
              className="text-[#C68E17] hover:text-[#0F2B6B] transition-colors flex items-center gap-1"
            >
              <RotateCcw size={12} />
              <span>{isRTL ? 'إعادة تعيين التصفية' : 'Reset Filters'}</span>
            </button>
          )}
        </div>

        {/* Books Grid */}
        <AnimatePresence mode="wait">
          {filteredBooks.length > 0 ? (
            <motion.div
              key="grid"
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {isLoading ? (
                Array.from({ length: 8 }).map((_, i) => (
                  <div key={i} className="aspect-[2/3] bg-white/80 border border-[#DCE6F7] rounded-3xl animate-pulse" />
                ))
              ) : (
                filteredBooks.map((book, i) => (
                  <BookCard key={book.id} book={book} index={i} />
                ))
              )}
            </motion.div>
          ) : (
            <div className="py-28 text-center bg-white/95 backdrop-blur-xl rounded-3xl border border-[#DCE6F7] p-8 max-w-xl mx-auto shadow-xl">
              <div className="w-16 h-16 rounded-full bg-[#EFF4FF] flex items-center justify-center mx-auto mb-4 text-[#D49B1A]">
                <BookOpen size={28} />
              </div>
              <h3 className="text-xl font-bold text-[#0F2B6B] mb-2">
                {isRTL ? 'لم نعثر على كتب مطابقة' : 'No titles found'}
              </h3>
              <p className="text-sm text-[#526582] mb-6">
                {isRTL ? 'جرب البحث بكلمات أخرى أو اختر تصنيفاً آخر.' : 'Try adjusting your search terms or genre filter.'}
              </p>
              <button 
                onClick={() => { setSearch(''); setSelectedGenre('all'); setSelectedFormat('all'); }}
                className="px-6 py-2.5 bg-[#0F2B6B] text-white font-bold text-xs rounded-full hover:bg-[#173D8C] transition-all"
              >
                {isRTL ? 'عرض جميع الإصدارات' : 'Show All Titles'}
              </button>
            </div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
