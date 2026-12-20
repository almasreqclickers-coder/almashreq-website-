import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Menu, X, LogOut, LayoutDashboard, Compass, ChevronDown, User, BookOpen } from 'lucide-react';
import { useLanguage } from '@/i18n/LanguageContext';
import { useAuth } from '@/contexts/useAuth';
import { useCart } from '@/contexts/CartContext';

// ── NAV LINK CONFIG ──────────────────────────────────────────────
const NAV_LINKS_AR = [
  { href: '/', label: 'الرئيسية' },
  { href: '/store', label: 'إصداراتنا' },
  { href: '/about', label: 'عن الدار' },
  { href: '/authors', label: 'المؤلفون' },
  { href: '/blog', label: 'الأخبار والمقالات' },
  { href: '/about#contact', label: 'تواصل معنا' },
];

const NAV_LINKS_EN = [
  { href: '/', label: 'Home' },
  { href: '/store', label: 'Publications' },
  { href: '/about', label: 'About Us' },
  { href: '/authors', label: 'Authors' },
  { href: '/blog', label: 'News & Articles' },
  { href: '/about#contact', label: 'Contact' },
];

export function Navbar() {
  const { isRTL, toggleLanguage } = useLanguage();
  const { profile, isAdmin, signOut } = useAuth();
  const { totalItems, toggleCart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [location] = useLocation();

  const navLinks = isRTL ? NAV_LINKS_AR : NAV_LINKS_EN;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 15);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const close = () => setShowUserMenu(false);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.96)' : 'rgba(255, 255, 255, 0.90)',
          backdropFilter: 'blur(18px)',
          borderBottom: isScrolled ? '1px solid rgba(212, 155, 26, 0.40)' : '1px solid rgba(220, 230, 247, 0.85)',
          boxShadow: isScrolled ? '0 8px 30px -6px rgba(15, 43, 107, 0.10)' : 'none',
        }}
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        dir={isRTL ? 'rtl' : 'ltr'}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20 gap-2 sm:gap-3">

            {/* ── Brand Logo ── */}
            <Link href="/" className="min-w-0">
              <motion.div
                className="flex items-center gap-2 sm:gap-3 cursor-pointer min-w-0"
                whileHover={{ scale: 1.02 }}
                data-testid="nav-logo"
              >
                {/* Emblem */}
                <img
                  src="/logo.png?v=6"
                  alt="دار المشرق العربي للنشر والتوزيع"
                  className="w-12 h-9 sm:w-14 sm:h-11 rounded-xl sm:rounded-2xl object-contain shadow-md flex-shrink-0 border-2 border-[#D49B1A]/70 bg-white p-0.5"
                />

                {/* Typography */}
                <div className={`flex flex-col leading-none min-w-0 ${isRTL ? 'text-right' : 'text-left'}`}>
                  <span
                    className="font-black text-sm min-[400px]:text-base sm:text-lg xl:text-xl text-[#0F2B6B] tracking-normal whitespace-nowrap truncate"
                    style={{ fontFamily: "'Cairo', 'Alexandria', sans-serif" }}
                  >
                    {isRTL ? 'دار المشرق العربي' : 'Dar Al-Mashreq Al-Arabi'}
                  </span>
                  <span className="font-arabic text-[9px] sm:text-[10px] xl:text-[11px] font-bold text-[#C68E17] tracking-wider mt-0.5 sm:mt-1 whitespace-nowrap truncate">
                    {isRTL ? 'للنشر والتوزيع' : 'Publishing & Distribution'}
                  </span>
                </div>
              </motion.div>
            </Link>

            {/* ── Centered Desktop Navigation Links ── */}
            <div className="hidden lg:flex items-center gap-0.5 xl:gap-1.5 justify-center">
              {navLinks.map((link) => {
                const isActive = location === link.href || (link.href !== '/' && location.startsWith(link.href));
                return (
                  <Link key={link.label} href={link.href}>
                    <motion.span
                      className={`relative px-2.5 xl:px-3.5 py-2 text-xs xl:text-sm font-bold cursor-pointer transition-colors duration-200 font-arabic whitespace-nowrap ${
                        isActive ? 'text-[#0F2B6B]' : 'text-[#526582] hover:text-[#0F2B6B]'
                      }`}
                      data-testid={`nav-link-${link.label}`}
                    >
                      {link.label}
                      {/* Active delicate gold underline */}
                      {isActive && (
                        <motion.div
                          layoutId="nav-active-indicator"
                          className="absolute -bottom-1 left-2.5 right-2.5 h-[2.5px] rounded-full"
                          style={{ backgroundColor: '#D49B1A' }}
                        />
                      )}
                    </motion.span>
                  </Link>
                );
              })}
            </div>

            {/* ── Left Controls (Actions) ── */}
            <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">

              {/* Browse CTA Button */}
              <Link href="/store">
                <motion.span
                  className="hidden md:inline-flex items-center gap-2 px-4 xl:px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer font-arabic shadow-md shadow-[#0F2B6B]/15 border border-[#D49B1A]/40 whitespace-nowrap"
                  style={{
                    backgroundColor: '#0F2B6B',
                    color: '#FFFFFF',
                  }}
                  whileHover={{ backgroundColor: '#173D8C', y: -1, scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Compass size={14} className="text-[#F5B841]" />
                  <span>{isRTL ? 'تصفح الكتب' : 'Explore Books'}</span>
                </motion.span>
              </Link>

              {/* Shopping Cart Button */}
              <motion.button
                className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center rounded-full transition-all border border-[#DCE6F7] hover:border-[#D49B1A] bg-[#EFF4FF] text-[#0F2B6B]"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleCart}
                data-testid="cart-button"
                aria-label="Shopping Cart"
              >
                <ShoppingCart size={17} />
                {totalItems > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 w-4 h-4 sm:w-5 sm:h-5 text-[10px] font-black rounded-full flex items-center justify-center text-[#0B2154] shadow-sm"
                    style={{ backgroundColor: '#F5B841' }}
                  >
                    {totalItems > 9 ? '9+' : totalItems}
                  </motion.span>
                )}
              </motion.button>

              {/* Language Switcher */}
              <button
                onClick={toggleLanguage}
                className="hidden sm:flex text-xs font-bold px-3 py-1.5 rounded-full border border-[#DCE6F7] text-[#526582] hover:text-[#0F2B6B] hover:border-[#D49B1A] bg-[#EFF4FF] transition-all"
              >
                {isRTL ? 'EN' : 'عربي'}
              </button>

              {/* User Authentication Menu (Top Bar) */}
              {profile ? (
                <div className="relative">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowUserMenu(!showUserMenu);
                    }}
                    aria-label={isRTL ? 'حسابي' : 'Account'}
                    className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 rounded-full border border-[#DCE6F7] bg-[#EFF4FF] text-[#0F2B6B] text-xs font-bold hover:border-[#D49B1A] transition-all"
                  >
                    <User size={15} className="text-[#C68E17]" />
                    <span className="hidden sm:inline max-w-[100px] truncate">{profile.full_name || 'حسابي'}</span>
                    <ChevronDown size={12} className="text-[#526582]" />
                  </button>

                  <AnimatePresence>
                    {showUserMenu && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.96 }}
                        className={`absolute ${isRTL ? 'left-0 text-right' : 'right-0 text-left'} mt-2 w-48 rounded-2xl bg-white border border-[#DCE6F7] shadow-2xl p-2 z-50 font-arabic`}
                      >
                        {isAdmin && (
                          <Link href="/admin">
                            <span className="flex items-center justify-between px-3 py-2 text-xs font-bold text-[#0F2B6B] hover:bg-[#EFF4FF] rounded-xl cursor-pointer">
                              <span>لوحة التحكم</span>
                              <LayoutDashboard size={14} className="text-[#C68E17]" />
                            </span>
                          </Link>
                        )}
                        <Link href="/my-library">
                          <span className="flex items-center justify-between px-3 py-2 text-xs font-bold text-[#0F2B6B] hover:bg-[#EFF4FF] rounded-xl cursor-pointer">
                            <span>{isRTL ? 'مكتبتي الرقمية' : 'My Ebooks'}</span>
                            <BookOpen size={14} className="text-[#1D4ED8]" />
                          </span>
                        </Link>
                        <Link href="/my-orders">
                          <span className="block px-3 py-2 text-xs text-[#526582] hover:bg-[#EFF4FF] hover:text-[#0F2B6B] rounded-xl cursor-pointer">
                            {isRTL ? 'طلباتي' : 'My Orders'}
                          </span>
                        </Link>
                        <hr className="my-1 border-[#DCE6F7]" />
                        <button
                          onClick={() => signOut()}
                          className="w-full flex items-center justify-between px-3 py-2 text-xs font-bold text-red-600 hover:bg-red-50 rounded-xl"
                        >
                          <span>تسجيل الخروج</span>
                          <LogOut size={14} />
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link href="/auth">
                  <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full border border-[#D49B1A]/60 bg-white hover:bg-[#EFF4FF] text-[11px] sm:text-xs font-bold text-[#0F2B6B] cursor-pointer font-arabic transition-all shadow-xs whitespace-nowrap">
                    <User size={13} className="text-[#C68E17]" />
                    <span>{isRTL ? 'دخول' : 'Sign In'}</span>
                  </span>
                </Link>
              )}

              {/* Mobile Menu Toggle */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2 rounded-xl text-[#0F2B6B] bg-[#EFF4FF] border border-[#DCE6F7] hover:border-[#D49B1A] transition-colors flex-shrink-0"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>

            </div>

          </div>
        </div>

        {/* ── Mobile Menu Dropdown ── */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-white border-b border-[#DCE6F7] px-6 py-5 shadow-2xl font-arabic max-h-[85vh] overflow-y-auto"
            >
              <div className="flex flex-col gap-3">

                {/* ── Mobile User / Auth Card at top of Drawer ── */}
                {profile ? (
                  <div className="p-4 rounded-2xl bg-[#EFF4FF] border border-[#DCE6F7] mb-1 flex flex-col gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#0F2B6B] text-[#F5B841] font-bold flex items-center justify-center text-sm shadow-sm border border-[#D49B1A]/50 flex-shrink-0">
                        {(profile.full_name || profile.email || 'U')[0].toUpperCase()}
                      </div>
                      <div className="flex-1 min-w-0 text-right">
                        <p className="font-bold text-sm text-[#0F2B6B] truncate">
                          {profile.full_name || (isRTL ? 'مرحباً بك' : 'Welcome')}
                        </p>
                        <p className="text-xs text-[#526582] truncate">{profile.email}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {isAdmin && (
                        <Link href="/admin">
                          <span
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold bg-[#0F2B6B] text-white cursor-pointer"
                          >
                            <LayoutDashboard size={14} className="text-[#F5B841]" />
                            <span>{isRTL ? 'لوحة التحكم' : 'Admin'}</span>
                          </span>
                        </Link>
                      )}
                      <Link href="/my-library" className={isAdmin ? '' : 'col-span-2'}>
                        <span
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold bg-white text-[#0F2B6B] border border-[#DCE6F7] hover:border-[#D49B1A] cursor-pointer"
                        >
                          <BookOpen size={14} className="text-[#1D4ED8]" />
                          <span>{isRTL ? 'مكتبتي الرقمية' : 'My Ebooks'}</span>
                        </span>
                      </Link>
                      <Link href="/my-orders" className="col-span-2">
                        <span
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-bold bg-white text-[#0F2B6B] border border-[#DCE6F7] hover:border-[#D49B1A] cursor-pointer"
                        >
                          <User size={14} className="text-[#C68E17]" />
                          <span>{isRTL ? 'طلباتي' : 'My Orders'}</span>
                        </span>
                      </Link>
                    </div>

                    <button
                      onClick={() => {
                        signOut();
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold text-red-600 bg-red-50 hover:bg-red-100 border border-red-200 transition-colors"
                    >
                      <LogOut size={14} />
                      <span>{isRTL ? 'تسجيل الخروج' : 'Sign Out'}</span>
                    </button>
                  </div>
                ) : (
                  <div className="p-4 rounded-2xl bg-[#EFF4FF] border border-[#DCE6F7] mb-1 flex flex-col gap-2.5">
                    <p className="text-xs text-[#526582] text-center font-medium">
                      {isRTL ? 'سجّل الدخول للوصول إلى طلباتك وإصداراتك' : 'Sign in to access your orders and library'}
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      <Link href="/auth">
                        <span
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full text-xs font-bold bg-[#0F2B6B] text-white shadow-sm hover:bg-[#173D8C] cursor-pointer"
                        >
                          <User size={13} className="text-[#F5B841]" />
                          <span>{isRTL ? 'تسجيل الدخول' : 'Sign In'}</span>
                        </span>
                      </Link>
                      <Link href="/auth">
                        <span
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center justify-center py-2.5 px-3 rounded-full text-xs font-bold bg-white text-[#0F2B6B] border border-[#D49B1A]/70 hover:bg-[#F8FAFF] cursor-pointer"
                        >
                          <span>{isRTL ? 'إنشاء حساب' : 'Register'}</span>
                        </span>
                      </Link>
                    </div>
                  </div>
                )}

                {/* ── Navigation Links ── */}
                {navLinks.map((link) => (
                  <Link key={link.label} href={link.href}>
                    <span
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`block py-2.5 text-base font-bold border-b border-[#DCE6F7] ${
                        location === link.href ? 'text-[#0F2B6B]' : 'text-[#526582]'
                      }`}
                    >
                      {link.label}
                    </span>
                  </Link>
                ))}

                <div className="pt-3 flex flex-col gap-2.5">
                  <Link href="/store">
                    <span
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-bold bg-[#0F2B6B] text-white"
                    >
                      <Compass size={16} className="text-[#F5B841]" />
                      <span>{isRTL ? 'تصفح جميع الكتب' : 'Explore Books'}</span>
                    </span>
                  </Link>
                  <button
                    onClick={() => {
                      toggleLanguage();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full py-2.5 rounded-full border border-[#DCE6F7] text-sm font-bold text-[#0F2B6B] bg-[#EFF4FF]"
                  >
                    {isRTL ? 'English Version' : 'النسخة العربية'}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
}
