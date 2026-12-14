import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'wouter';
import { ShoppingBag, CheckCircle, CreditCard, ArrowRight, AlertCircle, Copy, Check, Tablet, BookOpen, Layers } from 'lucide-react';
import { useCart, getCartKey } from '@/contexts/CartContext';
import { useAuth } from '@/contexts/useAuth';
import { useCreateOrder } from '@/services/supabase.hooks';
import { useLanguage } from '@/i18n/LanguageContext';
import { useToast } from '@/hooks/use-toast';

type Step = 'cart' | 'details' | 'confirmation';

export function CheckoutPage() {
  const { items, totalPrice, totalItems, hasPhysicalItems, hasEbookItems, clear } = useCart();
  const { profile } = useAuth();
  const { isRTL, t } = useLanguage();
  const { toast } = useToast();
  const createOrder = useCreateOrder();
  const [, navigate] = useLocation();

  const [step, setStep] = useState<Step>('cart');
  const paymentMethod = 'instapay' as const;
  const [transactionId, setTransactionId] = useState('');
  const [copied, setCopied] = useState(false);
  const [orderId, setOrderId] = useState<string | null>(null);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [confirmedHadEbook, setConfirmedHadEbook] = useState(false);
  const [formData, setFormData] = useState({ name: profile?.full_name || '', phone: profile?.phone || '', address: '', notes: '' });

  const formatLabel = (fmt: string) => {
    if (fmt === 'ebook') return isRTL ? 'كتاب إلكتروني (قراءة داخل الموقع)' : 'Digital Ebook Edition';
    if (fmt === 'both') return isRTL ? 'النسخة الورقية + الإلكترونية' : 'Physical + Ebook Bundle';
    return isRTL ? 'نسخة ورقية فاخرة' : 'Hardcover / Physical';
  };

  const handlePlaceOrder = async () => {
    if (!profile) { navigate('/auth'); return; }
    setOrderError(null);
    try {
      const hadEbook = hasEbookItems;
      const order = await createOrder.mutateAsync({
        userId: profile.id,
        items: items.map((i) => ({ bookId: i.bookId, format: i.format, quantity: i.quantity })),
        paymentMethod,
        shippingAddress: hasPhysicalItems ? formData.address : '',
        phone: formData.phone.trim(),
        notes: formData.notes,
        transactionId: transactionId.trim() || undefined,
      });
      setOrderId(order.id as string);
      setConfirmedHadEbook(hadEbook);
      clear();
      setStep('confirmation');
      toast({
        title: isRTL ? 'تم إرسال طلبك بنجاح!' : 'Order placed successfully!',
        description: hadEbook
          ? isRTL
            ? 'سيتم تفعيل الكتاب الإلكتروني في مكتبتك الرقمية فور مراجعة التحويل.'
            : 'Your ebook access will unlock in My Library once payment is verified.'
          : undefined,
      });
    } catch (err: any) {
      const msg = err?.message || (isRTL ? 'تعذر إرسال الطلب، يرجى المحاولة مرة أخرى' : 'Failed to place order');
      setOrderError(msg);
      toast({ title: msg, variant: 'destructive' });
    }
  };

  const steps = [
    { key: 'cart', label: isRTL ? 'مراجعة السلة' : 'Review Cart', num: 1 },
    { key: 'details', label: isRTL ? 'تفاصيل الطلب' : 'Order Details', num: 2 },
    { key: 'confirmation', label: isRTL ? 'التأكيد' : 'Confirmation', num: 3 },
  ] as const;

  return (
    <div className="min-h-screen pt-24 sm:pt-32 pb-20 sm:pb-32 bg-transparent">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Progress Steps */}
        {step !== 'confirmation' && (
          <div className={`flex items-center justify-center gap-2.5 sm:gap-4 mb-10 sm:mb-16 ${isRTL ? 'flex-row-reverse' : ''}`}>
            {steps.filter((s) => s.key !== 'confirmation').map((s, i, arr) => {
              const isCurrent = step === s.key;
              const isPassed = steps.findIndex((x) => x.key === step) > i;
              return (
                <div key={s.key} className={`flex items-center gap-2 sm:gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                  <div className={`flex items-center gap-2 sm:gap-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm transition-all flex-shrink-0"
                      style={{
                        background: isCurrent ? '#0F2B6B' : isPassed ? '#1D4ED8' : '#EFF4FF',
                        color: isCurrent ? '#FFFFFF' : isPassed ? '#FFFFFF' : '#526582',
                        border: `1px solid ${isCurrent ? '#0F2B6B' : isPassed ? '#3B82F6' : '#DCE6F7'}`,
                      }}
                    >
                      {isPassed ? '✓' : s.num}
                    </div>
                    <span
                      className="font-bold text-xs sm:text-sm font-arabic whitespace-nowrap"
                      style={{ color: isCurrent ? '#0F2B6B' : '#526582' }}
                    >
                      {s.label}
                    </span>
                  </div>
                  {i < arr.length - 1 && <div className="h-px w-6 sm:w-12" style={{ background: 'rgba(245, 184, 65, 0.3)' }} />}
                </div>
              );
            })}
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* Step 1: Cart Review */}
          {step === 'cart' && (
            <motion.div key="cart" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
              <div className="text-center mb-10">
                <span className="font-bold uppercase tracking-[0.3em] text-xs font-arabic" style={{ color: '#F5B841' }}>
                  {isRTL ? 'خطوة الشراء' : 'Checkout'}
                </span>
                <h1 className="text-2xl sm:text-4xl font-black mt-2 font-arabic" style={{ color: '#0F2B6B' }}>
                  {isRTL ? 'مراجعة طلبك' : 'Review Your Order'}
                </h1>
              </div>

              {items.length === 0 ? (
                <div className="text-center py-20 px-6 rounded-3xl backdrop-blur-xl" style={{ background: 'rgba(255, 255, 255, 0.96)', border: '1px solid #DCE6F7' }}>
                  <ShoppingBag size={56} className="mx-auto mb-4" style={{ color: '#F5B841' }} />
                  <p className="font-bold text-xl mb-6 font-arabic" style={{ color: '#0F2B6B' }}>
                    {isRTL ? 'سلة المشتريات فارغة' : 'Your cart is empty'}
                  </p>
                  <Link href="/store">
                    <button
                      className="px-8 py-3.5 rounded-full font-bold transition-all shadow-md font-arabic"
                      style={{ background: '#0F2B6B', color: '#FFFFFF' }}
                    >
                      {isRTL ? 'تصفح إصداراتنا' : 'Browse Books'}
                    </button>
                  </Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  <div className="lg:col-span-2 space-y-4">
                    {items.map((item) => (
                      <div
                        key={getCartKey(item.bookId, item.format)}
                        className={`flex gap-5 p-5 rounded-2xl transition-all backdrop-blur-xl ${isRTL ? 'flex-row-reverse' : ''}`}
                        style={{
                          background: 'rgba(255, 255, 255, 0.96)',
                          border: '1px solid #DCE6F7',
                          boxShadow: '0 8px 24px rgba(15, 43, 107, 0.08)',
                        }}
                      >
                        <img
                          src={item.coverUrl}
                          alt={item.title}
                          className="w-20 h-28 object-cover rounded-xl shadow-sm flex-shrink-0"
                          style={{ border: '1px solid #DCE6F7' }}
                        />
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <h3 className={`font-bold text-lg mb-1 font-arabic ${isRTL ? 'text-right' : ''}`} style={{ color: '#0F2B6B' }}>
                              {item.title}
                            </h3>
                            <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold font-arabic ${
                              item.format === 'ebook' ? 'bg-[#EFF4FF] text-[#1D4ED8]' : item.format === 'both' ? 'bg-[#FEF3C7] text-[#C68E17]' : 'bg-[#EFF4FF] text-[#0F2B6B]'
                            }`}>
                              {item.format === 'ebook' ? <Tablet size={12} /> : item.format === 'both' ? <Layers size={12} /> : <BookOpen size={12} />}
                              <span>{formatLabel(item.format)}</span>
                            </div>
                          </div>
                          <div className={`flex items-center justify-between mt-3 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <span className="font-black text-lg" style={{ color: '#C68E17' }}>
                              {(item.price * item.quantity).toFixed(2)} <span className="text-xs font-normal" style={{ color: '#526582' }}>{t.common.currency}</span>
                            </span>
                            <span className="text-sm font-bold px-3 py-1 rounded-full" style={{ background: '#EFF4FF', color: '#0F2B6B' }}>
                              × {item.quantity}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Order Summary */}
                  <div
                    className="p-7 rounded-3xl h-fit sticky top-32 backdrop-blur-xl"
                    style={{
                      background: 'rgba(255, 255, 255, 0.98)',
                      border: '1px solid #DCE6F7',
                      boxShadow: '0 14px 36px rgba(15, 43, 107, 0.12)',
                    }}
                  >
                    <h3 className={`text-lg font-black mb-6 font-arabic ${isRTL ? 'text-right' : ''}`} style={{ color: '#C68E17' }}>
                      {isRTL ? 'ملخص الطلب' : 'Order Summary'}
                    </h3>
                    <div className="space-y-4 mb-6">
                      <div className={`flex justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span className="font-bold text-sm font-arabic" style={{ color: '#526582' }}>
                          {isRTL ? `${totalItems} عنصر` : `${totalItems} item(s)`}
                        </span>
                        <span className="font-bold text-sm" style={{ color: '#0F2B6B' }}>
                          {totalPrice.toFixed(2)} {t.common.currency}
                        </span>
                      </div>
                      <div className={`flex justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span className="font-bold text-sm font-arabic" style={{ color: '#526582' }}>
                          {isRTL ? 'التسليم والشحن' : 'Delivery'}
                        </span>
                        <span className="font-bold text-sm font-arabic" style={{ color: '#C68E17' }}>
                          {hasPhysicalItems
                            ? (isRTL ? 'شحن مميز مجاني' : 'Free Express')
                            : (isRTL ? 'تفعيل رقمي فوري' : 'Instant Digital')}
                        </span>
                      </div>
                      <div className="h-px" style={{ background: 'rgba(245, 184, 65, 0.25)' }} />
                      <div className={`flex justify-between items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span className="font-black font-arabic text-base" style={{ color: '#0F2B6B' }}>
                          {isRTL ? 'الإجمالي' : 'Total'}
                        </span>
                        <span className="font-black text-2xl" style={{ color: '#C68E17' }}>
                          {totalPrice.toFixed(2)} <span className="text-sm font-normal" style={{ color: '#526582' }}>{t.common.currency}</span>
                        </span>
                      </div>
                    </div>
                    <motion.button
                      onClick={() => setStep('details')}
                      className={`w-full py-4 font-bold rounded-full transition-all flex items-center justify-center gap-3 font-arabic ${isRTL ? 'flex-row-reverse' : ''}`}
                      style={{
                        background: 'linear-gradient(135deg, #0F2B6B, #173D8C)',
                        color: '#FFFFFF',
                        boxShadow: '0 8px 24px rgba(15, 43, 107, 0.25)',
                      }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span>{isRTL ? 'متابعة إلى إتمام الطلب' : 'Continue to Checkout'}</span>
                      <ArrowRight size={18} className={isRTL ? 'rotate-180' : ''} />
                    </motion.button>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {/* Step 2: Details & Payment */}
          {step === 'details' && (
            <motion.div key="details" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <div className="text-center mb-10">
                <span className="font-bold uppercase tracking-[0.3em] text-xs font-arabic" style={{ color: '#F5B841' }}>
                  {hasPhysicalItems ? (isRTL ? 'بيانات الشحن والدفع' : 'Shipping & Payment') : (isRTL ? 'تفعيل النسخة الإلكترونية والدفع' : 'Digital Fulfillment & Payment')}
                </span>
                <h1 className="text-2xl sm:text-4xl font-black mt-2 font-arabic" style={{ color: '#0F2B6B' }}>
                  {isRTL ? 'إتمام تفاصيل الطلب' : 'Order Details'}
                </h1>
              </div>

              {!profile && (
                <div
                  className={`flex items-start gap-3 p-5 rounded-2xl mb-8 backdrop-blur-xl ${isRTL ? 'flex-row-reverse text-right' : ''}`}
                  style={{ background: 'rgba(255, 255, 255, 0.98)', border: '1px solid #F5B841' }}
                >
                  <AlertCircle className="flex-shrink-0 mt-0.5" size={20} style={{ color: '#F5B841' }} />
                  <div>
                    <p className="font-bold font-arabic text-sm" style={{ color: '#0F2B6B' }}>
                      {isRTL ? 'يُرجى تسجيل الدخول أو إنشاء حساب لربط طلبك ومكتبتك الرقمية بحسابك' : 'Please sign in to link this order and ebooks to your account'}
                    </p>
                    <Link href="/auth">
                      <span className="font-black text-sm underline cursor-pointer font-arabic" style={{ color: '#C68E17' }}>
                        {isRTL ? 'تسجيل الدخول الآن' : 'Sign in now'}
                      </span>
                    </Link>
                  </div>
                </div>
              )}

              {orderError && (
                <div className="flex items-center gap-3 p-4 rounded-2xl mb-6 bg-red-500/15 border border-red-400/35 text-red-200 font-arabic text-sm font-bold">
                  <AlertCircle size={18} />
                  <span>{orderError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                  {/* Shipping / Account Form */}
                  <div
                    className="p-8 rounded-3xl backdrop-blur-xl"
                    style={{
                      background: 'rgba(255, 255, 255, 0.96)',
                      border: '1px solid #DCE6F7',
                      boxShadow: '0 10px 30px rgba(15, 43, 107, 0.08)',
                    }}
                  >
                    <h3 className={`text-lg font-bold font-arabic mb-6 pb-3 border-b ${isRTL ? 'text-right' : ''}`} style={{ color: '#C68E17', borderColor: '#DCE6F7' }}>
                      {hasPhysicalItems
                        ? (isRTL ? 'بيانات المستلم وعنوان التوصيل' : 'Recipient & Shipping Details')
                        : (isRTL ? 'بيانات الحساب للتفعيل الرقمي' : 'Account Details for Digital Access')}
                    </h3>

                    {hasEbookItems && (
                      <div className="mb-5 p-4 rounded-2xl bg-[#1D4ED8]/20 border border-[#3B82F6]/35 flex items-center gap-3">
                        <Tablet size={20} className="text-[#93C5FD] flex-shrink-0" />
                        <p className="text-xs font-bold text-[#1E293B] font-arabic leading-relaxed">
                          {hasPhysicalItems
                            ? (isRTL
                                ? 'طلب مختلط: سيتم شحن النسخ الورقية إلى عنوانك، بينما تفتح الكتب الإلكترونية في "مكتبتي الرقمية" فور تأكيد التحويل.'
                                : 'Mixed order: Physical copies will be shipped to your address, while ebooks unlock in My Library once payment is verified.')
                            : (isRTL
                                ? 'طلب رقمي بالكامل: لا يتطلب شحن أو عنوان توصيل. ستظهر كتبك الإلكترونية في "مكتبتي الرقمية" فور التحقق من التحويل.'
                                : 'Digital-only order: No shipping address needed. Your ebooks will unlock in My Library upon payment verification.')}
                        </p>
                      </div>
                    )}

                    <div className="space-y-5">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                          <label className={`block text-xs font-bold font-arabic mb-2 ${isRTL ? 'text-right' : ''}`} style={{ color: '#0F2B6B' }}>
                            {isRTL ? 'الاسم بالكامل' : 'Full Name'} <span style={{ color: '#F5B841' }}>*</span>
                          </label>
                          <input
                            required
                            value={formData.name}
                            onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                            dir={isRTL ? 'rtl' : 'ltr'}
                            placeholder={isRTL ? 'مثال: أحمد عبد الله' : 'e.g. John Doe'}
                            className="w-full px-4 py-3.5 rounded-xl font-bold font-arabic text-sm transition-all focus:outline-none"
                            style={{ background: '#EFF4FF', border: '1px solid #DCE6F7', color: '#0F2B6B' }}
                          />
                        </div>
                        <div>
                          <label className={`block text-xs font-bold font-arabic mb-2 ${isRTL ? 'text-right' : ''}`} style={{ color: '#0F2B6B' }}>
                            {isRTL ? 'رقم الهاتف للتواصل' : 'Phone Number'} <span style={{ color: '#F5B841' }}>*</span>
                          </label>
                          <input
                            required
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
                            dir="ltr"
                            className="w-full px-4 py-3.5 rounded-xl font-bold text-sm transition-all focus:outline-none text-left"
                            style={{ background: '#EFF4FF', border: '1px solid #DCE6F7', color: '#0F2B6B' }}
                            placeholder="+20 ..."
                          />
                        </div>
                      </div>

                      {hasPhysicalItems && (
                        <div>
                          <label className={`block text-xs font-bold font-arabic mb-2 ${isRTL ? 'text-right' : ''}`} style={{ color: '#0F2B6B' }}>
                            {isRTL ? 'عنوان التوصيل التفصيلي' : 'Shipping Address'} <span style={{ color: '#F5B841' }}>*</span>
                          </label>
                          <textarea
                            required
                            value={formData.address}
                            onChange={(e) => setFormData((p) => ({ ...p, address: e.target.value }))}
                            rows={3}
                            dir={isRTL ? 'rtl' : 'ltr'}
                            className="w-full px-4 py-3.5 rounded-xl font-bold font-arabic text-sm transition-all focus:outline-none resize-none"
                            style={{ background: '#EFF4FF', border: '1px solid #DCE6F7', color: '#0F2B6B' }}
                            placeholder={isRTL ? 'المدينة، الحي، اسم الشارع، رقم البناية...' : 'City, district, street, building...'}
                          />
                        </div>
                      )}

                      <div>
                        <label className={`block text-xs font-bold font-arabic mb-2 ${isRTL ? 'text-right' : ''}`} style={{ color: '#526582' }}>
                          {isRTL ? 'ملاحظات إضافية (اختياري)' : 'Additional Notes (Optional)'}
                        </label>
                        <textarea
                          value={formData.notes}
                          onChange={(e) => setFormData((p) => ({ ...p, notes: e.target.value }))}
                          rows={2}
                          dir={isRTL ? 'rtl' : 'ltr'}
                          className="w-full px-4 py-3 rounded-xl font-arabic text-sm transition-all focus:outline-none resize-none"
                          style={{ background: '#EFF4FF', border: '1px solid #DCE6F7', color: '#0F2B6B' }}
                          placeholder={isRTL ? 'أي ملاحظات إضافية...' : 'Any special instructions...'}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Payment Method Section */}
                  <div
                    className="p-8 rounded-3xl backdrop-blur-xl"
                    style={{
                      background: 'rgba(255, 255, 255, 0.96)',
                      border: '1px solid #DCE6F7',
                      boxShadow: '0 10px 30px rgba(15, 43, 107, 0.08)',
                    }}
                  >
                    <h3 className={`text-lg font-bold font-arabic mb-6 pb-3 border-b ${isRTL ? 'text-right' : ''}`} style={{ color: '#C68E17', borderColor: '#DCE6F7' }}>
                      {isRTL ? 'طريقة الدفع المعتمدة' : 'Select Payment Method'}
                    </h3>

                    <div className="space-y-4">
                      {/* Method: InstaPay Only */}
                      <div
                        className={`p-5 rounded-2xl flex items-center justify-between border-2 transition-all ${isRTL ? 'flex-row-reverse' : ''}`}
                        style={{
                          borderColor: '#0F2B6B',
                          background: '#EFF4FF',
                        }}
                      >
                        <div className={`flex items-center gap-3.5 ${isRTL ? 'flex-row-reverse' : ''}`}>
                          <div className="w-5 h-5 rounded-full border-2 flex items-center justify-center" style={{ borderColor: '#0F2B6B' }}>
                            <div className="w-2.5 h-2.5 rounded-full" style={{ background: '#0F2B6B' }} />
                          </div>
                          <div className={isRTL ? 'text-right' : ''}>
                            <div className="flex items-center gap-2">
                              <p className="font-bold text-base font-arabic" style={{ color: '#0F2B6B' }}>
                                {isRTL ? 'إنستاباي (InstaPay)' : 'InstaPay'}
                              </p>
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#FEF3C7] text-[#C68E17]">
                                {isRTL ? 'تحويل فوري' : 'Instant'}
                              </span>
                            </div>
                            <p className="text-xs font-arabic text-[#526582] mt-0.5">
                              {isRTL ? 'تحويل فوري ومجاني عبر تطبيق إنستاباي' : 'Direct instant transfer via InstaPay app'}
                            </p>
                          </div>
                        </div>
                        <CreditCard size={22} style={{ color: '#0F2B6B' }} />
                      </div>

                      {/* Active Method Payment Steps */}
                      {(() => {
                        const activeNumber = '01226872906';
                        const activeLabel = isRTL
                          ? 'حساب إنستاباي دار المشرق العربي للنشر والتوزيع'
                          : 'Dar Al-Mashreq Al-Arabi InstaPay Account';

                        return (
                          <div className={`p-6 rounded-2xl ${isRTL ? 'text-right' : ''}`} style={{ background: '#F8FAFF', border: '1px solid #DCE6F7' }}>
                            <p className="text-xs font-bold font-arabic uppercase tracking-wider mb-3 flex items-center gap-2" style={{ color: '#C68E17' }}>
                              <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-black" style={{ background: '#0F2B6B', color: '#FFFFFF' }}>1</span>
                              {isRTL ? 'حوّل المبلغ الإجمالي إلى حساب إنستاباي التالي:' : 'Transfer the total amount to this InstaPay number:'}
                            </p>
                            <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl ${isRTL ? 'sm:flex-row-reverse' : ''}`} style={{ background: '#EFF4FF', border: '1px solid #DCE6F7' }}>
                              <div className="min-w-0">
                                <p className="font-mono font-black text-xl sm:text-2xl tracking-wider break-all" style={{ color: '#C68E17' }}>{activeNumber}</p>
                                <p className="text-xs font-arabic font-bold text-[#526582] mt-0.5">{activeLabel}</p>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  navigator.clipboard.writeText(activeNumber);
                                  setCopied(true);
                                  setTimeout(() => setCopied(false), 2000);
                                }}
                                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-bold font-arabic transition-all w-full sm:w-auto flex-shrink-0"
                                style={{
                                  background: copied ? '#0F2B6B' : '#FFFFFF',
                                  color: copied ? '#FFFFFF' : '#0F2B6B',
                                  border: '1px solid #DCE6F7',
                                }}
                              >
                                {copied ? <Check size={14} /> : <Copy size={14} />}
                                <span>{copied ? (isRTL ? 'تم النسخ!' : 'Copied!') : (isRTL ? 'نسخ الرقم' : 'Copy')}</span>
                              </button>
                            </div>

                            <div className="mt-5">
                              <label className="block text-xs font-bold font-arabic mb-2 flex items-center gap-2" style={{ color: '#0F2B6B' }}>
                                <span className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-black" style={{ background: '#0F2B6B', color: '#FFFFFF' }}>2</span>
                                {isRTL ? 'أدخل الرقم المرجعي للتحويل (Reference No) من تطبيق إنستاباي' : 'Enter InstaPay Reference Number'}{' '}
                                <span style={{ color: '#F5B841' }}>*</span>
                              </label>
                              <input
                                required
                                value={transactionId}
                                onChange={(e) => setTransactionId(e.target.value)}
                                dir="ltr"
                                className="w-full px-4 py-3.5 rounded-xl font-bold text-sm transition-all focus:outline-none text-left"
                                style={{ background: '#EFF4FF', border: '1px solid #DCE6F7', color: '#0F2B6B' }}
                                placeholder={isRTL ? 'مثال: 948271038' : 'e.g. 948271038'}
                              />
                              <p className="text-xs mt-2 font-arabic" style={{ color: '#526582' }}>
                                {isRTL ? 'ستجد الرقم المرجعي بعد إتمام التحويل في تطبيق إنستاباي.' : 'You will find the reference number on your InstaPay receipt.'}
                              </p>
                            </div>
                          </div>
                        );
                      })()}
                    </div>
                  </div>
                </div>

                {/* Right Side Order Summary */}
                <div
                  className="p-7 rounded-3xl h-fit sticky top-32 backdrop-blur-xl"
                  style={{
                    background: 'rgba(255, 255, 255, 0.98)',
                    border: '1px solid #DCE6F7',
                    boxShadow: '0 14px 36px rgba(15, 43, 107, 0.12)',
                  }}
                >
                  <h3 className={`text-lg font-black mb-6 font-arabic ${isRTL ? 'text-right' : ''}`} style={{ color: '#C68E17' }}>
                    {isRTL ? 'ملخص الحساب' : 'Payment Summary'}
                  </h3>
                  <div className="space-y-3 mb-6">
                    {items.map((item) => (
                      <div key={getCartKey(item.bookId, item.format)} className={`flex justify-between items-center text-sm ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span className={`truncate flex-1 font-arabic ${isRTL ? 'text-right' : ''}`} style={{ color: '#526582' }}>
                          {item.title} ({item.format === 'ebook' ? (isRTL ? 'رقمي' : 'Ebook') : item.format === 'both' ? (isRTL ? 'ورقي+رقمي' : 'Bundle') : (isRTL ? 'ورقي' : 'Physical')}) × {item.quantity}
                        </span>
                        <span className="font-bold ml-3" style={{ color: '#0F2B6B' }}>
                          {(item.price * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    ))}
                    <div className="h-px pt-2" style={{ background: 'rgba(245, 184, 65, 0.25)' }} />
                    <div className={`flex justify-between items-center pt-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                      <span className="font-black font-arabic text-base" style={{ color: '#0F2B6B' }}>
                        {isRTL ? 'المجموع المستحق' : 'Amount Due'}
                      </span>
                      <span className="font-black text-2xl" style={{ color: '#C68E17' }}>
                        {totalPrice.toFixed(2)} <span className="text-sm font-normal" style={{ color: '#526582' }}>{t.common.currency}</span>
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {(() => {
                      const isPaymentIncomplete = !transactionId.trim();
                      const missingAddress = hasPhysicalItems && !formData.address.trim();
                      const isDisabled = !profile || createOrder.isPending || missingAddress || !formData.phone.trim() || isPaymentIncomplete;

                      return (
                        <motion.button
                          onClick={handlePlaceOrder}
                          disabled={isDisabled}
                          className={`w-full py-4 font-bold rounded-full transition-all flex items-center justify-center gap-3 font-arabic ${isRTL ? 'flex-row-reverse' : ''}`}
                          style={{
                            background: isDisabled ? '#E2E8F0' : 'linear-gradient(135deg, #0F2B6B, #173D8C)',
                            color: isDisabled ? '#64748B' : '#FFFFFF',
                            cursor: isDisabled ? 'not-allowed' : 'pointer',
                            boxShadow: isDisabled ? 'none' : '0 8px 24px rgba(15, 43, 107, 0.25)',
                          }}
                          whileTap={isDisabled ? {} : { scale: 0.98 }}
                        >
                          {createOrder.isPending ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                          ) : (
                            <>
                              <span>{isRTL ? 'تأكيد وإرسال الطلب' : 'Place Order'}</span>
                              <ShoppingBag size={18} />
                            </>
                          )}
                        </motion.button>
                      );
                    })()}
                    <button
                      onClick={() => setStep('cart')}
                      className="w-full py-3 rounded-full font-bold font-arabic text-sm transition-all"
                      style={{ background: 'transparent', border: '1px solid #DCE6F7', color: '#526582' }}
                    >
                      {isRTL ? 'العودة لتعديل السلة' : 'Back to Cart'}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Step 3: Confirmation */}
          {step === 'confirmation' && (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16 px-6 max-w-lg mx-auto rounded-3xl backdrop-blur-xl"
              style={{
                background: 'rgba(255, 255, 255, 0.98)',
                border: '1px solid #DCE6F7',
                boxShadow: '0 24px 60px rgba(15, 43, 107, 0.14)',
              }}
            >
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
                style={{ background: 'rgba(212, 155, 26, 0.14)', color: '#D49B1A' }}
              >
                <CheckCircle size={44} />
              </div>
              <h1 className="text-3xl font-black mb-3 font-arabic" style={{ color: '#0F2B6B' }}>
                {isRTL ? 'تم استلام طلبكم بنجاح' : 'Order Received Successfully!'}
              </h1>
              <p className="text-base mb-4 font-arabic leading-relaxed" style={{ color: '#526582' }}>
                {confirmedHadEbook
                  ? isRTL
                    ? 'شكراً لثقتكم بدار المشرق العربي. فور مراجعة وتأكيد التحويل، سيتم تفعيل النسخة الإلكترونية في قسم "مكتبتي الرقمية" فوراً.'
                    : 'Thank you for choosing Dar Al-Mashreq Al-Arabi. As soon as your payment is verified, your ebooks will unlock in My Library.'
                  : isRTL
                    ? 'شكراً لثقتكم بدار المشرق العربي. سيقوم فريقنا بمراجعة تفاصيل التحويل والتواصل معكم لتسليم إصداراتكم.'
                    : 'Thank you for choosing Dar Al-Mashreq Al-Arabi. Our team will verify your transfer and arrange prompt delivery.'}
              </p>
              {orderId && (
                <div className="inline-block px-4 py-2 rounded-xl mb-8 font-mono text-xs font-bold" style={{ background: '#EFF4FF', color: '#C68E17' }}>
                  {isRTL ? `رقم الطلب: ${orderId.slice(0, 8).toUpperCase()}` : `Order #${orderId.slice(0, 8).toUpperCase()}`}
                </div>
              )}
              <div className={`flex flex-col sm:flex-row gap-3 justify-center ${isRTL ? 'sm:flex-row-reverse' : ''}`}>
                {confirmedHadEbook && (
                  <Link href="/my-library">
                    <button
                      className="w-full sm:w-auto px-6 py-3.5 rounded-full font-bold font-arabic transition-all"
                      style={{ background: '#0F2B6B', color: '#FFFFFF' }}
                    >
                      {isRTL ? 'مكتبتي الرقمية' : 'My Library'}
                    </button>
                  </Link>
                )}
                <Link href="/my-orders">
                  <button
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full font-bold font-arabic transition-all"
                    style={{ background: confirmedHadEbook ? '#EFF4FF' : '#0F2B6B', color: confirmedHadEbook ? '#0F2B6B' : '#FFFFFF', border: '1px solid #DCE6F7' }}
                  >
                    {isRTL ? 'متابعة حالة الطلب' : 'Track My Orders'}
                  </button>
                </Link>
                <Link href="/store">
                  <button
                    className="w-full sm:w-auto px-6 py-3.5 rounded-full font-bold font-arabic transition-all"
                    style={{ background: '#EFF4FF', color: '#0F2B6B', border: '1px solid #DCE6F7' }}
                  >
                    {isRTL ? 'تصفح المزيد من الكتب' : 'Continue Browsing'}
                  </button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
