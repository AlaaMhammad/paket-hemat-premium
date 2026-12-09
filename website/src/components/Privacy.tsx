interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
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
          <h2 className="text-white">سياسة الخصوصية</h2>
        </div>
        <p className="text-white/90 text-sm">آخر تحديث: 23 ديسمبر 2024</p>
      </div>

      <div className="px-4 -mt-4 pb-24">
        {/* Intro */}
        <div className="bg-cyan-50 border border-cyan-200 rounded-2xl p-5 shadow-lg mb-4">
          <div className="flex items-start gap-3">
            <span className="text-3xl">🔒</span>
            <div>
              <h3 className="text-gray-800 mb-2">التزامنا بخصوصيتك</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                في Paket Hemat Premium، نحن ملتزمون بحماية خصوصيتك وأمان معلوماتك الشخصية. تشرح هذه السياسة كيفية جمع واستخدام وحماية بياناتك.
              </p>
            </div>
          </div>
        </div>

        {/* Information We Collect */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">المعلومات التي نجمعها</h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-sm text-gray-800 mb-2">معلومات الحساب</h4>
              <ul className="space-y-1 text-sm text-gray-600 mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>الاسم الكامل</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>البريد الإلكتروني</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-600 mt-0.5">•</span>
                  <span>رقم الهاتف (اختياري)</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm text-gray-800 mb-2">معلومات الطلب</h4>
              <ul className="space-y-1 text-sm text-gray-600 mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-0.5">•</span>
                  <span>العنوان ومعلومات الموقع</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-0.5">•</span>
                  <span>تفاصيل الخدمة المطلوبة</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-0.5">•</span>
                  <span>تاريخ ووقت الطلب</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm text-gray-800 mb-2">معلومات الاستخدام</h4>
              <ul className="space-y-1 text-sm text-gray-600 mr-4">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-0.5">•</span>
                  <span>سجل الطلبات والخدمات</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-600 mt-0.5">•</span>
                  <span>تفضيلات المستخدم</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* How We Use Your Information */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">كيف نستخدم معلوماتك</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <div className="flex items-start gap-3 p-3 bg-cyan-50 rounded-xl">
              <span className="text-xl">📋</span>
              <div>
                <p className="mb-1">تقديم الخدمة</p>
                <p className="text-xs text-gray-600">معالجة طلباتك وتوصيلك بفرق التنظيف المناسبة</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-cyan-50 rounded-xl">
              <span className="text-xl">📞</span>
              <div>
                <p className="mb-1">التواصل</p>
                <p className="text-xs text-gray-600">إرسال تحديثات الطلب والإشعارات المهمة</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-cyan-50 rounded-xl">
              <span className="text-xl">📊</span>
              <div>
                <p className="mb-1">تحسين الخدمة</p>
                <p className="text-xs text-gray-600">تحليل الاستخدام لتحسين تجربتك</p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-3 bg-cyan-50 rounded-xl">
              <span className="text-xl">🔒</span>
              <div>
                <p className="mb-1">الأمان</p>
                <p className="text-xs text-gray-600">منع الاحتيال وحماية الحسابات</p>
              </div>
            </div>
          </div>
        </div>

        {/* Data Storage */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">تخزين البيانات</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <p>نحن نخزن بياناتك بشكل آمن باستخدام:</p>
            <ul className="space-y-2 mr-4">
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>التخزين المحلي (localStorage) على جهازك لبيانات التطبيق الأساسية</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>خوادم آمنة محمية بأحدث تقنيات التشفير</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-600 mt-0.5">•</span>
                <span>نسخ احتياطية منتظمة لحماية بياناتك</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Data Sharing */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">مشاركة البيانات</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <p>نحن <strong>لا</strong> نبيع أو نؤجر معلوماتك الشخصية لأي طرف ثالث.</p>
            <p>قد نشارك معلوماتك فقط في الحالات التالية:</p>
            <ul className="space-y-2 mr-4">
              <li className="flex items-start gap-2">
                <span className="text-cyan-600 mt-0.5">•</span>
                <span>مع فرق التنظيف لتنفيذ طلباتك</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-600 mt-0.5">•</span>
                <span>عند الطلب بموجب القانون</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-600 mt-0.5">•</span>
                <span>لحماية حقوقنا وسلامة المستخدمين</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Your Rights */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">حقوقك</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <p>لديك الحق في:</p>
            <div className="space-y-2">
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl">
                <span className="text-green-600">✓</span>
                <span>الوصول إلى معلوماتك الشخصية</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl">
                <span className="text-green-600">✓</span>
                <span>تحديث أو تصحيح معلوماتك</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl">
                <span className="text-green-600">✓</span>
                <span>حذف حسابك وبياناتك</span>
              </div>
              <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl">
                <span className="text-green-600">✓</span>
                <span>تصدير بياناتك</span>
              </div>
            </div>
          </div>
        </div>

        {/* Cookies */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">ملفات تعريف الارتباط (Cookies)</h3>
          <p className="text-sm text-gray-700 mb-3">
            نستخدم ملفات تعريف الارتباط لتحسين تجربتك، بما في ذلك:
          </p>
          <ul className="space-y-2 text-sm text-gray-700 mr-4">
            <li className="flex items-start gap-2">
              <span className="text-cyan-600 mt-0.5">•</span>
              <span>تذكر تفضيلاتك وإعداداتك</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-600 mt-0.5">•</span>
              <span>الحفاظ على جلسة تسجيل الدخول</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-600 mt-0.5">•</span>
              <span>تحليل استخدام التطبيق</span>
            </li>
          </ul>
        </div>

        {/* Children's Privacy */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">خصوصية الأطفال</h3>
          <p className="text-sm text-gray-700">
            تطبيقنا غير موجه للأطفال دون سن 18 عاماً. نحن لا نجمع عن قصد معلومات شخصية من الأطفال.
          </p>
        </div>

        {/* Updates */}
        <div className="bg-white rounded-2xl p-5 shadow-lg mb-4">
          <h3 className="text-gray-800 mb-4">تحديثات السياسة</h3>
          <p className="text-sm text-gray-700 mb-3">
            قد نقوم بتحديث سياسة الخصوصية من وقت لآخر. سنقوم بإخطارك بأي تغييرات مهمة من خلال:
          </p>
          <ul className="space-y-2 text-sm text-gray-700 mr-4">
            <li className="flex items-start gap-2">
              <span className="text-cyan-600 mt-0.5">•</span>
              <span>إشعار داخل التطبيق</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-600 mt-0.5">•</span>
              <span>البريد الإلكتروني</span>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-5 border border-cyan-200 shadow-lg">
          <div className="flex items-start gap-3">
            <span className="text-3xl">📧</span>
            <div>
              <h3 className="text-gray-800 mb-2">تواصل معنا</h3>
              <p className="text-sm text-gray-700 mb-3">
                لأي استفسارات حول سياسة الخصوصية:
              </p>
              <div className="space-y-2 text-sm">
                <p className="text-gray-700">البريد: privacy@elamirjoudimportexport.shop</p>
                <p className="text-gray-700">الموقع: elamirjoudimportexport.shop</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}