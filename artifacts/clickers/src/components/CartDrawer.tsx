import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, ShoppingBag, ArrowLeft, ArrowRight, Minus, Plus, BookOpen, Tablet, Layers } from 'lucide-react';
import { Link } from 'wouter';
import { useCart, getCartKey, type CartItemFormat } from '@/contexts/CartContext';
import { useLanguage } from '@/i18n/LanguageContext';

function FormatBadge({ format, isRTL }: { format: CartItemFormat; isRTL: boolean }) {
  if (format === 'ebook') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#1D4ED8]/25 text-[#93C5FD] border border-[#3B82F6]/35">
        <Tablet size={10} />
        <span>{isRTL ? 'نسخة إلكترونية' : 'Ebook Edition'}</span>
      </span>
    );
  }
  if (format === 'both') {
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FEF3C7] text-[#C68E17] border border-[#D49B1A]/45">
        <Layers size={10} />
        <span>{isRTL ? 'ورقي + إلكتروني' : 'Physical + Ebook'}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#EFF4FF] text-[#0F2B6B] border border-[#DCE6F7]">
      <BookOpen size={10} />
      <span>{isRTL ? 'نسخة ورقية' : 'Physical Book'}</span>
    </span>
  );
}

export function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, totalPrice, totalItems } = useCart();
  const { isRTL, t } = useLanguage();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-[#040A18]/70 backdrop-blur-sm z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />

          {/* Drawer */}
          <motion.div
            className={`fixed top-0 ${isRTL ? 'left-0' : 'right-0'} h-full w-full max-w-md bg-white/95 backdrop-blur-2xl border-${isRTL ? 'r' : 'l'} border-[#DCE6F7] shadow-2xl z-50 flex flex-col font-arabic text-[#1E293B]`}
            initial={{ x: isRTL ? '-100%' : '100%' }}
            animate={{ x: 0 }}
            exit={{ x: isRTL ? '-100%' : '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-[#F5B841]/25 bg-[#0E2046]/80">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#0F2B6B] text-[#F5B841] flex items-center justify-center shadow-sm">
                  <ShoppingBag size={18} />
                </div>
                <h2 className="font-extrabold text-[#0F2B6B] text-lg">
                  {isRTL ? 'سلة المقتنيات' : 'Your Book Cart'}
                </h2>
                {totalItems > 0 && (
                  <span className="w-5 h-5 bg-[#F5B841] text-[#0B2154] rounded-full flex items-center justify-center text-xs font-bold">
                    {totalItems}
                  </span>
                )}
              </div>
              <button
                onClick={closeCart}
                className="w-9 h-9 rounded-full border border-[#DCE6F7] flex items-center justify-center text-[#526582] hover:text-[#0F2B6B] hover:border-[#D49B1A] transition-colors"
                aria-label="Close cart"
              >
                <X size={18} />
              </button>
            </div>

            {/* Items List */}
            <div className="flex-1 overflow-y-auto p-6 bg-transparent">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center p-6">
                  <div className="w-16 h-16 bg-[#EFF4FF] rounded-full flex items-center justify-center mb-4 text-[#D49B1A] border border-[#DCE6F7]">
                    <ShoppingBag size={28} />
                  </div>
                  <p className="text-[#0F2B6B] font-bold text-base mb-1">
                    {isRTL ? 'سلتك فارغة حالياً' : 'Your cart is empty'}
                  </p>
                  <p className="text-[#526582] text-xs max-w-xs mb-6">
                    {isRTL ? 'اختر من إصدارات دار المشرق العربي المميزة لتضيفها إلى سلتك.' : 'Discover our curated editions to add to your library.'}
                  </p>
                  <Link href="/store">
                    <button
                      onClick={closeCart}
                      className="px-6 py-3 bg-[#0F2B6B] text-white font-bold rounded-full hover:bg-[#173D8C] text-xs transition-all shadow-sm"
                    >
                      {isRTL ? 'تصفح الإصدارات' : 'Explore Books'}
                    </button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item, i) => (
                    <motion.div
                      key={getCartKey(item.bookId, item.format)}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.04 }}
                      exit={{ opacity: 0, x: -30 }}
                      className="bg-[#0E2046]/90 rounded-2xl p-4 border border-[#F5B841]/25 shadow-sm"
                    >
                      <div className="flex gap-4">
                        <img
                          src={item.coverUrl}
                          alt={item.title}
                          className="w-16 h-20 object-cover rounded-xl flex-shrink-0 shadow-sm bg-[#EFF4FF]"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-[#0F2B6B] text-sm line-clamp-2 mb-1">
                            {item.title}
                          </h4>
                          <div className="mb-2">
                            <FormatBadge format={item.format} isRTL={isRTL} />
                          </div>
                          <p className="text-xs font-black text-[#C68E17] mb-3">
                            {item.price} <span className="text-[#526582]">{t.common.currency}</span>
                          </p>

                          <div className="flex items-center justify-between">
                            {item.format === 'ebook' ? (
                              <span className="text-[11px] font-bold text-[#0F2B6B] bg-[#EFF4FF] px-3 py-1 rounded-full">
                                {isRTL ? 'ترخيص قراءة رقمي (نسخة واحدة)' : 'Digital license (1×)'}
                              </span>
                            ) : (
                              <div className="flex items-center gap-1.5 bg-[#EFF4FF] rounded-full p-1 border border-[#DCE6F7]">
                                <button
                                  onClick={() => updateQuantity(item.bookId, item.quantity - 1, item.format)}
                                  className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white text-[#0F2B6B] transition-all"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus size={12} />
                                </button>
                                <span className="text-[#0F2B6B] font-bold text-xs w-5 text-center select-none">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.bookId, item.quantity + 1, item.format)}
                                  className="w-7 h-7 flex items-center justify-center rounded-full hover:bg-white text-[#0F2B6B] transition-all"
                                  aria-label="Increase quantity"
                                >
                                  <Plus size={12} />
                                </button>
                              </div>
                            )}

                            <button
                              onClick={() => removeItem(item.bookId, item.format)}
                              className="text-red-400 hover:text-red-300 p-1.5 rounded-lg transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="p-6 border-t border-[#F5B841]/25 bg-[#0E2046]/90">
                <div className="flex items-center justify-between mb-5">
                  <span className="text-[#526582] font-bold text-xs">
                    {isRTL ? 'إجمالي المشتريات' : 'Order Total'}
                  </span>
                  <span className="text-[#0F2B6B] font-extrabold text-2xl">
                    {totalPrice.toFixed(2)}{' '}
                    <span className="text-sm font-bold text-[#526582]">{t.common.currency}</span>
                  </span>
                </div>
                <Link href="/checkout">
                  <motion.button
                    onClick={closeCart}
                    className="w-full py-4 bg-gradient-to-r from-[#0F2B6B] to-[#173D8C] text-white font-bold rounded-full shadow-lg hover:from-[#173D8C] hover:to-[#0F2B6B] border border-[#D49B1A]/45 transition-all flex items-center justify-center gap-2 text-sm"
                    whileTap={{ scale: 0.98 }}
                  >
                    <span>{isRTL ? 'متابعة الشراء وإتمام الطلب' : 'Proceed to Checkout'}</span>
                    {isRTL ? <ArrowLeft size={16} className="text-[#F5B841]" /> : <ArrowRight size={16} className="text-[#F5B841]" />}
                  </motion.button>
                </Link>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
