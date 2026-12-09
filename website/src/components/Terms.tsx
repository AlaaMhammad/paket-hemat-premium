interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-cyan-400 via-blue-400 to-sky-500 pt-4 pb-8 px-4 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="text-white hover:bg-white/20 rounded-full p-2 transition-all"
          >
            <span className="text-2xl">→</span>
          </button>
          <h2 className="text-white">شروط الاستخدام</h2>
        </div>
        <p className="text-white/90 text-sm">آخر تحديث: 23 ديسمبر 2024</p>
      </div>

      <div className="px-4 -mt-4 pb-24">
        {/* Intro */}
        <div className="bg-cyan-50 border border-cyan-200 rounded-2xl p-5 shadow-lg mb-4">
          <div className="flex items-start gap-3">
            <span className="text-3xl">📜</span>
            <div>
              <h3 className="text-gray-800 mb-2">مرحباً بك في Paket Hemat Premium</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                باستخدام تطبيقنا، أنت توافق على الالتزام بهذه الشروط والأحكام. يرجى قراءتها بعناية.
              </p>
            </div>
          </div>
        </div>

        {/* Service Description */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">وصف الخدمة</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <p>
              Paket Hemat Premium هو تطبيق يربط العملاء بفرق تنظيف محترفة ومدربة لتقديم خدمات غسيل المفروشات.
            </p>
            <div className="bg-cyan-50 rounded-xl p-4">
              <p className="mb-2"><strong>نقدم الخدمات التالية:</strong></p>
              <ul className="space-y-1 mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-0.5">🧼</span>
                  <span>غسيل سجاد</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-0.5">🧼</span>
                  <span>غسيل كنب</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-0.5">🧼</span>
                  <span>غسيل ستائر</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-0.5">🧼</span>
                  <span>غسيل مراتب ومكيت</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* User Responsibilities */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">مسؤوليات المستخدم</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <p>باستخدام التطبيق، أنت توافق على:</p>
            <div className="space-y-2">
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>تقديم معلومات دقيقة وصحيحة</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>الحفاظ على سرية معلومات حسابك</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>استخدام الخدمة بشكل قانوني ومسؤول</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>احترام فرق التنظيف ومعاملتهم بلطف</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>دفع رسوم الخدمة في الوقت المحدد</span>
              </div>
            </div>
          </div>
        </div>

        {/* Booking & Cancellation */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">الحجز والإلغاء</h3>
          <div className="space-y-4 text-sm text-gray-700">
            <div>
              <h4 className="mb-2"><strong>سياسة الحجز:</strong></h4>
              <ul className="space-y-1 mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>يجب تأكيد الحجز قبل 24 ساعة على الأقل</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>حالات الطوارئ يتم التعامل معها فوراً</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="mb-2"><strong>سياسة الإلغاء:</strong></h4>
              <ul className="space-y-1 mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>يمكن الإلغاء مجاناً قبل 6 ساعات من الموعد</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>الإلغاء المتأخر قد يترتب عليه رسوم</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Payment Terms */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">شروط الدفع</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
              <p className="mb-2"><strong>طريقة الدفع:</strong></p>
              <ul className="space-y-1 mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-0.5">💳</span>
                  <span>الدفع نقداً لفريق التنظيف بعد انتهاء العمل</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-0.5">📋</span>
                  <span>يتم تحديد السعر النهائي بعد المعاينة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-0.5">🧾</span>
                  <span>ستحصل على فاتورة تفصيلية</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Warranty & Guarantee */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">الضمان والكفالة</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <div className="bg-green-50 border border-green-200 rounded-xl p-4">
              <p className="mb-2"><strong>نضمن لك:</strong></p>
              <ul className="space-y-1 mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">✓</span>
                  <span>ضمان لمدة 6 أشهر على جميع الأعمال</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">✓</span>
                  <span>فرق تنظيف معتمدة ومرخصة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">✓</span>
                  <span>استبدال القطع التالفة خلال فترة الضمان</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-0.5">✓</span>
                  <span>خدمة ما بعد البيع ممتازة</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Limitation of Liability */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">حدود المسؤولية</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <p>
              Paket Hemat Premium هو منصة وساطة بين العملاء وفرق التنظيف. نحن:
            </p>
            <ul className="space-y-2 mr-4">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>نتحقق من مؤهلات فرق التنظيف</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>نراقب جودة الخدمة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>نقدم الدعم الفني</span>
              </li>
            </ul>
            <p className="bg-yellow-50 border border-yellow-200 rounded-xl p-3">
              <strong>ملاحظة:</strong> فريق التنظيف مسؤول مباشرة عن جودة العمل المنجز.
            </p>
          </div>
        </div>

        {/* Prohibited Uses */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">الاستخدام المحظور</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <p className="mb-2">يُحظر استخدام التطبيق في:</p>
            <div className="space-y-2">
              <div className="flex items-start gap-3 p-3 bg-red-50 rounded-xl border border-red-200">
                <span className="text-red-600 mt-0.5">✗</span>
                <span>أي نشاط غير قانوني أو احتيالي</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-red-50 rounded-xl border border-red-200">
                <span className="text-red-600 mt-0.5">✗</span>
                <span>إساءة استخدام الخدمة أو التلاعب بالنظام</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-red-50 rounded-xl border border-red-200">
                <span className="text-red-600 mt-0.5">✗</span>
                <span>نشر معلومات كاذبة أو مضللة</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-red-50 rounded-xl border border-red-200">
                <span className="text-red-600 mt-0.5">✗</span>
                <span>التحرش أو الإساءة لفرق التنظيف</span>
              </div>
            </div>
          </div>
        </div>

        {/* Termination */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">إنهاء الخدمة</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <p>نحتفظ بالحق في:</p>
            <ul className="space-y-2 mr-4">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>تعليق أو إنهاء حسابك عند انتهاك الشروط</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>رفض تقديم الخدمة لأي شخص</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>تعديل أو إيقاف الخدمة في أي وقت</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Changes to Terms */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">التعديلات على الشروط</h3>
          <p className="text-sm text-gray-700">
            نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سيتم إخطارك بأي تغييرات جوهرية. استمرارك في استخدام التطبيق بعد التعديلات يعني موافقتك عليها.
          </p>
        </div>

        {/* Governing Law */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">القانون الحاكم</h3>
          <p className="text-sm text-gray-700">
            تخضع هذه الشروط وتُفسر وفقاً لقوانين المملكة العربية السعودية. أي نزاع ينشأ عن هذه الشروط يخضع للاختصاص القضائي الحصري للمحاكم السعودية.
          </p>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-5 border border-blue-200 shadow-lg">
          <div className="flex items-start gap-3">
            <span className="text-3xl">📧</span>
            <div>
              <h3 className="text-gray-800 mb-2">تواصل معنا</h3>
              <p className="text-sm text-gray-700 mb-3">
                لأي استفسارات حول شروط الاستخدام:
              </p>
              <div className="space-y-2 text-sm">
                <p className="text-gray-700">البريد: support@elamirjoudimportexport.shop</p>
                <p className="text-gray-700">الموقع: elamirjoudimportexport.shop</p>
                <p className="text-gray-700">الهاتف: +966 50 123 4567</p>
              </div>
            </div>
          </div>
        </div>

        {/* Agreement */}
        <div className="bg-green-50 border border-green-200 rounded-2xl p-5 shadow-lg">
          <div className="flex items-start gap-3">
            <span className="text-2xl">✓</span>
            <div>
              <p className="text-sm text-gray-700">
                باستخدامك لتطبيق Paket Hemat Premium، أنت تقر بأنك قرأت وفهمت ووافقت على جميع الشروط والأحكام الواردة أعلاه.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}