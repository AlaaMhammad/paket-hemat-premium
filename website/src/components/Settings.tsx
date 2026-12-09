import { useState } from 'react';

interface SettingsProps {
  onBack: () => void;
  onLogout?: () => void;
}

export function Settings({ onBack, onLogout }: SettingsProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [notifications, setNotifications] = useState({
    orders: true,
    offers: true,
    email: false
  });
  const [privacy, setPrivacy] = useState({
    location: true,
    history: true
  });

  const handleDeleteAccount = () => {
    setShowDeleteConfirm(true);
  };

  const confirmDeleteAccount = () => {
    localStorage.removeItem('orders');
    localStorage.removeItem('user');
    alert('تم حذف حسابك وجميع بياناتك بنجاح. سيتم تسجيل خروجك الآن.');
    if (onLogout) {
      onLogout();
    }
    setShowDeleteConfirm(false);
  };

  const cancelDeleteAccount = () => {
    setShowDeleteConfirm(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-cyan-50" dir="rtl">
      {/* Header with Gradient */}
      <div className="bg-gradient-to-r from-blue-600 to-cyan-600 pt-4 pb-20 px-4 shadow-lg">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={onBack}
            className="text-white hover:bg-white/20 rounded-full p-2 transition-all"
          >
            <span className="text-2xl">→</span>
          </button>
          <h2 className="text-white">الإعدادات</h2>
        </div>
        
        {/* Profile Card */}
        <div className="bg-white rounded-2xl p-5 shadow-xl">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-3xl shadow-lg">
              🧼
            </div>
            <div className="flex-1">
              <h3 className="text-gray-800 mb-1">حساب تجريبي</h3>
              <p className="text-sm text-gray-600">demo@elamirjoudimportexport.shop</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">عميل مميز</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 -mt-12 pb-24 space-y-4">
        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-3 divide-x divide-gray-100">
            <button className="p-4 hover:bg-gray-50 transition-all text-center">
              <div className="text-2xl mb-1">✏️</div>
              <p className="text-xs text-gray-700">تعديل الملف</p>
            </button>
            <button className="p-4 hover:bg-gray-50 transition-all text-center">
              <div className="text-2xl mb-1">🔒</div>
              <p className="text-xs text-gray-700">الأمان</p>
            </button>
            <button className="p-4 hover:bg-gray-50 transition-all text-center">
              <div className="text-2xl mb-1">💳</div>
              <p className="text-xs text-gray-700">الدفع</p>
            </button>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="bg-white rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <span className="text-xl">🔔</span>
            </div>
            <h3 className="text-gray-800">الإشعارات</h3>
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer group">
              <div>
                <p className="text-sm text-gray-800">إشعارات الحجوزات</p>
                <p className="text-xs text-gray-500">تلقي تحديثات حالة طلبات الغسيل</p>
              </div>
              <div className="relative">
                <input 
                  type="checkbox" 
                  checked={notifications.orders}
                  onChange={(e) => setNotifications({...notifications, orders: e.target.checked})}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
              </div>
            </label>
            <label className="flex items-center justify-between cursor-pointer group">
              <div>
                <p className="text-sm text-gray-800">إشعارات العروض</p>
                <p className="text-xs text-gray-500">احصل على عروض سياحية حصرية</p>
              </div>
              <div className="relative">
                <input 
                  type="checkbox" 
                  checked={notifications.offers}
                  onChange={(e) => setNotifications({...notifications, offers: e.target.checked})}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
              </div>
            </label>
            <label className="flex items-center justify-between cursor-pointer group">
              <div>
                <p className="text-sm text-gray-800">إشعارات البريد</p>
                <p className="text-xs text-gray-500">تحديثات عبر البريد الإلكتروني</p>
              </div>
              <div className="relative">
                <input 
                  type="checkbox" 
                  checked={notifications.email}
                  onChange={(e) => setNotifications({...notifications, email: e.target.checked})}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
              </div>
            </label>
          </div>
        </div>

        {/* Language & Region */}
        <div className="bg-white rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
              <span className="text-xl">🌐</span>
            </div>
            <h3 className="text-gray-800">اللغة والمنطقة</h3>
          </div>
          <div className="space-y-3">
            <div>
              <label className="text-xs text-gray-600 mb-1 block">اللغة</label>
              <select className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-200 focus:border-green-500 focus:ring-2 focus:ring-green-200 focus:outline-none transition-all text-sm">
                <option value="ar">العربية 🇸🇦</option>
                <option value="en">English 🇬🇧</option>
              </select>
            </div>
          </div>
        </div>

        {/* Privacy Section */}
        <div className="bg-white rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center">
              <span className="text-xl">🔐</span>
            </div>
            <h3 className="text-gray-800">الخصوصية والأمان</h3>
          </div>
          <div className="space-y-4">
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="text-sm text-gray-800">مشاركة الموقع</p>
                <p className="text-xs text-gray-500">للحصول على خدمة أسرع</p>
              </div>
              <div className="relative">
                <input 
                  type="checkbox" 
                  checked={privacy.location}
                  onChange={(e) => setPrivacy({...privacy, location: e.target.checked})}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
              </div>
            </label>
            <label className="flex items-center justify-between cursor-pointer">
              <div>
                <p className="text-sm text-gray-800">حفظ سجل الحجوزات</p>
                <p className="text-xs text-gray-500">لمتابعة حجوزاتك السابقة</p>
              </div>
              <div className="relative">
                <input 
                  type="checkbox" 
                  checked={privacy.history}
                  onChange={(e) => setPrivacy({...privacy, history: e.target.checked})}
                  className="sr-only peer" 
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:right-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600"></div>
              </div>
            </label>
          </div>
        </div>

        {/* Data Management */}
        <div className="bg-white rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center">
              <span className="text-xl">💾</span>
            </div>
            <h3 className="text-gray-800">إدارة البيانات</h3>
          </div>
          <div className="space-y-3">
            <button className="w-full bg-gray-50 hover:bg-gray-100 active:bg-gray-200 text-gray-700 rounded-xl py-3 px-4 transition-all border border-gray-200 text-sm flex items-center justify-between group">
              <span>تصدير بياناتي</span>
              <span className="text-gray-400 group-hover:text-gray-600">📥</span>
            </button>
            <button className="w-full bg-gray-50 hover:bg-gray-100 active:bg-gray-200 text-gray-700 rounded-xl py-3 px-4 transition-all border border-gray-200 text-sm flex items-center justify-between group">
              <span>مسح ذاكرة التخزين المؤقت</span>
              <span className="text-gray-400 group-hover:text-gray-600">🗑️</span>
            </button>
          </div>
        </div>

        {/* App Info */}
        <div className="bg-white rounded-2xl p-5 shadow-lg">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
              <span className="text-xl">ℹ️</span>
            </div>
            <h3 className="text-gray-800">معلومات التطبيق</h3>
          </div>
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2">
              <span className="text-sm text-gray-600">الإصدار</span>
              <span className="text-sm text-gray-800">1.0.0</span>
            </div>
            <div className="flex justify-between items-center py-2 border-t border-gray-100">
              <span className="text-sm text-gray-600">آخر تحديث</span>
              <span className="text-sm text-gray-800">2024-12-14</span>
            </div>
            <div className="flex justify-between items-center py-2 border-t border-gray-100">
              <span className="text-sm text-gray-600">المطور</span>
              <span className="text-sm text-gray-800">Paket Hemat Premium</span>
            </div>
          </div>
        </div>

        {/* Support Section */}
        <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-2xl p-5 border border-blue-200 shadow-lg">
          <div className="flex items-start gap-3">
            <span className="text-3xl">🌟</span>
            <div>
              <h4 className="text-gray-800 mb-1">تحتاج مساعدة؟</h4>
              <p className="text-sm text-gray-600 mb-3">نحن هنا لمساعدتك في أي وقت</p>
              <div className="flex gap-2">
                <button className="px-4 py-2 bg-white border border-blue-300 text-blue-700 rounded-lg text-sm hover:bg-blue-50 transition-all">
                  اتصل بنا
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm hover:bg-blue-700 transition-all">
                  واتساب
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button 
          onClick={onLogout}
          className="w-full bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 rounded-2xl py-4 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 group"
        >
          <span className="group-hover:scale-110 transition-transform">🚪</span>
          <span>تسجيل الخروج</span>
        </button>

        {/* Delete Account - Danger Zone */}
        <div className="bg-gradient-to-br from-red-50 to-red-100 rounded-2xl p-5 shadow-lg border-2 border-red-200">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-10 h-10 bg-red-200 rounded-xl flex items-center justify-center flex-shrink-0">
              <span className="text-xl">⚠️</span>
            </div>
            <div>
              <h3 className="text-red-800 mb-1">منطقة الخطر</h3>
              <p className="text-xs text-red-700 leading-relaxed">
                حذف الحساب سيؤدي إلى إزالة جميع بياناتك نهائياً. هذا الإجراء لا يمكن التراجع عنه.
              </p>
            </div>
          </div>
          <button 
            onClick={handleDeleteAccount}
            className="w-full bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded-xl py-3 transition-all shadow-md hover:shadow-lg"
          >
            حذف حسابي نهائياً
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn" dir="rtl">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl animate-slideUp">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-bounce">
                <span className="text-4xl">⚠️</span>
              </div>
              <h3 className="text-gray-900 mb-2">تأكيد حذف الحساب</h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                هل أنت متأكد تماماً من رغبتك في حذف حسابك؟
              </p>
            </div>

            <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-300 rounded-2xl p-4 mb-6">
              <p className="text-xs text-red-900 mb-3">
                <strong>سيتم حذف البيانات التالية نهائياً:</strong>
              </p>
              <ul className="text-xs text-red-800 space-y-2 mr-4">
                <li className="flex items-center gap-2">
                  <span className="text-red-600">•</span>
                  <span>جميع المعلومات الشخصية</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-600">•</span>
                  <span>سجل الحجوزات الكامل</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-600">•</span>
                  <span>الإعدادات والتفضيلات</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-red-600">•</span>
                  <span>جميع البيانات المحفوظة</span>
                </li>
              </ul>
              <div className="mt-4 pt-3 border-t border-red-300">
                <p className="text-xs text-red-900 text-center">
                  <strong>⚠️ لا يمكن التراجع عن هذا الإجراء!</strong>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <button
                onClick={confirmDeleteAccount}
                className="w-full bg-red-600 hover:bg-red-700 active:bg-red-800 text-white rounded-xl py-4 transition-all shadow-lg hover:shadow-xl"
              >
                نعم، احذف حسابي نهائياً
              </button>
              <button
                onClick={cancelDeleteAccount}
                className="w-full bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-700 rounded-xl py-4 transition-all"
              >
                إلغاء والعودة
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}