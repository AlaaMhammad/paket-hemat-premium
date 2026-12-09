import { useState } from 'react';
import logoImage from 'figma:asset/5284ed357f09943fb52ef3d02f4bb50c3eae4411.png';

interface LandingPageProps {
  onGetStarted: () => void;
  onOpenBlog: () => void;
}

export function LandingPage({ onGetStarted, onOpenBlog }: LandingPageProps) {
  const [showContactForm, setShowContactForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // حفظ في localStorage
    const contacts = JSON.parse(localStorage.getItem('contacts') || '[]');
    contacts.push({
      ...formData,
      date: new Date().toISOString()
    });
    localStorage.setItem('contacts', JSON.stringify(contacts));
    setFormSubmitted(true);
    setTimeout(() => {
      setShowContactForm(false);
      setFormSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 2000);
  };

  const testimonials = [
    {
      name: 'محمد أحمد',
      rating: 5,
      comment: 'خدمة ممتازة! تم غسيل السجاد بشكل احترافي وأصبح كالجديد تماماً. فريق محترف وسريع.',
      date: '2024-12-20'
    },
    {
      name: 'فاطمة سعيد',
      rating: 5,
      comment: 'خدمة غسيل الكنب رائعة جداً. الفريق وصل في الموعد المحدد والنتيجة فاقت التوقعات. شكراً لكم!',
      date: '2024-12-18'
    },
    {
      name: 'خالد العتيبي',
      rating: 5,
      comment: 'أفضل شركة غسيل مفروشات جربتها. الأسعار معقولة والخدمة ممتازة. سأتعامل معهم بشكل دائم.',
      date: '2024-12-15'
    },
    {
      name: 'نورة المطيري',
      rating: 5,
      comment: 'غسلوا الستائر والمراتب بشكل رائع. الرائحة الزكية والنظافة العالية جعلت البيت مختلف تماماً!',
      date: '2024-12-12'
    },
    {
      name: 'عبدالله الشمري',
      rating: 5,
      comment: 'خدمة احترافية من البداية للنهاية. التطبيق سهل الاستخدام والدفع نقداً عند الاستلام مريح جداً.',
      date: '2024-12-10'
    },
    {
      name: 'سارة الغامدي',
      rating: 5,
      comment: 'تجربة رائعة! الموكيت أصبح نظيفاً بشكل لا يصدق. أنصح الجميع بهذه الشركة المميزة.',
      date: '2024-12-08'
    }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src={logoImage} alt="Paket Hemat Premium" className="w-12 h-12 rounded-full" />
              <div>
                <h1 className="text-xl text-gray-900">Paket Hemat Premium</h1>
                <p className="text-xs text-gray-600">elamirjoudimportexport.shop</p>
              </div>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#features" className="text-gray-700 hover:text-cyan-600 transition-colors">المميزات</a>
              <a href="#services" className="text-gray-700 hover:text-cyan-600 transition-colors">الخدمات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-cyan-600 transition-colors">آراء العملاء</a>
              <a href="#download" className="text-gray-700 hover:text-cyan-600 transition-colors">التحميل</a>
              <button onClick={onOpenBlog} className="text-gray-700 hover:text-cyan-600 transition-colors">المدونة</button>
              <button onClick={() => setShowContactForm(true)} className="text-gray-700 hover:text-cyan-600 transition-colors">تواصل معنا</button>
            </nav>
            <button
              onClick={onGetStarted}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-2 rounded-full hover:shadow-lg transition-all"
            >
              ابدأ الآن
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-cyan-50 via-blue-50 to-sky-50 py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <div className="w-32 h-32 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center shadow-2xl overflow-hidden">
                <img src={logoImage} alt="Paket Hemat Premium" className="w-full h-full object-cover" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl text-gray-900 mb-6">
              خدمات غسيل المفروشات الاحترافية
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              نوفر لك أفضل خدمات غسيل السجاد، الكنب، الستائر، المراتب والموكيت بجودة عالية وأسعار تنافسية. احجز الآن واستمتع بنظافة مثالية! 🧼💧✨
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onGetStarted}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-full text-lg hover:shadow-xl transition-all transform hover:scale-105"
              >
                احجز خدمة الآن
              </button>
              <a
                href="#download"
                className="bg-white text-cyan-600 border-2 border-cyan-600 px-8 py-4 rounded-full text-lg hover:bg-cyan-50 transition-all transform hover:scale-105"
              >
                حمل التطبيق
              </a>
            </div>
            <div className="mt-8 flex flex-wrap justify-center gap-8 text-gray-700">
              <div className="flex items-center gap-2">
                <span className="text-2xl">✅</span>
                <span>خدمة سريعة</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">💰</span>
                <span>أسعار تنافسية</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🏆</span>
                <span>جودة عالية</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gray-900 mb-4">لماذا Paket Hemat Premium؟</h2>
            <p className="text-gray-600 text-lg">نقدم أفضل تجربة غسيل مفروشات في المملكة</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-cyan-500 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-md">
                🚀
              </div>
              <h3 className="text-xl text-gray-900 mb-3">حجز سريع</h3>
              <p className="text-gray-600">احجز خدمتك في دقائق معدودة من خلال التطبيق السهل والبسيط</p>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-sky-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-blue-500 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-md">
                👨‍🔧
              </div>
              <h3 className="text-xl text-gray-900 mb-3">فريق محترف</h3>
              <p className="text-gray-600">فريق عمل مدرب وذو خبرة عالية في مجال غسيل المفروشات</p>
            </div>
            <div className="bg-gradient-to-br from-sky-50 to-cyan-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
              <div className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-md">
                💳
              </div>
              <h3 className="text-xl text-gray-900 mb-3">دفع نقدي</h3>
              <p className="text-gray-600">ادفع نقداً عند استلام الخدمة براحة تامة وأمان كامل</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 bg-gradient-to-br from-cyan-50 via-blue-50 to-sky-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gray-900 mb-4">خدماتنا</h2>
            <p className="text-gray-600 text-lg">نوفر مجموعة متكاملة من خدمات غسيل المفروشات</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { icon: '🟫', name: 'غسيل سجاد', price: 'من 80 ريال', desc: 'تنظيف عميق للسجاد بأحدث المعدات' },
              { icon: '🛋️', name: 'غسيل كنب', price: 'من 150 ريال', desc: 'غسيل الكنب بطريقة احترافية' },
              { icon: '🪟', name: 'غسيل ستائر', price: 'من 100 ريال', desc: 'تنظيف الستائر بعناية فائقة' },
              { icon: '🛏️', name: 'غسيل مراتب', price: 'من 120 ريال', desc: 'تعقيم وتنظيف المراتب' },
              { icon: '🔷', name: 'غسيل موكيت', price: 'من 90 ريال', desc: 'تنظيف الموكيت بمواد آمنة' },
              { icon: '✨', name: 'باقة شاملة', price: 'عروض خاصة', desc: 'احصل على خصومات للباقات' }
            ].map((service, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl text-gray-900 mb-2">{service.name}</h3>
                <p className="text-cyan-600 text-lg mb-2">{service.price}</p>
                <p className="text-gray-600 text-sm">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl text-gray-900 mb-4">آراء عملائنا</h2>
            <p className="text-gray-600 text-lg">نفخر بثقة عملائنا ورضاهم عن خدماتنا</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-2xl shadow-lg hover:shadow-xl transition-all">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">⭐</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4">{testimonial.comment}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-900">{testimonial.name}</p>
                    <p className="text-gray-500 text-sm">{testimonial.date}</p>
                  </div>
                  <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center text-white">
                    {testimonial.name.charAt(0)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download App */}
      <section id="download" className="py-20 bg-gradient-to-br from-cyan-500 via-blue-600 to-sky-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl mb-6">حمل التطبيق الآن</h2>
            <p className="text-xl mb-8 opacity-90">
              احصل على تطبيق Paket Hemat Premium واحجز خدماتك بسهولة من هاتفك
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-xl hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center gap-3">
                <span className="text-3xl">📱</span>
                <div className="text-right">
                  <p className="text-xs">حمل من</p>
                  <p className="text-lg">App Store</p>
                </div>
              </button>
              <button className="bg-white text-gray-900 px-8 py-4 rounded-xl hover:shadow-xl transition-all transform hover:scale-105 flex items-center justify-center gap-3">
                <span className="text-3xl">📲</span>
                <div className="text-right">
                  <p className="text-xs">حمل من</p>
                  <p className="text-lg">Google Play</p>
                </div>
              </button>
            </div>
            <p className="text-sm opacity-75">متوفر على iOS و Android</p>
          </div>
        </div>
      </section>

      {/* Tech Partner Section */}
      <section className="py-16 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-3xl mb-4">تطوير وتصميم بواسطة</h3>
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block mb-4 hover:opacity-80 transition-opacity"
            >
              <h2 className="text-5xl text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
                Hoska Dev
              </h2>
            </a>
            <p className="text-gray-300 text-lg mb-6">
              شريكك التقني في بناء تطبيقات ومواقع احترافية تواكب التطور الرقمي
            </p>
            <div className="flex flex-wrap justify-center gap-4 mb-6">
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-cyan-600 hover:bg-cyan-700 text-white px-6 py-3 rounded-xl transition-all"
              >
                زر موقعنا
              </a>
              <button 
                onClick={onOpenBlog}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition-all"
              >
                اقرأ مقالاتنا التقنية
              </button>
            </div>
            <div className="flex justify-center gap-6">
              <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-cyan-400 transition-colors">🌐</a>
              <a href="https://twitter.com/hoskadev" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-cyan-400 transition-colors">𝕏</a>
              <a href="https://linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-cyan-400 transition-colors">💼</a>
              <a href="https://github.com/hoskadev" target="_blank" rel="noopener noreferrer" className="text-2xl hover:text-cyan-400 transition-colors">💻</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-lg mb-4">Paket Hemat Premium</h4>
              <p className="text-gray-400 text-sm">
                أفضل خدمات غسيل المفروشات في المملكة
              </p>
            </div>
            <div>
              <h4 className="text-lg mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li><a href="#features" className="hover:text-cyan-400 transition-colors">المميزات</a></li>
                <li><a href="#services" className="hover:text-cyan-400 transition-colors">الخدمات</a></li>
                <li><button onClick={onOpenBlog} className="hover:text-cyan-400 transition-colors">المدونة</button></li>
                <li><button onClick={() => setShowContactForm(true)} className="hover:text-cyan-400 transition-colors">تواصل معنا</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>📧 info@elamirjoudimportexport.shop</li>
                <li>📱 +966 50 123 4567</li>
                <li>📍 الرياض، المملكة العربية السعودية</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg mb-4">تابعنا</h4>
              <div className="flex gap-4">
                <button className="w-10 h-10 bg-gray-800 rounded-full hover:bg-cyan-600 transition-colors">📘</button>
                <button className="w-10 h-10 bg-gray-800 rounded-full hover:bg-cyan-600 transition-colors">📷</button>
                <button className="w-10 h-10 bg-gray-800 rounded-full hover:bg-cyan-600 transition-colors">🐦</button>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400 text-sm">
            <p className="mb-2">© 2024 Paket Hemat Premium. جميع الحقوق محفوظة.</p>
            <p>
              تطوير بواسطة{' '}
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-cyan-400 hover:text-cyan-300 transition-colors"
              >
                Hoska Dev
              </a>
            </p>
          </div>
        </div>
      </footer>

      {/* Contact Form Modal */}
      {showContactForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl text-gray-900">تواصل معنا</h3>
              <button
                onClick={() => setShowContactForm(false)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            
            {formSubmitted ? (
              <div className="text-center py-8">
                <div className="text-6xl mb-4">✅</div>
                <p className="text-xl text-green-600">تم إرسال رسالتك بنجاح!</p>
                <p className="text-gray-600 mt-2">سنتواصل معك قريباً</p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">الاسم</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-cyan-500 focus:outline-none"
                    placeholder="اسمك الكامل"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">البريد الإلكتروني</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-cyan-500 focus:outline-none"
                    placeholder="example@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">رقم الجوال</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-cyan-500 focus:outline-none"
                    placeholder="+966 50 123 4567"
                  />
                </div>
                <div>
                  <label className="block text-sm text-gray-700 mb-2">الرسالة</label>
                  <textarea
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-gray-50 rounded-xl py-3 px-4 border border-gray-300 focus:border-cyan-500 focus:outline-none"
                    rows={4}
                    placeholder="اكتب رسالتك هنا..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-3 rounded-xl hover:shadow-lg transition-all"
                >
                  إرسال
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
