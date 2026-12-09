interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-500 pt-4 pb-8 px-4 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="text-white hover:bg-white/20 rounded-full p-2 transition-all"
          >
            <span className="text-2xl">→</span>
          </button>
          <h2 className="text-white">المساعدة والدعم</h2>
        </div>
      </div>

      <div className="px-4 -mt-4 pb-24">
        {/* Quick Contact */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <span className="text-2xl">💬</span>
            </div>
            <div>
              <h3 className="text-gray-800 mb-1">تواصل معنا</h3>
              <p className="text-sm text-gray-600">نحن هنا لمساعدتك</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-green-500 hover:bg-green-600 text-white rounded-xl py-3 transition-all flex items-center justify-center gap-2">
              <span className="text-xl">📱</span>
              <span className="text-sm">واتساب</span>
            </button>
            <button className="bg-blue-500 hover:bg-blue-600 text-white rounded-xl py-3 transition-all flex items-center justify-center gap-2">
              <span className="text-xl">📧</span>
              <span className="text-sm">البريد</span>
            </button>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">معلومات التواصل</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
              <span className="text-2xl">📞</span>
              <div>
                <p className="text-sm text-gray-600">هاتف</p>
                <p className="text-gray-800">+966 50 123 4567</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">✉️</span>
              <div>
                <p className="text-sm text-gray-600">البريد الإلكتروني</p>
                <p className="text-gray-800">support@elamirjoudimportexport.shop</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <span className="text-2xl">🌐</span>
              <div>
                <p className="text-sm text-gray-600">الموقع الإلكتروني</p>
                <p className="text-gray-800">elamirjoudimportexport.shop</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">الأسئلة الشائعة</h3>
          <div className="space-y-4">
            <details className="group">
              <summary className="flex items-center justify-between cursor-pointer p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all">
                <span className="text-sm text-gray-800">كيف أطلب خدمة غسيل؟</span>
                <span className="text-gray-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="mt-2 p-3 text-sm text-gray-600 bg-cyan-50 rounded-xl">
                اضغط على "اطلب خدمة غسيل الآن" من الصفحة الرئيسية، اختر نوع الخدمة، املأ التفاصيل المطلوبة، وأكد الطلب.
              </div>
            </details>

            <details className="group">
              <summary className="flex items-center justify-between cursor-pointer p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all">
                <span className="text-sm text-gray-800">ما هي أوقات العمل؟</span>
                <span className="text-gray-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="mt-2 p-3 text-sm text-gray-600 bg-blue-50 rounded-xl">
                نعمل من السبت إلى الخميس من 8 صباحاً حتى 10 مساءً. خدمة الطوارئ متاحة 24/7.
              </div>
            </details>

            <details className="group">
              <summary className="flex items-center justify-between cursor-pointer p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all">
                <span className="text-sm text-gray-800">كيف يتم الدفع؟</span>
                <span className="text-gray-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="mt-2 p-3 text-sm text-gray-600 bg-cyan-50 rounded-xl">
                الدفع نقداً لفريق التنظيف بعد انتهاء العمل وتأكيد رضاك عن الخدمة.
              </div>
            </details>

            <details className="group">
              <summary className="flex items-center justify-between cursor-pointer p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all">
                <span className="text-sm text-gray-800">هل يوجد ضمان على الأعمال؟</span>
                <span className="text-gray-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="mt-2 p-3 text-sm text-gray-600 bg-blue-50 rounded-xl">
                نعم، جميع أعمالنا مضمونة لمدة 6 أشهر من تاريخ التنفيذ.
              </div>
            </details>

            <details className="group">
              <summary className="flex items-center justify-between cursor-pointer p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all">
                <span className="text-sm text-gray-800">كم المدة المتوقعة للاستجابة؟</span>
                <span className="text-gray-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="mt-2 p-3 text-sm text-gray-600 bg-blue-50 rounded-xl">
                الطلبات العادية: خلال 2-4 ساعات. حالات الطوارئ: خلال 30-60 دقيقة.
              </div>
            </details>

            <details className="group">
              <summary className="flex items-center justify-between cursor-pointer p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all">
                <span className="text-sm text-gray-800">هل فريق التنظيف محترف؟</span>
                <span className="text-gray-500 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div className="mt-2 p-3 text-sm text-gray-600 bg-cyan-50 rounded-xl">
                نعم، جميع فرق التنظيف لدينا مدربون ومحترفون وذوي خبرة عالية في مجال غسيل المفروشات.
              </div>
            </details>
          </div>
        </div>

        {/* Safety Tips */}
        <div className="bg-gradient-to-br from-red-50 to-orange-50 rounded-2xl p-5 shadow-lg border border-red-200 mb-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-red-200 rounded-xl flex items-center justify-center">
              <span className="text-2xl">⚠️</span>
            </div>
            <h3 className="text-gray-800">نصائح السلامة</h3>
          </div>
          <div className="space-y-2 text-sm text-gray-700">
            <div className="flex items-start gap-2">
              <span className="text-red-600 mt-0.5">•</span>
              <span>افصل التيار الكهربائ في حالة الخطر</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-600 mt-0.5">•</span>
              <span>لا تلمس الأسلاك المكشوفة</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-600 mt-0.5">•</span>
              <span>ابعد الأطفال عن منطقة العمل</span>
            </div>
            <div className="flex items-start gap-2">
              <span className="text-red-600 mt-0.5">•</span>
              <span>اتصل بالطوارئ فوراً في حالة حريق</span>
            </div>
          </div>
        </div>

        {/* App Info */}
        <div className="bg-white rounded-2xl p-5 shadow-lg">
          <h3 className="text-gray-800 mb-4">معلومات التطبيق</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600">الإصدار</span>
              <span className="text-gray-800">1.0.0</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-gray-100">
              <span className="text-gray-600">آخر تحديث</span>
              <span className="text-gray-800">2024-12-14</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-gray-600">المطور</span>
              <span className="text-gray-800">Paket Hemat Premium</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}