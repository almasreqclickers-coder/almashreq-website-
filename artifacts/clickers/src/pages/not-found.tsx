import { Link } from 'wouter';
import { BookOpen, Home, ArrowRight } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center px-4 py-32 bg-transparent">
      <div
        className="max-w-md w-full text-center p-10 rounded-[3rem] backdrop-blur-xl"
        style={{
          background: 'rgba(255, 255, 255, 0.96)',
          border: '1px solid #DCE6F7',
          boxShadow: '0 24px 55px rgba(15, 43, 107, 0.12)'
        }}
      >
        <div
          className="w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-sm"
          style={{ background: '#EFF4FF', color: '#D49B1A', border: '1px solid rgba(212, 155, 26, 0.35)' }}
        >
          <BookOpen size={36} />
        </div>

        <span className="font-mono text-4xl font-black block mb-2" style={{ color: '#D49B1A' }}>
          404
        </span>

        <h1 className="text-2xl md:text-3xl font-black mb-3 font-arabic" style={{ color: '#0F2B6B' }}>
          الصفحة غير موجودة
        </h1>

        <p className="font-arabic text-sm leading-relaxed mb-8" style={{ color: '#526582' }}>
          يبدو أن هذه الصفحة قد ضلت طريقها في فهارس مكتبتنا، أو نُقلت إلى رفّ أدبي آخر.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/">
            <button
              className="w-full sm:w-auto px-6 py-3.5 rounded-full font-bold font-arabic text-sm transition-all flex items-center justify-center gap-2 shadow-md"
              style={{ background: '#0F2B6B', color: '#FFFFFF' }}
            >
              <Home size={16} />
              <span>الرئيسية</span>
            </button>
          </Link>

          <Link href="/store">
            <button
              className="w-full sm:w-auto px-6 py-3.5 rounded-full font-bold font-arabic text-sm transition-all flex items-center justify-center gap-2"
              style={{ background: '#EFF4FF', color: '#0F2B6B', border: '1px solid rgba(212, 155, 26, 0.45)' }}
            >
              <span>تصفح الكتب</span>
              <ArrowRight size={16} className="rotate-180" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
