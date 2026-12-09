import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    details: '',
    itemDescription: '',
    itemSize: '',
    specialInstructions: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'carpet-cleaning' ? 'غسيل سجاد' : 
    serviceType === 'sofa-cleaning' ? 'غسيل كنب' : 
    serviceType === 'curtain-cleaning' ? 'غسيل ستائر' :
    serviceType === 'mattress-cleaning' ? 'غسيل مراتب' :
    'غسيل موكيت';

  const serviceIcon = 
    serviceType === 'carpet-cleaning' ? '🪔' : 
    serviceType === 'sofa-cleaning' ? '🛋️' : 
    serviceType === 'curtain-cleaning' ? '🪟' :
    serviceType === 'mattress-cleaning' ? '🛏️' :
    '📐';

  const itemSizes = ['صغير', 'متوسط', 'كبير'];

  const calculatePrice = () => {
    let basePrice = 0;
    
    // السعر الأساسي حسب نوع الخدمة
    if (serviceType === 'carpet-cleaning') {
      basePrice = 150;
    } else if (serviceType === 'sofa-cleaning') {
      basePrice = 200;
    } else if (serviceType === 'curtain-cleaning') {
      basePrice = 120;
    } else if (serviceType === 'mattress-cleaning') {
      basePrice = 180;
    } else if (serviceType === 'carpet-floor-cleaning') {
      basePrice = 100;
    }
    
    // إضافة تكلفة حسب الحجم
    if (formData.itemSize === 'متوسط') {
      basePrice += 30;
    } else if (formData.itemSize === 'كبير') {
      basePrice += 80;
    }
    
    setFormData({ ...formData, price: Math.round(basePrice) });
  };

  // حساب السعر عند تغيير حجم القطعة
  useEffect(() => {
    if (formData.itemSize) {
      calculatePrice();
    }
  }, [formData.itemSize, serviceType]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.date || !formData.time || !formData.address || !formData.itemSize || !formData.itemDescription) {
      alert('الرجاء ملء جميع الحقول المطلوبة');
      return;
    }

    onSubmit({
      serviceType,
      date: formData.date,
      time: formData.time,
      address: formData.address,
      details: formData.details || `${serviceName} - ${formData.itemSize}`,
      itemDescription: formData.itemDescription,
      itemSize: formData.itemSize,
      specialInstructions: formData.specialInstructions,
      price: formData.price
    });
  };

  return (
    <div className="p-4 pb-24 bg-gray-50 min-h-screen" dir="rtl">
      <div className="mb-6 mt-2">
        <button
          onClick={onCancel}
          className="mb-4 text-gray-600 hover:text-gray-800 flex items-center gap-2"
        >
          <span>→</span>
          رجوع
        </button>
        
        <div className="flex items-center gap-3 mb-2">
          <div className="bg-gradient-to-br from-cyan-100 to-blue-100 rounded-2xl w-16 h-16 flex items-center justify-center">
            <span className="text-4xl">{serviceIcon}</span>
          </div>
          <div>
            <h2 className="text-gray-800">{serviceName}</h2>
            <p className="text-gray-600 text-sm">املأ تفاصيل الطلب</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* وصف القطعة */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">🧼 وصف القطعة المراد غسلها *</label>
          <textarea
            required
            value={formData.itemDescription}
            onChange={(e) => setFormData({ ...formData, itemDescription: e.target.value })}
            placeholder="مثال: سجاد فارسي 4×6 متر، كنب 7 قطع، ستائر مخملية، مراتب مزدوجة..."
            rows={3}
            className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-cyan-500 focus:outline-none resize-none"
          />
        </div>

        {/* حجم القطعة */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">📏 حجم القطعة *</label>
          <select
            required
            value={formData.itemSize}
            onChange={(e) => setFormData({ ...formData, itemSize: e.target.value })}
            className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-cyan-500 focus:outline-none"
          >
            <option value="">اختر حجم القطعة</option>
            {itemSizes.map(size => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
          <p className="text-xs text-gray-500 mt-2">
            💡 الحجم يؤثر على التكلفة النهائية
          </p>
        </div>

        {/* التاريخ والوقت */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm text-gray-700 mb-2">📅 التاريخ *</label>
            <input
              type="date"
              required
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              min={new Date().toISOString().split('T')[0]}
              className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-cyan-500 focus:outline-none"
            />
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <label className="block text-sm text-gray-700 mb-2">⏰ الوقت *</label>
            <input
              type="time"
              required
              value={formData.time}
              onChange={(e) => setFormData({ ...formData, time: e.target.value })}
              className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-cyan-500 focus:outline-none"
            />
          </div>
        </div>

        {/* العنوان */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">📍 العنوان *</label>
          <input
            type="text"
            required
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            placeholder="مثال: حي النرجس، الرياض"
            className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-cyan-500 focus:outline-none"
          />
        </div>

        {/* تعليمات خاصة */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">⚠️ تعليمات خاصة (اختياري)</label>
          <textarea
            value={formData.specialInstructions}
            onChange={(e) => setFormData({ ...formData, specialInstructions: e.target.value })}
            placeholder="مثال: يرجى الحذر من الألوان، قماش حساس، بقع صعبة..."
            rows={2}
            className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-cyan-500 focus:outline-none resize-none"
          />
        </div>

        {/* ملاحظات إضافية */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <label className="block text-sm text-gray-700 mb-2">📝 ملاحظات إضافية (اختياري)</label>
          <textarea
            value={formData.details}
            onChange={(e) => setFormData({ ...formData, details: e.target.value })}
            placeholder="مثال: يوجد حيوانات أليفة، يفضل الاتصال قبل الحضور..."
            rows={2}
            className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-cyan-500 focus:outline-none resize-none"
          />
        </div>

        {/* ملخص السعر */}
        {formData.price > 0 && (
          <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-5 border-2 border-cyan-200 shadow-md">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-2xl">💰</span>
              <h3 className="text-gray-800">ملخص الطلب</h3>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">نوع الخدمة:</span>
                <span className="text-gray-800 font-medium">{serviceName}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-700">حجم القطعة:</span>
                <span className="text-gray-800 font-medium">{formData.itemSize}</span>
              </div>
              <div className="border-t-2 border-cyan-300 pt-3 mt-2">
                <div className="flex justify-between items-center">
                  <span className="text-gray-800">السعر التقريبي:</span>
                  <span className="text-cyan-700 text-2xl font-medium">{formData.price} ر.س</span>
                </div>
              </div>
              <p className="text-xs text-gray-600 mt-2 bg-white/50 rounded-lg p-2">
                * السعر النهائي يحدد بعد معاينة الفريق للقطعة
              </p>
            </div>
          </div>
        )}

        {/* أزرار الإجراءات */}
        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl py-4 transition-colors"
          >
            إلغاء
          </button>
          <button
            type="submit"
            disabled={!formData.itemSize || formData.price === 0}
            className={`flex-1 rounded-xl py-4 transition-all ${
              formData.itemSize && formData.price > 0
                ? 'bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white shadow-md hover:shadow-lg'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            تأكيد الطلب
          </button>
        </div>

        {/* ملاحظة الدفع */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <span className="text-xl">💳</span>
            <div>
              <p className="text-sm text-gray-700">
                <strong>طريقة الدفع:</strong> نقداً بعد انتهاء العمل
              </p>
              <p className="text-xs text-gray-600 mt-1">
                الدفع لفريق التنظيف مباشرة بعد الانتهاء من العمل وتأكيد رضاك
              </p>
            </div>
          </div>
        </div>

        {/* معلومة إضافية */}
        <div className="bg-cyan-50 border border-cyan-200 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <span className="text-xl">ℹ️</span>
            <div>
              <p className="text-sm text-gray-700 mb-1">
                <strong>يرجى التأكد من:</strong>
              </p>
              <ul className="text-xs text-gray-600 space-y-1">
                <li>• توفير مكان مناسب للعمل</li>
                <li>• وصف القطعة ونوع القماش بدقة</li>
                <li>• الإشارة لأي بقع أو مشاكل خاصة</li>
              </ul>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
