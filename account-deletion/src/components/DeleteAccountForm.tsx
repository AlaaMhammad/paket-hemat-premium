import { useState } from "react";
import { Trash2, AlertTriangle, Mail, MessageSquare } from "lucide-react";

export function DeleteAccountForm() {
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [otherReason, setOtherReason] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const reasons = [
    "لم أعد أستخدم التطبيق",
    "وجدت بديلاً أفضل",
    "مشاكل في الخصوصية",
    "التطبيق لا يلبي احتياجاتي",
    "سبب آخر"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !reason || !isConfirmed) {
      return;
    }
    // هنا يتم إرسال الطلب إلى الخادم
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl mb-4 text-green-600">تم إرسال الطلب بنجاح</h2>
          <p className="text-gray-600 mb-6">
            تم استلام طلب حذف حسابك. سيتم مراجعة طلبك ومعالجته خلال 3-5 أيام عمل.
            سنرسل لك بريدًا إلكترونيًا للتأكيد على: <span className="font-semibold">{email}</span>
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            العودة
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trash2 className="w-10 h-10 text-red-600" />
          </div>
          <h1 className="text-3xl mb-2">حذف الحساب</h1>
          <p className="text-gray-600">
            نأسف لرؤيتك تغادر. يرجى ملء النموذج أدناه لحذف حسابك بشكل دائم.
          </p>
        </div>

        {/* Warning Box */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex gap-3">
          <AlertTriangle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="text-yellow-800 mb-1">تحذير مهم</h3>
            <p className="text-yellow-700 text-sm">
              حذف حسابك سيؤدي إلى فقدان جميع بياناتك بشكل دائم بما في ذلك:
              المعلومات الشخصية، السجلات، والإعدادات. هذا الإجراء لا يمكن التراجع عنه.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <form onSubmit={handleSubmit}>
            {/* Email Input */}
            <div className="mb-6">
              <label htmlFor="email" className="block mb-2 text-gray-700">
                البريد الإلكتروني <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="أدخل بريدك الإلكتروني المسجل"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              />
            </div>

            {/* Reason Selection */}
            <div className="mb-6">
              <label className="block mb-2 text-gray-700">
                سبب الحذف <span className="text-red-500">*</span>
              </label>
              <div className="space-y-2">
                {reasons.map((reasonOption) => (
                  <label
                    key={reasonOption}
                    className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <input
                      type="radio"
                      name="reason"
                      value={reasonOption}
                      checked={reason === reasonOption}
                      onChange={(e) => setReason(e.target.value)}
                      className="w-4 h-4 text-blue-600 focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-gray-700">{reasonOption}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Other Reason Text Area */}
            {reason === "سبب آخر" && (
              <div className="mb-6">
                <label htmlFor="otherReason" className="block mb-2 text-gray-700">
                  يرجى توضيح السبب
                </label>
                <textarea
                  id="otherReason"
                  value={otherReason}
                  onChange={(e) => setOtherReason(e.target.value)}
                  placeholder="اكتب السبب هنا..."
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-none"
                />
              </div>
            )}

            {/* Confirmation Checkbox */}
            <div className="mb-6">
              <label className="flex items-start gap-3 p-4 bg-gray-50 rounded-lg cursor-pointer">
                <input
                  type="checkbox"
                  checked={isConfirmed}
                  onChange={(e) => setIsConfirmed(e.target.checked)}
                  className="w-4 h-4 text-red-600 focus:ring-2 focus:ring-red-500 mt-1"
                />
                <span className="text-gray-700 text-sm">
                  أؤكد أنني أفهم أن حذف حسابي سيؤدي إلى فقدان جميع بياناتي بشكل دائم
                  ولا يمكن التراجع عن هذا الإجراء.
                </span>
              </label>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4">
              <button
                type="submit"
                disabled={!email || !reason || !isConfirmed}
                className="flex-1 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <Trash2 className="w-5 h-5" />
                حذف الحساب نهائياً
              </button>
              <button
                type="button"
                onClick={() => window.history.back()}
                className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                إلغاء
              </button>
            </div>
          </form>

          {/* Contact Support */}
          <div className="mt-8 pt-6 border-t border-gray-200 text-center">
            <div className="flex items-center justify-center gap-2 text-gray-600 mb-2">
              <MessageSquare className="w-5 h-5" />
              <span>هل تحتاج إلى مساعدة؟</span>
            </div>
            <p className="text-sm text-gray-500">
              إذا كنت تواجه مشكلة، يمكنك{" "}
              <a href="#" className="text-blue-600 hover:underline">
                التواصل مع الدعم الفني
              </a>{" "}
              قبل حذف حسابك
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
