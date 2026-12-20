import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  BookOpen, 
  Feather, 
  Compass, 
  Award, 
  Scroll, 
  ArrowLeft, 
  ArrowRight,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useBooks, useAuthors } from '@/services/supabase.hooks';
import { SEO } from '@/components/SEO';
import { BOOK_CATEGORIES, getCategoryLabel } from '@/lib/categories';

// ─── 1. HERO SECTION ──────────────────────────────────────────────────────────
function HeroSection() {
  const { isRTL } = useLanguage();

  return (
    <section
      id="hero-section"
      className="relative flex items-center overflow-hidden min-h-[82svh] sm:min-h-[90vh] pt-24 pb-10 sm:pt-28 sm:pb-24 bg-cover bg-center"
      style={{
        backgroundImage: `url('/كتاب%20العوالم%20السحرية%20المتلألئة.png')`,
        backgroundColor: '#0F2B6B',
      }}
    >
      {/* Royal Blue & Luminous White Seamless Transition Overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(11, 33, 84, 0.56) 0%, rgba(15, 43, 107, 0.42) 55%, rgba(248, 250, 255, 0.96) 100%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(9, 25, 68, 0.62) 0%, rgba(11, 33, 84, 0.16) 65%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <motion.div
          className="max-w-4xl mx-auto text-center flex flex-col items-center"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Editorial Emblem Pill */}
          <div className="inline-flex items-center gap-2 px-3.5 sm:px-5 py-1.5 sm:py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#D49B1A]/60 text-[#0F2B6B] text-[11px] sm:text-xs font-extrabold font-arabic mb-4 sm:mb-6 shadow-lg shadow-[#0B2154]/25">
            <Sparkles size={13} className="text-[#D49B1A] flex-shrink-0" />
            <span>{isRTL ? 'منارة الفكر والأدب العربي الحديث' : 'Beacon of Arabic Literature & Thought'}</span>
          </div>

          {/* Distinguished Editorial Hero Headline */}
          <h1
            className="text-3xl min-[400px]:text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.18] mb-2.5 sm:mb-3 text-white tracking-normal"
            style={{
              fontFamily: "'Cairo', 'Amiri', sans-serif",
              textShadow: '0 8px 32px rgba(7, 20, 56, 0.88)',
            }}
          >
            {isRTL ? 'دار المشرق العربي' : 'Dar Al-Mashreq Al-Arabi'}
          </h1>

          {/* Refined Gold Divider & Sub-Label */}
          <div className="flex items-center justify-center gap-2.5 sm:gap-3 mb-4 sm:mb-5">
            <span className="h-[1.5px] w-8 sm:w-14 bg-gradient-to-l from-[#F5B841] to-transparent" />
            <span className="text-[11px] sm:text-sm font-extrabold tracking-[0.2em] sm:tracking-[0.22em] text-[#FFE48F] font-arabic uppercase">
              {isRTL ? 'للنشر والتوزيع' : 'Publishing & Distribution'}
            </span>
            <span className="h-[1.5px] w-8 sm:w-14 bg-gradient-to-r from-[#F5B841] to-transparent" />
          </div>

          {/* Official Brand Slogan */}
          <div
            dir="rtl"
            className="w-full max-w-2xl mb-4 sm:mb-5 rounded-2xl sm:rounded-3xl bg-[#091B48]/72 backdrop-blur-md border border-[#F5B841]/55 px-4 py-3.5 sm:px-8 sm:py-5 shadow-[0_14px_38px_rgba(7,20,56,0.55)] text-center"
          >
            <p className="text-base sm:text-2xl font-black text-[#FFE48F] font-arabic leading-snug mb-1.5">
              كل عمر وله كتابه..
            </p>
            <p className="text-sm sm:text-lg font-extrabold text-white font-arabic leading-relaxed mb-1.5">
              طفولة حالمة، شباب مغامر، وعقل ناضج.
            </p>
            <p className="text-xs sm:text-base font-semibold text-white/95 font-arabic leading-relaxed">
              في كل مرحلة من مراحل العمر، ستجد بين صفحاتنا كتابًا يشبهك، ويلامس شغفك، ويناسب عالمك.
            </p>
          </div>

          <p
            className="text-xs sm:text-lg font-arabic text-white/90 max-w-2xl leading-relaxed mb-6 sm:mb-8 font-semibold px-1"
            style={{ textShadow: '0 3px 18px rgba(7, 20, 56, 0.9)' }}
          >
            {isRTL
              ? 'بوابة إلى عوالم الحكايات السحرية والأدب الرفيع — نمنح الكلمات أجنحة، وللأفكار عوالم متلألئة تصل إلى القارئ العربي.'
              : 'A gateway to enchanting story worlds and enduring Arabic literature — giving words wings and ideas luminous horizons.'}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2.5 sm:gap-4 w-full sm:w-auto">
            <Link href="/store" className="w-full sm:w-auto">
              <motion.span
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2.5 sm:gap-3 px-6 sm:px-9 py-3.5 sm:py-4 rounded-full font-arabic font-bold text-sm bg-gradient-to-r from-[#F5B841] to-[#D99B1C] text-[#0B2154] shadow-[0_10px_28px_rgba(245,184,65,0.4)] hover:from-[#FFE48F] hover:to-[#F5B841] cursor-pointer transition-all border border-[#FFE48F]/70"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
              >
                <span>{isRTL ? 'اكتشف إصداراتنا' : 'Explore Publications'}</span>
                {isRTL ? <ArrowLeft size={16} className="text-[#0B2154]" /> : <ArrowRight size={16} className="text-[#0B2154]" />}
              </motion.span>
            </Link>

            <Link href="/about" className="w-full sm:w-auto">
              <motion.span
                className="w-full sm:w-auto justify-center inline-flex items-center gap-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-arabic font-bold text-sm text-[#0F2B6B] bg-white/95 backdrop-blur-md border border-[#D49B1A]/60 hover:bg-[#EFF4FF] cursor-pointer transition-all shadow-lg"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Scroll size={16} className="text-[#C68E17]" />
                <span>{isRTL ? 'تعرف على الدار' : 'About Us'}</span>
              </motion.span>
            </Link>
          </div>

          {/* Editorial Mini Credo */}
          <div className="mt-6 sm:mt-9 pt-4 sm:pt-5 border-t border-white/25 flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-[11px] sm:text-xs text-[#0F2B6B] font-arabic font-bold w-full">
            <div className="flex items-center gap-1.5 sm:gap-2 bg-white/92 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#D49B1A]/40 shadow-md">
              <CheckCircle2 size={13} className="text-[#C68E17] flex-shrink-0" />
              <span>{isRTL ? 'طباعة فاخرة ومستدامة' : 'Fine Sustainable Printing'}</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 bg-white/92 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#D49B1A]/40 shadow-md">
              <CheckCircle2 size={13} className="text-[#C68E17] flex-shrink-0" />
              <span>{isRTL ? 'تحكيم أدبي وفكري دقيق' : 'Rigorous Editorial Review'}</span>
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 bg-white/92 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-[#D49B1A]/40 shadow-md">
              <BookOpen size={13} className="text-[#1D4ED8] flex-shrink-0" />
              <span>{isRTL ? 'مكتبة إلكترونية محمية' : 'Protected Digital Library'}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ─── 2. BRAND VALUES SECTION ──────────────────────────────────────────────────
function BrandValuesSection() {
  const { isRTL } = useLanguage();

  const values = [
    {
      title: isRTL ? 'إصدارات منتقاة' : 'Curated Publications',
      desc: isRTL ? 'نختار لكم أجود الأعمال الأدبية والفكرية والكلاسيكية بعناية فائقة.' : 'Meticulously selecting the finest literary, intellectual, and classic titles.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      ),
    },
    {
      title: isRTL ? 'رعاية الكلمة' : 'Guardianship of the Word',
      desc: isRTL ? 'نؤمن بقوة الكلمة في صناعة مستقبل أفضل وإثراء العقل الإنساني.' : 'Believing in the power of the word to build an enlightened and enduring future.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      ),
    },
    {
      title: isRTL ? 'رحلة مع المؤلف' : 'A Journey with the Author',
      desc: isRTL ? 'نرافق المبدعين في مسيرتهم الكاملة من لحظة الفكرة وحتى تمام النشر.' : 'Accompanying creators on their creative path from inception to distribution.',
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
        </svg>
      ),
    },
  ];

  return (
    <section className="py-10 sm:py-14 bg-white/85 backdrop-blur-xl border-y border-[#DCE6F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-[#DCE6F7]">
          {values.map((item, idx) => (
            <motion.div
              key={idx}
              className={`flex items-start gap-4 py-5 px-2 sm:p-6 ${idx === 0 ? 'md:pr-0' : ''} ${idx === 2 ? 'md:pl-0' : ''} font-arabic`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
            >
              {/* Circular Royal Blue & Gold Icon */}
              <div 
                className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 text-[#0F2B6B] bg-[#EFF4FF] border-2 border-[#D49B1A]/70 shadow-sm"
              >
                {item.icon}
              </div>

              <div>
                <h3 className="text-lg font-extrabold text-[#0F2B6B] mb-1.5">
                  {item.title}
                </h3>
                <p className="text-sm text-[#526582] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 3. LATEST PUBLICATIONS SECTION ──────────────────────────────────────────
function LatestPublicationsSection() {
  const { isRTL, language } = useLanguage();
  const { data: booksData } = useBooks({ status: undefined });
  const books = (booksData ?? []).slice(0, 8);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = 340;
    scrollRef.current.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  return (
    <section className="py-14 sm:py-24 bg-transparent relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-arabic">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4 sm:gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-[#C68E17] tracking-widest uppercase mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D49B1A]" />
              <span>{isRTL ? 'إصدارات جديدة' : 'New Arrivals'}</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F2B6B] tracking-tight">
              {isRTL ? 'أحدث إصداراتنا' : 'Latest Publications'}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/store">
              <motion.span
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0F2B6B] hover:text-[#C68E17] transition-colors cursor-pointer"
                whileHover={{ x: isRTL ? -4 : 4 }}
              >
                <span>{isRTL ? 'استكشف جميع الإصدارات' : 'View All Publications'}</span>
                {isRTL ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
              </motion.span>
            </Link>

            {/* Slider Nav Buttons */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                onClick={() => scroll(isRTL ? 'right' : 'left')}
                className="w-10 h-10 rounded-full border border-[#DCE6F7] bg-white text-[#0F2B6B] hover:border-[#D49B1A] hover:text-[#C68E17] flex items-center justify-center transition-colors shadow-sm"
                aria-label="Previous"
              >
                <ChevronRight size={18} />
              </button>
              <button
                onClick={() => scroll(isRTL ? 'left' : 'right')}
                className="w-10 h-10 rounded-full border border-[#DCE6F7] bg-white text-[#0F2B6B] hover:border-[#D49B1A] hover:text-[#C68E17] flex items-center justify-center transition-colors shadow-sm"
                aria-label="Next"
              >
                <ChevronLeft size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Publications Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-4 sm:gap-6 overflow-x-auto pb-6 scroll-smooth scrollbar-hide snap-x snap-mandatory"
        >
          {books.length > 0 ? (
            books.map((book, idx) => {
              const title = language === 'ar'
                ? (book.title_ar || book.title_en || '')
                : (book.title_en || book.title_ar || '');
              const author = (book as any).authors
                ? (language === 'ar' ? (book as any).authors.name_ar : (book as any).authors.name_en)
                : '';

              return (
                <motion.div
                  key={book.id}
                  className="flex-shrink-0 w-[74vw] max-w-[265px] sm:w-72 snap-start bg-white/95 backdrop-blur-xl rounded-3xl p-4 border border-[#DCE6F7] shadow-[0_10px_30px_-8px_rgba(15,43,107,0.08)] hover:shadow-[0_18px_40px_-8px_rgba(15,43,107,0.16)] hover:border-[#D49B1A] transition-all duration-300 group flex flex-col justify-between"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                >
                  <Link href={`/book/${book.id}`}>
                    <div className="cursor-pointer">
                      {/* Cover Image Container */}
                      <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-[#EFF4FF] mb-4 shadow-md group-hover:shadow-lg transition-shadow">
                        {book.cover_url ? (
                          <img
                            src={book.cover_url}
                            alt={title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-[#EFF4FF] text-[#0F2B6B]">
                            <BookOpen size={40} />
                          </div>
                        )}

                        {/* Price Badge */}
                        <div className={`absolute top-3 ${isRTL ? 'right-3' : 'left-3'} px-3 py-1 rounded-full bg-[#0F2B6B]/95 backdrop-blur-sm border border-[#F5B841]/60 text-xs font-bold text-white shadow-sm`}>
                          {book.price} <span className="text-[#F5B841]">ج.م</span>
                        </div>
                      </div>

                      {/* Genre Tag */}
                      <span className="text-[11px] font-bold text-[#C68E17] uppercase tracking-wider block mb-1">
                        {getCategoryLabel(book.genre, book.genre_ar, language)}
                      </span>

                      {/* Title */}
                      <h3 className="font-bold text-base text-[#0F2B6B] line-clamp-1 mb-1 group-hover:text-[#1D4ED8] transition-colors">
                        {title}
                      </h3>

                      {/* Author */}
                      <p className="text-xs text-[#526582] mb-4">
                        {author || 'دار المشرق العربي'}
                      </p>
                    </div>
                  </Link>

                  {/* Card Action Link */}
                  <div className="pt-3 border-t border-[#DCE6F7] flex items-center justify-between text-xs font-bold text-[#0F2B6B]">
                    <Link href={`/book/${book.id}`}>
                      <span className="hover:text-[#C68E17] transition-colors cursor-pointer flex items-center gap-1.5">
                        <Eye size={14} className="text-[#C68E17]" />
                        <span>{isRTL ? 'تفاصيل الكتاب' : 'View Details'}</span>
                      </span>
                    </Link>
                    <span className="text-[#D49B1A]">✦</span>
                  </div>
                </motion.div>
              );
            })
          ) : (
            // Placeholder skeletons
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex-shrink-0 w-64 sm:w-72 bg-white/90 rounded-3xl p-4 border border-[#DCE6F7] animate-pulse">
                <div className="aspect-[3/4] rounded-2xl bg-[#EFF4FF] mb-4" />
                <div className="h-4 bg-[#EFF4FF] rounded w-3/4 mb-2" />
                <div className="h-3 bg-[#EFF4FF] rounded w-1/2" />
              </div>
            ))
          )}
        </div>

      </div>
    </section>
  );
}

// ─── 4. PUBLISHING CATEGORIES ────────────────────────────────────────────────
function PublishingCategoriesSection() {
  const { isRTL, language } = useLanguage();

  const categories = BOOK_CATEGORIES.slice(0, 8).map((cat) => ({
    title: language === 'ar' ? cat.labelAr : cat.labelEn,
    desc: language === 'ar'
      ? (cat.descAr || 'مختارات متميزة من إصدارات دار المشرق العربي.')
      : (cat.descEn || 'Curated works from Dar Al-Mashreq Al-Arabi.'),
    icon: cat.icon || '📚',
    genre: cat.key,
  }));

  return (
    <section className="py-14 sm:py-20 bg-[#EFF4FF]/75 backdrop-blur-lg border-t border-[#DCE6F7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-arabic">
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-14">
          <span className="text-xs font-bold text-[#C68E17] uppercase tracking-widest block mb-2">
            {isRTL ? 'أبواب المعرفة' : 'Domains of Knowledge'}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F2B6B]">
            {isRTL ? 'تصنيفات النشر في دار المشرق العربي' : 'Publishing Categories'}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {categories.map((cat, idx) => (
            <Link key={idx} href={`/store?genre=${cat.genre}`}>
              <motion.div
                className="bg-white/95 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-[#DCE6F7] hover:border-[#D49B1A] shadow-sm hover:shadow-[0_14px_34px_rgba(15,43,107,0.12)] transition-all cursor-pointer flex flex-col justify-between h-full group"
                whileHover={{ y: -5 }}
              >
                <div>
                  <div className="text-3xl mb-4 group-hover:scale-110 transition-transform">
                    {cat.icon}
                  </div>
                  <h3 className="font-bold text-lg text-[#0F2B6B] mb-2 group-hover:text-[#1D4ED8] transition-colors">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[#526582] leading-relaxed">
                    {cat.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-[#DCE6F7] flex items-center justify-between text-xs font-bold text-[#0F2B6B]">
                  <span>{isRTL ? 'تصفح القسم' : 'Browse'}</span>
                  {isRTL ? <ArrowLeft size={14} className="text-[#C68E17]" /> : <ArrowRight size={14} className="text-[#C68E17]" />}
                </div>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── 5. AUTHOR SPOTLIGHT ─────────────────────────────────────────────────────
function AuthorsSection() {
  const { isRTL, language } = useLanguage();
  const { data: authorsData } = useAuthors();
  const authors = (authorsData ?? []).slice(0, 6);

  return (
    <section className="py-14 sm:py-24 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-arabic">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-14 gap-4 sm:gap-6">
          <div>
            <span className="text-xs font-bold text-[#C68E17] tracking-widest uppercase block mb-2">
              {isRTL ? 'نخبة الفكر والأدب' : 'Literary Minds'}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F2B6B]">
              {isRTL ? 'مؤلفو دار المشرق العربي' : 'Featured Authors'}
            </h2>
          </div>

          <Link href="/authors">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-[#0F2B6B] hover:text-[#C68E17] transition-colors cursor-pointer">
              <span>{isRTL ? 'عرض جميع المؤلفين' : 'View All Authors'}</span>
              {isRTL ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-6">
          {authors.length > 0 ? (
            authors.map((author, idx) => {
              const name = (language === 'ar' ? (author.name_ar || author.name_en) : (author.name_en || author.name_ar)) || (isRTL ? 'مؤلف' : 'Author');
              return (
                <Link key={author.id} href={`/authors/${author.id}`}>
                  <motion.div
                    className="bg-white/95 backdrop-blur-xl p-3.5 sm:p-5 rounded-3xl border border-[#DCE6F7] hover:border-[#D49B1A] text-center shadow-sm hover:shadow-[0_12px_30px_rgba(15,43,107,0.12)] transition-all cursor-pointer group"
                    whileHover={{ y: -4 }}
                  >
                    {/* Author Avatar with Gold Ring */}
                    <div className="relative w-16 h-16 sm:w-24 sm:h-24 mx-auto mb-3 sm:mb-4 rounded-full overflow-hidden p-1 border-2 border-[#D49B1A] bg-[#EFF4FF]">
                      {author.photo_url ? (
                        <img
                          src={author.photo_url}
                          alt={name}
                          className="w-full h-full object-cover rounded-full group-hover:scale-105 transition-transform"
                        />
                      ) : (
                        <div className="w-full h-full rounded-full flex items-center justify-center font-bold text-xl text-[#0F2B6B] bg-[#EFF4FF]">
                          {(name || 'أ').charAt(0)}
                        </div>
                      )}
                    </div>

                    <h4 className="font-bold text-sm text-[#0F2B6B] group-hover:text-[#1D4ED8] transition-colors line-clamp-1 mb-1">
                      {name}
                    </h4>
                    <span className="text-[11px] text-[#526582]">
                      {author.nationality || (isRTL ? 'كاتب وأديب' : 'Author')}
                    </span>
                  </motion.div>
                </Link>
              );
            })
          ) : (
            Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="bg-white/90 p-5 rounded-3xl border border-[#DCE6F7] text-center animate-pulse">
                <div className="w-20 h-20 rounded-full bg-[#EFF4FF] mx-auto mb-3" />
                <div className="h-3 bg-[#EFF4FF] rounded w-3/4 mx-auto" />
              </div>
            ))
          )}
        </div>

      </div>
    </section>
  );
}

// ─── 6. CALL TO ACTION: PUBLISH WITH US ───────────────────────────────────────
function CTASection() {
  const { isRTL } = useLanguage();

  return (
    <section className="py-12 sm:py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-arabic">
        <div 
          className="relative rounded-3xl sm:rounded-[2.5rem] overflow-hidden p-7 sm:p-16 text-center text-white shadow-2xl border-2 border-[#D49B1A]/60"
          style={{
            background: 'linear-gradient(135deg, #0F2B6B 0%, #091B48 65%, #173D8C 100%)',
            backgroundImage: 'radial-gradient(ellipse at 50% 0%, rgba(245, 184, 65, 0.25) 0%, transparent 70%), linear-gradient(135deg, #0F2B6B 0%, #091B48 65%, #173D8C 100%)',
          }}
        >
          {/* Subtle Decorative Golden Embellishment */}
          <div className="text-xl sm:text-2xl text-[#F5B841] mb-3 sm:mb-4">✦ ✦ ✦</div>

          <h2 className="text-2xl sm:text-5xl font-extrabold leading-tight max-w-2xl mx-auto mb-4 sm:mb-6 text-white">
            {isRTL ? 'انشر كتابك مع دار المشرق العربي' : 'Publish Your Work with Dar Al-Mashreq Al-Arabi'}
          </h2>

          <p className="text-sm sm:text-lg text-[#D8E2F5] max-w-2xl mx-auto leading-relaxed mb-7 sm:mb-10">
            {isRTL
              ? 'نرافق فكرتك بعناية فائقة، من مرحلة التدقيق والتحرير والتصميم الفني الفاخر، حتى تصل إلى أرفف المكتبات وأيدي القراء في كافة أرجاء الوطن العربي.'
              : 'From editorial refinement and luxury typography to worldwide distribution, we champion your literary voice with enduring distinction.'}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto">
            <Link href="/auth" className="w-full sm:w-auto">
              <motion.span
                className="w-full sm:w-auto justify-center px-7 sm:px-9 py-3.5 sm:py-4 rounded-full font-bold text-sm bg-gradient-to-r from-[#F5B841] to-[#D99B1C] text-[#0B2154] hover:from-[#FFE48F] hover:to-[#F5B841] shadow-lg shadow-[#F5B841]/25 transition-all cursor-pointer inline-flex items-center gap-2"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>{isRTL ? 'تقديم مخطوطة للنشر' : 'Submit Manuscript'}</span>
                {isRTL ? <ArrowLeft size={16} /> : <ArrowRight size={16} />}
              </motion.span>
            </Link>

            <Link href="/about#contact" className="w-full sm:w-auto">
              <motion.span
                className="w-full sm:w-auto justify-center inline-flex items-center px-7 sm:px-8 py-3.5 sm:py-4 rounded-full font-bold text-sm border border-[#F5B841]/60 text-white hover:bg-white/10 transition-all cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isRTL ? 'تواصل مع لجنة التحكيم' : 'Contact Editorial Board'}
              </motion.span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── MAIN HOMEPAGE COMPONENT ──────────────────────────────────────────────────
export function Homepage() {
  const { isRTL } = useLanguage();

  return (
    <div className="min-h-screen bg-transparent">
      <SEO
        title={isRTL ? 'دار المشرق العربي للنشر والتوزيع — بوابة العوالم السحرية وحكايات الفكر' : 'Dar Al-Mashreq Al-Arabi Publishing House'}
        description={isRTL
          ? 'دار المشرق العربي للنشر والتوزيع — بوابة إلى عوالم الحكايات السحرية والأدب الرفيع.'
          : 'Dar Al-Mashreq Al-Arabi Publishing House — A gateway to enchanting stories and enduring Arabic literature.'}
        type="website"
      />
      <HeroSection />
      <BrandValuesSection />
      <LatestPublicationsSection />
      <PublishingCategoriesSection />
      <AuthorsSection />
      <CTASection />
    </div>
  );
}
