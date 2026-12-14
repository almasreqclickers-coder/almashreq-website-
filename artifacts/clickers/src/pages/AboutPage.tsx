import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { BookOpen, Award, Sparkles, Feather, Globe, Users, ArrowLeft, ArrowRight, Mail, Phone, MapPin, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { SEO } from '@/components/SEO';

export function AboutPage() {
  const { isRTL } = useLanguage();

  return (
    <>
      <SEO 
        title={isRTL ? 'عن دار المشرق العربي للنشر والتوزيع — عوالم الحكاية وحكايات الفكر' : 'About Us | Dar Al-Mashreq Al-Arabi Publishing'}
        description={isRTL ? 'تعرف على دار المشرق العربي للنشر والتوزيع، رسالتنا في صناعة الكتاب العربي الرفيع ودعم الفكر والأدب الأصيل.' : 'Discover Dar Al-Mashreq Al-Arabi Publishing House, our editorial commitment, and fine Arabic bookmaking.'}
      />

      <div className="min-h-screen pt-28 pb-32 bg-transparent font-arabic text-[#1E293B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* ─── HERO HEADER ────────────────────────────────────────────── */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#D49B1A]/45 bg-white/95 backdrop-blur-md mb-6 shadow-sm"
            >
              <Sparkles size={16} className="text-[#F5B841]" />
              <span className="text-xs font-bold uppercase tracking-widest text-[#C68E17]">
                {isRTL ? 'عن الدار ورسالتها' : 'Our Legacy & Mission'}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#0F2B6B] leading-tight mb-6"
            >
              {isRTL ? (
                <>
                  دار المشرق العربي <span className="text-[#C68E17]">للنشر والتوزيع</span>
                </>
              ) : (
                <>
                  Dar Al-Mashreq Al-Arabi <span className="text-[#C68E17]">Publishing House</span>
                </>
              )}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg sm:text-xl text-[#526582] leading-relaxed"
            >
              {isRTL
                ? 'عوالم متلألئة من الفكرة إلى خلود الحكاية. نمنح الكلمات أجنحة والأفكار طريقاً إلى القارئ، حاملين راية النشر العربي الرصين والمحتوى الأصيل.'
                : 'Where ideas ignite into luminous worlds of storytelling. Providing words wings, and ideas an enduring path to readers.'}
            </motion.p>
          </div>

          {/* ─── EDITORIAL STORY & MANIFESTO ───────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-16 sm:mb-24 bg-white/95 backdrop-blur-xl rounded-3xl sm:rounded-[2.5rem] p-5 sm:p-14 border border-[#DCE6F7] shadow-[0_20px_50px_-15px_rgba(15,43,107,0.12)] relative overflow-hidden"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              
              {/* Left Column: Visual Emblem */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-sm rounded-3xl overflow-hidden bg-[#EFF4FF] p-3 border border-[#DCE6F7] shadow-xl">
                  <img
                    src="/كتاب%20العوالم%20السحرية%20المتلألئة.png"
                    alt="دار المشرق العربي للنشر والتوزيع"
                    className="w-full h-full object-cover rounded-2xl"
                  />
                  <div className="mt-3 text-center text-xs font-bold text-[#C68E17]">
                    {isRTL ? '✦ دار المشرق العربي — مهد الحكاية والفكر ✦' : '✦ Dar Al-Mashreq Al-Arabi ✦'}
                  </div>
                </div>
              </div>

              {/* Right Column: Narrative */}
              <div className="lg:col-span-7 space-y-5 text-base sm:text-lg text-[#1E293B] leading-relaxed">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#F5B841] uppercase tracking-wider mb-2">
                  <Feather size={16} />
                  <span>{isRTL ? 'بيان الدار التحريري' : 'Editorial Manifesto'}</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F2B6B]">
                  {isRTL ? 'نؤمن أن كل كتاب عظيم يستحق أن يُصنع كأثر خالد' : 'Every Great Book Deserves to Endure'}
                </h2>

                <p>
                  تأسست <strong>دار المشرق العربي للنشر والتوزيع</strong> لتكون موئلاً للأدباء والمفكرين وأصحاب الرؤى الفريدة. لم نكن يوماً مجرد مطبعة، بل نحن شركاء إبداع نرافق المؤلف منذ تخلق الفكرة الأولى وحتى إخراجها إلى النور في أبهى حلة تليق باللغة العربية وعراقتها.
                </p>

                <p>
                  نضع معايير صارمة في تحكيم المخطوطات والتدقيق اللغوي والإخراج الفني؛ فاختيار نوع الورق، وأوزان الأحرف، وتناغم الألوان على الغلاف، كلها أدوات نستخدمها لنقدم للقارئ العربي تجربة قرائية حسية لا تُنسى.
                </p>

                {/* Metric Badges */}
                <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#F5B841]/25 text-center">
                  <div className="p-4 rounded-2xl bg-[#EFF4FF] border border-[#DCE6F7]">
                    <div className="text-xl sm:text-2xl font-black text-[#0F2B6B]">+120</div>
                    <div className="text-[11px] font-bold text-[#526582] mt-1">{isRTL ? 'إصداراً أدبياً' : 'Titles'}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#EFF4FF] border border-[#DCE6F7]">
                    <div className="text-xl sm:text-2xl font-black text-[#0F2B6B]">18</div>
                    <div className="text-[11px] font-bold text-[#526582] mt-1">{isRTL ? 'معرضاً دولياً' : 'Book Fairs'}</div>
                  </div>
                  <div className="p-4 rounded-2xl bg-[#EFF4FF] border border-[#DCE6F7]">
                    <div className="text-xl sm:text-2xl font-black text-[#F5B841]">100%</div>
                    <div className="text-[11px] font-bold text-[#526582] mt-1">{isRTL ? 'عناية وإتقان' : 'Dedication'}</div>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

          {/* ─── PILLARS / VALUES ────────────────────────────────────── */}
          <div className="mb-24">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="text-xs font-bold text-[#F5B841] uppercase tracking-widest block mb-2">
                {isRTL ? 'قيمنا التأسيسية' : 'Core Principles'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2B6B]">
                {isRTL ? 'ركائز النشر في دار المشرق العربي' : 'Publishing Pillars'}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: Award,
                  title: isRTL ? 'الأصالة والتحكيم الأدبي' : 'Authenticity & Peer Review',
                  desc: isRTL
                    ? 'تخضع جميع الأعمال للجنة قراءة وتحكيم متخصصة تضمن سلامة الفكر ورصانة اللغة وجماليات الأسلوب.'
                    : 'Specialized editorial reading ensuring conceptual depth, linguistic integrity, and stylistic elegance.',
                },
                {
                  icon: Feather,
                  title: isRTL ? 'حرفية الصنعة والإخراج' : 'Refined Bookmaking Craft',
                  desc: isRTL
                    ? 'نهتم بأدق تفاصيل الكتاب من توريق الحروف والطباعة الفاخرة وتجليد الأغلفة بجودة تدوم لأجيال.'
                    : 'Devoting meticulous care to typography, luxurious paper stocks, and archival-quality bookbinding.',
                },
                {
                  icon: Globe,
                  title: isRTL ? 'الانتشار والوصول العربي' : 'Wide Regional Reach',
                  desc: isRTL
                    ? 'حضور دائم في معارض الكتاب الدولية (القاهرة، الرياض، الشارقة، أبوظبي) مع شبكة توزيع للمكتبات الرائدة.'
                    : 'Active participation across major international book fairs with distribution to premier bookstores.',
                },
              ].map((pillar, i) => (
                <div
                  key={i}
                  className="bg-white/95 backdrop-blur-xl p-8 rounded-3xl border border-[#DCE6F7] hover:border-[#D49B1A] shadow-lg transition-all"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#EFF4FF] flex items-center justify-center text-[#D49B1A] mb-6 border border-[#DCE6F7]">
                    <pillar.icon size={28} />
                  </div>
                  <h3 className="text-lg font-bold text-[#0F2B6B] mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#526582] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ─── CONTACT SECTION (#contact) ────────────────────────────── */}
          <div id="contact" className="scroll-mt-32">
            <div className="bg-white/95 backdrop-blur-xl rounded-3xl sm:rounded-[2.5rem] p-5 sm:p-14 border border-[#DCE6F7] shadow-[0_20px_50px_-15px_rgba(15,43,107,0.12)]">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                
                {/* Contact Info */}
                <div className="lg:col-span-5 space-y-6">
                  <span className="text-xs font-bold text-[#F5B841] uppercase tracking-wider block">
                    {isRTL ? 'تواصل معنا' : 'Get in Touch'}
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F2B6B]">
                    {isRTL ? 'يسعدنا دائماً الاستماع إلى قرائنا ومؤلفينا' : 'We Welcome Your Enquiries'}
                  </h2>
                  <p className="text-sm text-[#526582] leading-relaxed">
                    {isRTL
                      ? 'سواء كنت مؤلفاً تود تقديم مخطوطتك، أو قارئاً يبحث عن عنوان معين، أو جهة ترغب في التعاون الثقافي، فإن أبواب دار المشرق العربي مفتوحة دائماً.'
                      : 'Whether you are an author presenting your manuscript or a reader seeking special editions, our doors are open.'}
                  </p>

                  <div className="space-y-4 pt-4 text-sm text-[#0F2B6B]">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#EFF4FF] flex items-center justify-center text-[#D49B1A] border border-[#DCE6F7]">
                        <Mail size={16} />
                      </div>
                      <span>contact@almashreq-alarabi.com</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#EFF4FF] flex items-center justify-center text-[#D49B1A] border border-[#DCE6F7]">
                        <Phone size={16} />
                      </div>
                      <a href="tel:01062260194" className="hover:text-[#C68E17] transition-colors font-bold tracking-wider" dir="ltr">
                        01062260194
                      </a>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-[#EFF4FF] flex items-center justify-center text-[#D49B1A] border border-[#DCE6F7]">
                        <MapPin size={16} />
                      </div>
                      <span>{isRTL ? 'القاهرة — المعادي / الرياض — حي العليا' : 'Cairo & Riyadh'}</span>
                    </div>
                  </div>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-7">
                  <form onSubmit={(e) => { e.preventDefault(); alert(isRTL ? 'شكراً لتواصلك! سنرد عليك قريباً.' : 'Thank you for reaching out!'); }} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-[#0F2B6B] mb-2">
                          {isRTL ? 'الاسم الكامل' : 'Full Name'}
                        </label>
                        <input
                          type="text"
                          required
                          className="w-full px-4 py-3 rounded-2xl bg-[#EFF4FF]/70 border border-[#DCE6F7] text-sm text-[#0F2B6B] focus:outline-none focus:border-[#D49B1A]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-[#0F2B6B] mb-2">
                          {isRTL ? 'البريد الإلكتروني' : 'Email Address'}
                        </label>
                        <input
                          type="email"
                          required
                          className="w-full px-4 py-3 rounded-2xl bg-[#EFF4FF]/70 border border-[#DCE6F7] text-sm text-[#0F2B6B] focus:outline-none focus:border-[#D49B1A]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0F2B6B] mb-2">
                        {isRTL ? 'موضوع الرسالة' : 'Subject'}
                      </label>
                      <input
                        type="text"
                        placeholder={isRTL ? 'استفسار عن نشر، طلب كتب، تعاون...' : 'Subject...'}
                        className="w-full px-4 py-3 rounded-2xl bg-[#EFF4FF]/70 border border-[#DCE6F7] text-sm text-[#0F2B6B] placeholder-[#526582]/60 focus:outline-none focus:border-[#D49B1A]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#0F2B6B] mb-2">
                        {isRTL ? 'الرسالة' : 'Message'}
                      </label>
                      <textarea
                        rows={4}
                        required
                        placeholder={isRTL ? 'اكتب رسالتك هنا بالتفصيل...' : 'Write your message...'}
                        className="w-full px-4 py-3 rounded-2xl bg-[#EFF4FF]/70 border border-[#DCE6F7] text-sm text-[#0F2B6B] placeholder-[#526582]/60 focus:outline-none focus:border-[#D49B1A] resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="px-8 py-3.5 rounded-full font-bold text-xs bg-gradient-to-r from-[#0F2B6B] to-[#173D8C] text-white hover:from-[#173D8C] hover:to-[#0F2B6B] border border-[#D49B1A]/45 shadow-md transition-all inline-flex items-center gap-2"
                    >
                      <span>{isRTL ? 'إرسال الرسالة' : 'Send Message'}</span>
                      {isRTL ? <ArrowLeft size={14} className="text-[#F5B841]" /> : <ArrowRight size={14} className="text-[#F5B841]" />}
                    </button>
                  </form>
                </div>

              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
