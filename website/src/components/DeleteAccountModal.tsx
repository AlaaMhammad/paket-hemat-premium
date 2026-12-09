interface DeleteAccountModalProps {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function DeleteAccountModal({ isOpen, onConfirm, onCancel }: DeleteAccountModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" dir="rtl">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl animate-scale-in">
        {/* Icon */}
        <div className="flex justify-center mb-4">
          <div className="bg-red-100 rounded-full p-4">
            <span className="text-5xl">⚠️</span>
          </div>
        </div>

        {/* Title */}
        <h2 className="text-gray-800 text-center mb-3">تحذير: حذف الحساب</h2>

        {/* Message */}
        <p className="text-gray-600 text-center mb-6 leading-relaxed">
          هل أنت متأكد من حذف حسابك؟ سيتم حذف جميع بياناتك وحجوزاتك السياحية بشكل نهائي ولا يمكن التراجع عن هذا الإجراء.
        </p>

        {/* Warning Box */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
          <p className="text-sm text-red-700 text-center">
            ⚠️ هذا الإجراء لا يمكن التراجع عنه
          </p>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl py-3 transition-colors"
          >
            إلغاء
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-red-600 hover:bg-red-700 text-white rounded-xl py-3 transition-colors"
          >
            حذف الحساب
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}