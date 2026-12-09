import { User } from '../App';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  onAccountInfo: () => void;
  onSettings: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
  onDeleteAccount: () => void;
}

export function Profile({ user, onLogout, onAccountInfo, onSettings, onHelp, onPrivacy, onTerms, onDeleteAccount }: ProfileProps) {
  return (
    <div className="p-4 pb-24" dir="rtl">
      {/* Profile Header */}
      <div className="relative bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 rounded-3xl p-8 mb-6 shadow-xl border-2 border-blue-200 overflow-hidden">
        {/* Decorative background pattern */}
        <div className="absolute top-0 right-0 w-40 h-40 bg-blue-400 rounded-full opacity-10 -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-400 rounded-full opacity-10 -ml-16 -mb-16"></div>
        
        {/* Profile content */}
        <div className="relative z-10">
          <div className="flex flex-col items-center text-center">
            <div className="relative mb-5">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full blur-lg opacity-40"></div>
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="relative w-28 h-28 rounded-full border-4 border-white shadow-2xl"
              />
            </div>
            <h2 className="text-gray-800 mb-2">{user.name}</h2>
            <p className="text-gray-600 text-sm mb-4">{user.email}</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="space-y-3 mb-6">
        <button className="w-full bg-white rounded-xl p-4 flex items-center justify-between shadow-sm border border-gray-100 hover:shadow-md transition-shadow" onClick={onAccountInfo}>
          <div className="flex items-center gap-3">
            <span className="text-2xl">👤</span>
            <span className="text-gray-800">معلومات الحساب</span>
          </div>
          <span className="text-gray-400">←</span>
        </button>

        <button className="w-full bg-white rounded-xl p-4 flex items-center justify-between shadow-sm border border-gray-100 hover:shadow-md transition-shadow" onClick={onHelp}>
          <div className="flex items-center gap-3">
            <span className="text-2xl">❓</span>
            <span className="text-gray-800">المساعدة والدعم</span>
          </div>
          <span className="text-gray-400">←</span>
        </button>
      </div>

      {/* App Info */}
      <div className="bg-white rounded-xl p-4 mb-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-2 text-sm">
          <span className="text-gray-600">الإصدار</span>
          <span className="text-gray-800">1.0.0</span>
        </div>
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-600">اللغة</span>
          <span className="text-gray-800">العربية</span>
        </div>
      </div>

      {/* Legal Links */}
      <div className="space-y-2 mb-6">
        <button className="w-full text-right text-sm text-gray-600 hover:text-gray-800 p-2" onClick={onPrivacy}>
          سياسة الخصوصية
        </button>
        <button className="w-full text-right text-sm text-gray-600 hover:text-gray-800 p-2" onClick={onTerms}>
          شروط الاستخدام
        </button>
      </div>

      {/* Logout Button */}
      <button
        onClick={onLogout}
        className="w-full bg-red-50 hover:bg-red-100 text-red-600 rounded-xl py-4 transition-all mb-3"
      >
        تسجيل الخروج
      </button>

      {/* Delete Account Button */}
      <button
        onClick={onDeleteAccount}
        className="w-full text-sm text-gray-500 hover:text-red-600 py-2 transition-colors"
      >
        حذف الحساب نهائياً
      </button>

      {/* Footer */}
      <div className="text-center mt-8">
        <p className="text-xs text-gray-500">Paket Hemat Premium © 2024</p>
        <p className="text-xs text-gray-400 mt-1">خدمات غسيل المفروشات الاحترافية ✨</p>
      </div>
    </div>
  );
}