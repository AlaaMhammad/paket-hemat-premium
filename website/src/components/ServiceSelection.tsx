import { ServiceType } from '../App';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services: { type: ServiceType; name: string; icon: string; description: string; color: string }[] = [
    {
      type: 'carpet-cleaning',
      name: 'غسيل سجاد',
      icon: '🪔',
      description: 'تنظيف عميق للسجاد بجميع أحجامه',
      color: 'from-cyan-400 to-blue-500'
    },
    {
      type: 'sofa-cleaning',
      name: 'غسيل كنب',
      icon: '🛋️',
      description: 'غسيل وتنظيف الكنب والمجالس',
      color: 'from-blue-400 to-indigo-500'
    },
    {
      type: 'curtain-cleaning',
      name: 'غسيل ستائر',
      icon: '🪟',
      description: 'غسيل الستائر بعناية فائقة',
      color: 'from-sky-400 to-cyan-500'
    },
    {
      type: 'mattress-cleaning',
      name: 'غسيل مراتب',
      icon: '🛏️',
      description: 'تنظيف وتعقيم المراتب',
      color: 'from-indigo-400 to-purple-500'
    },
    {
      type: 'carpet-floor-cleaning',
      name: 'غسيل موكيت',
      icon: '📐',
      description: 'تنظيف الموكيت الأرضي',
      color: 'from-teal-400 to-emerald-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50 to-white p-4 pb-24" dir="rtl">
      {/* Header */}
      <div className="mb-6 text-center">
        <div className="inline-block bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full p-4 mb-4 shadow-lg">
          <span className="text-5xl">🧼</span>
        </div>
        <h2 className="text-gray-800 mb-2">اختر نوع الخدمة</h2>
        <p className="text-gray-600 text-sm">حدد خدمة الغسيل المطلوبة</p>
      </div>

      {/* Services Grid */}
      <div className="space-y-4 max-w-md mx-auto">
        {services.map((service) => (
          <button
            key={service.type}
            onClick={() => onSelectService(service.type)}
            className="w-full group"
          >
            <div className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all border border-gray-100 hover:border-cyan-200 active:scale-98">
              <div className="flex items-center gap-4">
                {/* Icon */}
                <div className={`bg-gradient-to-br ${service.color} rounded-2xl w-16 h-16 flex items-center justify-center flex-shrink-0 shadow-md group-hover:scale-110 transition-transform`}>
                  <span className="text-3xl filter drop-shadow-sm">{service.icon}</span>
                </div>
                
                {/* Content */}
                <div className="flex-1 text-right">
                  <h3 className="text-gray-800 mb-1 group-hover:text-cyan-600 transition-colors">
                    {service.name}
                  </h3>
                  <p className="text-sm text-gray-600 mb-2">{service.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-cyan-600">⭐ 4.9</span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-500">متوفر الآن</span>
                  </div>
                </div>

                {/* Arrow */}
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-cyan-100 group-hover:bg-cyan-200 flex items-center justify-center transition-colors">
                    <span className="text-cyan-600">←</span>
                  </div>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Info Box */}
      <div className="mt-6 max-w-md mx-auto bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-5 border border-cyan-200">
        <div className="flex items-start gap-3">
          <div className="bg-cyan-200 rounded-full w-10 h-10 flex items-center justify-center flex-shrink-0">
            <span className="text-xl">✨</span>
          </div>
          <div>
            <h4 className="text-gray-800 mb-2">معلومة مهمة</h4>
            <ul className="space-y-1 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-cyan-600 mt-0.5">•</span>
                <span>فريق تنظيف محترف ومدرب</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-600 mt-0.5">•</span>
                <span>معدات حديثة ومواد آمنة</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-600 mt-0.5">•</span>
                <span>ضمان النظافة المثالية</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-cyan-600 mt-0.5">•</span>
                <span>الدفع نقداً بعد انتهاء العمل</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Popular Services */}
      <div className="mt-6 max-w-md mx-auto">
        <h3 className="text-gray-800 mb-3 text-center">الخدمات الأكثر طلباً</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <span className="text-2xl mb-1 block">🪔</span>
            <p className="text-xs text-gray-800 mb-0.5">غسيل سجاد</p>
            <p className="text-xs text-gray-500">الأكثر طلباً</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <span className="text-2xl mb-1 block">🛋️</span>
            <p className="text-xs text-gray-800 mb-0.5">غسيل كنب</p>
            <p className="text-xs text-gray-500">خدمة مميزة</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <span className="text-2xl mb-1 block">🪟</span>
            <p className="text-xs text-gray-800 mb-0.5">غسيل ستائر</p>
            <p className="text-xs text-gray-500">نتائج رائعة</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm border border-gray-100">
            <span className="text-2xl mb-1 block">🛏️</span>
            <p className="text-xs text-gray-800 mb-0.5">غسيل مراتب</p>
            <p className="text-xs text-gray-500">تعقيم عميق</p>
          </div>
        </div>
      </div>
    </div>
  );
}
