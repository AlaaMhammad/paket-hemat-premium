import { User } from '../App';
import { useState } from 'react';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    photoURL: user.photoURL,
    phone: '',
    birthDate: ''
  });

  const avatarOptions = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
  ];

  const handleImageSelect = (imageUrl: string) => {
    setFormData({ ...formData, photoURL: imageUrl });
    setShowImagePicker(false);
  };

  const handleSave = () => {
    const updatedUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: formData.photoURL
    };
    onUpdateUser(updatedUser);
    onBack();
  };

  return (
    <div className="p-4 pb-24" dir="rtl">
      <div className="mb-6 mt-2 flex items-center gap-3">
        <button
          onClick={onBack}
          className="text-gray-600 hover:text-gray-800"
        >
          <span className="text-2xl">→</span>
        </button>
        <h2 className="text-gray-800">معلومات الحساب</h2>
      </div>

      {/* Profile Photo */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 mb-4">
        <label className="block text-sm text-gray-700 mb-3">الصورة الشخصية</label>
        <div className="flex items-center gap-4">
          <img 
            src={formData.photoURL} 
            alt={formData.name}
            className="w-20 h-20 rounded-full border-2 border-blue-200"
          />
          <button
            onClick={() => setShowImagePicker(!showImagePicker)}
            className="text-sm text-blue-600 hover:text-blue-700"
          >
            تغيير الصورة
          </button>
        </div>
        {showImagePicker && (
          <div className="grid grid-cols-4 gap-3 mt-4">
            {avatarOptions.map((url, index) => (
              <button
                key={index}
                onClick={() => handleImageSelect(url)}
                className="hover:scale-110 transition-transform"
              >
                <img 
                  src={url} 
                  alt={`Avatar ${index + 1}`}
                  className="w-full h-full rounded-full border-2 border-gray-200 hover:border-blue-400"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Name */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-4">
        <label className="block text-sm text-gray-700 mb-2">الاسم الكامل</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none"
        />
      </div>

      {/* Email */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-4">
        <label className="block text-sm text-gray-700 mb-2">البريد الإلكتروني</label>
        <input
          type="email"
          value={formData.email}
          disabled
          className="w-full bg-gray-100 rounded-lg py-3 px-4 border border-gray-300 text-gray-500 cursor-not-allowed"
        />
        <p className="text-xs text-gray-500 mt-1">لا يمكن تغيير البريد الإلكتروني</p>
      </div>

      {/* Phone (Optional) */}
      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-4">
        <label className="block text-sm text-gray-700 mb-2">رقم الجوال (اختياري)</label>
        <input
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="+966 5XX XXX XXX"
          className="w-full bg-gray-50 rounded-lg py-3 px-4 border border-gray-300 focus:border-blue-500 focus:outline-none"
        />
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl py-4 transition-all shadow-md hover:shadow-lg"
      >
        حفظ التغييرات
      </button>

      {/* Info Note */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mt-4">
        <p className="text-sm text-gray-700">
          <strong>ملاحظة:</strong> سيتم حفظ معلوماتك بشكل آمن ولن يتم مشاركتها مع أطراف ثالثة.
        </p>
      </div>
    </div>
  );
}