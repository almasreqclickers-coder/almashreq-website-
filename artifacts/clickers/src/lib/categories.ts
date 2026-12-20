/**
 * Shared Book Categories Registry
 * Single source of truth used by Store filters, Admin book forms,
 * Book cards/details, Homepage discovery, and Analytics.
 */

export interface BookCategory {
  /** Stored in `books.genre` */
  key: string;
  /** Stored in `books.genre_ar` & displayed in Arabic UI */
  labelAr: string;
  /** Displayed in English UI */
  labelEn: string;
  /** Optional short description & icon for homepage discovery */
  descAr?: string;
  descEn?: string;
  icon?: string;
  /** Legacy/variant values that map to this canonical category */
  aliases?: string[];
}

export const BOOK_CATEGORIES: BookCategory[] = [
  {
    key: 'Crime',
    labelAr: 'بوليسي',
    labelEn: 'Crime & Detective',
    descAr: 'ألغاز وتحقيقات مشوقة وأدب الجريمة الكلاسيكي والحديث.',
    descEn: 'Gripping investigations, detective thrillers, and classic crime fiction.',
    icon: '🕵️',
    aliases: ['بوليسي', 'أدب بوليسي', 'Detective'],
  },
  {
    key: 'Romance',
    labelAr: 'رومانسي',
    labelEn: 'Romance',
    descAr: 'حكايات إنسانية دافئة ومشاعر وجدانية صادقة.',
    descEn: 'Heartfelt stories of love, relationships, and human emotion.',
    icon: '💌',
    aliases: ['رومانسي', 'الرومانسية', 'الأدب الوجداني'],
  },
  {
    key: 'Historical',
    labelAr: 'تاريخي',
    labelEn: 'Historical',
    descAr: 'إضاءات موثقة وروايات مستوحاة من أعماق التاريخ والتراث.',
    descEn: 'Documented insights and narratives rooted in history and heritage.',
    icon: '🏛️',
    aliases: ['تاريخي', 'التاريخي', 'التاريخ والتراث'],
  },
  {
    key: 'Psychology',
    labelAr: 'علم نفس',
    labelEn: 'Psychology',
    descAr: 'دراسات وأعمال تستكشف أعماق النفس البشرية وسلوكياتها.',
    descEn: 'Insightful works exploring human behavior and the mind.',
    icon: '🧠',
    aliases: ['علم نفس', 'علم النفس'],
  },
  {
    key: 'Self-Development',
    labelAr: 'تنمية بشرية',
    labelEn: 'Self-Development',
    descAr: 'مؤلفات عملية لبناء الذات، تطوير المهارات، وصناعة النجاح.',
    descEn: 'Practical guides for personal growth, mindset, and mastery.',
    icon: '🌱',
    aliases: ['تنمية بشرية', 'التنمية البشرية', 'تطوير الذات'],
  },
  {
    key: 'Education',
    labelAr: 'تربية',
    labelEn: 'Parenting & Education',
    descAr: 'مناهج تربوية حديثة لبناء جيل واعٍ ومثقف.',
    descEn: 'Thoughtful guidance for nurturing and educating future generations.',
    icon: '🎓',
    aliases: ['تربية', 'التربية', 'تربية وتعليم'],
  },
  {
    key: 'Children',
    labelAr: 'إصدارات الأطفال',
    labelEn: 'Children’s Books',
    descAr: 'قصص ممتعة وهادفة تنمّي خيال الطفل وتغرس القيم الجميلة.',
    descEn: 'Imaginative, inspiring stories crafted for young readers.',
    icon: '🧸',
    aliases: ['إصدارات الأطفال', 'أطفال', 'كتب الأطفال', 'أدب الطفل'],
  },
  {
    key: 'Literary',
    labelAr: 'الأدب والرواية',
    labelEn: 'Literary Fiction',
    descAr: 'سرد رفيع ينبض بالعمق الإنساني واللغة العربية الأصيلة.',
    descEn: 'Profound narratives resonating with literary depth.',
    icon: '📖',
    aliases: ['الأدبي', 'أدب', 'الروايات والأدب'],
  },
  {
    key: 'Fantasy',
    labelAr: 'الفانتازيا والخيال',
    labelEn: 'Fantasy',
    descAr: 'عوالم ساحرة وخيال خصب يتجاوز حدود المألوف.',
    descEn: 'Enchanting worlds and boundless imagination.',
    icon: '✨',
    aliases: ['الخيال'],
  },
  {
    key: 'Sci-Fi',
    labelAr: 'الخيال العلمي',
    labelEn: 'Sci-Fi',
    aliases: ['الخيال العلمي'],
  },
  {
    key: 'Mystery',
    labelAr: 'الغموض والإثارة',
    labelEn: 'Mystery',
    aliases: ['الغموض'],
  },
  {
    key: 'Adventure',
    labelAr: 'المغامرة',
    labelEn: 'Adventure',
    aliases: ['المغامرة'],
  },
  {
    key: 'Horror',
    labelAr: 'الرعب',
    labelEn: 'Horror',
    aliases: ['الرعب'],
  },
  {
    key: 'General',
    labelAr: 'عام',
    labelEn: 'General',
    aliases: ['عام'],
  },
];

export type GenreFilter = 'all' | string;

export function findCategory(value?: string | null): BookCategory | undefined {
  if (!value) return undefined;
  const normalized = value.trim().toLowerCase();
  if (!normalized) return undefined;
  return BOOK_CATEGORIES.find(
    (c) =>
      c.key.toLowerCase() === normalized ||
      c.labelAr.toLowerCase() === normalized ||
      c.labelEn.toLowerCase() === normalized ||
      c.aliases?.some((a) => a.toLowerCase() === normalized)
  );
}

export function getCategoryLabel(
  genre?: string | null,
  genreAr?: string | null,
  language: 'ar' | 'en' = 'ar'
): string {
  const cat = findCategory(genre) || findCategory(genreAr);
  if (cat) {
    return language === 'ar' ? cat.labelAr : cat.labelEn;
  }
  if (language === 'ar') {
    return genreAr || genre || 'أدب';
  }
  return genre || genreAr || 'Literature';
}

export function matchesCategory(
  book: { genre?: string | null; genre_ar?: string | null },
  selectedGenre: string
): boolean {
  if (!selectedGenre || selectedGenre === 'all') return true;
  const target = findCategory(selectedGenre);
  if (!target) {
    const q = selectedGenre.trim().toLowerCase();
    return (
      (book.genre || '').trim().toLowerCase() === q ||
      (book.genre_ar || '').trim().toLowerCase() === q
    );
  }
  const bookGenre = (book.genre || '').trim().toLowerCase();
  const bookGenreAr = (book.genre_ar || '').trim().toLowerCase();
  const candidates = [
    target.key,
    target.labelAr,
    target.labelEn,
    ...(target.aliases || []),
  ].map((s) => s.toLowerCase());
  return candidates.includes(bookGenre) || candidates.includes(bookGenreAr);
}
