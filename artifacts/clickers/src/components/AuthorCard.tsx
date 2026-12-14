import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Star } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';

interface AuthorCardProps {
  author: Record<string, any>;
  index?: number;
}

export function AuthorCard({ author, index = 0 }: AuthorCardProps) {
  const { isRTL, language } = useLanguage();
  const name = language === 'ar'
    ? (author?.name_ar || author?.nameAr || author?.name_en || 'مؤلف')
    : (author?.name_en || author?.nameEn || author?.name_ar || 'Author');
  const bio = language === 'ar' ? (author?.bio_ar || author?.bioAr) : (author?.bio_en || author?.bioEn);
  const genresList = Array.isArray(author?.genres) && author.genres.length > 0 ? author.genres : ['أدب', 'رواية'];

  return (
    <motion.div
      className="group font-arabic"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      data-testid={`card-author-${author.id}`}
      whileHover={{ y: -4 }}
    >
      <Link href={`/authors/${author.id}`}>
        <div className="cursor-pointer relative rounded-3xl overflow-hidden bg-white/95 backdrop-blur-xl border border-[#DCE6F7] p-6 hover:border-[#D49B1A] shadow-[0_10px_28px_-8px_rgba(15,43,107,0.08)] hover:shadow-[0_16px_36px_rgba(212,155,26,0.18)] transition-all duration-300">
          <div className={`flex gap-4 mb-4 ${isRTL ? 'flex-row' : ''}`}>
            <div className="relative flex-shrink-0">
              <img
                src={author.photo_url || author.imageUrl || 'https://images.unsplash.com/photo-1544717302-de2939b7ef71?auto=format&fit=crop&w=400&q=80'}
                alt={name}
                className="w-16 h-16 rounded-full object-cover ring-2 ring-[#D49B1A]"
                loading="lazy"
              />
              <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-[#F5B841] text-[#0B2154] rounded-full flex items-center justify-center shadow-sm">
                <Star size={10} fill="#0B2154" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <h3 className={`font-bold text-[#0F2B6B] text-base mb-0.5 group-hover:text-[#1D4ED8] transition-colors ${isRTL ? 'text-right' : ''}`}>
                {name}
              </h3>
              <p className="text-[#526582] text-xs">{author.nationality || (isRTL ? 'مؤلف وأديب' : 'Author')}</p>
              <div className={`flex items-center gap-1.5 mt-2 ${isRTL ? 'justify-start' : ''}`}>
                {genresList.slice(0, 2).map((g: string) => (
                  <span key={g} className="px-2.5 py-0.5 bg-[#EFF4FF] text-[#0F2B6B] border border-[#DCE6F7] text-[10px] font-bold rounded-full">
                    {g}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <p className={`text-[#526582] text-xs line-clamp-2 leading-relaxed ${isRTL ? 'text-right' : ''}`}>
            {bio || (isRTL ? 'من مؤلفي دار المشرق العربي المتميزين في مجالات الأدب والفكر والسرد الروائي.' : 'Distinguished author at Dar Al-Mashreq Al-Arabi.')}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
