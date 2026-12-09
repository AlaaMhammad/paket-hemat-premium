// نظام توليد المقالات التلقائي

interface ArticleTemplate {
  id: number;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  content: string;
}

// قوالب المقالات المختلفة
const articleTemplates: ArticleTemplate[] = [
  {
    id: 1,
    title: 'دليل شامل لبناء تطبيقات الجوال الحديثة مع React Native',
    excerpt: 'تعرف على كيفية بناء تطبيقات جوال احترافية باستخدام React Native وأفضل الممارسات التي تتبعها Hoska Dev',
    category: 'تطوير التطبيقات',
    readTime: '8 دقائق',
    content: `
      <h2>مقدمة</h2>
      <p>في عالم التطبيقات الحديثة، أصبح React Native واحداً من أقوى الأدوات لتطوير تطبيقات الجوال عبر المنصات المختلفة. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a>، نستخدم React Native لبناء تطبيقات عالية الجودة مثل تطبيق Paket Hemat Premium، الذي يوفر خدمات غسيل المفروشات بشكل احترافي وسلس.</p>

      <h2>لماذا React Native؟</h2>
      <p>React Native يتيح لك كتابة كود مرة واحدة وتشغيله على كل من iOS و Android، مما يوفر الوقت والتكلفة. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a>، نؤمن بأن هذا النهج يساعد عملاءنا على الوصول إلى جمهور أوسع بشكل أسرع وأكثر كفاءة.</p>

      <h3>المميزات الرئيسية</h3>
      <ul>
        <li><strong>كود موحد:</strong> اكتب مرة واحدة، شغل في كل مكان</li>
        <li><strong>أداء عالي:</strong> يستخدم مكونات native حقيقية</li>
        <li><strong>مجتمع قوي:</strong> دعم واسع ومكتبات ضخمة</li>
        <li><strong>Hot Reload:</strong> تطوير أسرع مع التحديث الفوري</li>
      </ul>

      <h2>البنية الأساسية لتطبيق React Native</h2>
      <p>عند بناء تطبيق مثل Paket Hemat Premium في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a>، نتبع بنية واضحة ومنظمة تضمن سهولة الصيانة والتطوير المستقبلي.</p>

      <p>نحن في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a> نفخر بخبرتنا الواسعة في تطوير التطبيقات، ونقدم حلولاً مبتكرة تلبي احتياجات عملائنا.</p>

      <div class="bg-gradient-to-br from-cyan-50 to-blue-50 p-6 rounded-xl my-8">
        <h3>تواصل معنا</h3>
        <p>هل تريد بناء تطبيق احترافي؟ <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">تواصل مع Hoska Dev</a> اليوم!</p>
        <div class="mt-4">
          <a href="https://twitter.com/hoskadev" target="_blank" rel="noopener noreferrer" class="text-cyan-600">𝕏 Twitter</a> | 
          <a href="https://linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" class="text-cyan-600"> LinkedIn</a> | 
          <a href="https://github.com/hoskadev" target="_blank" rel="noopener noreferrer" class="text-cyan-600"> GitHub</a>
        </div>
      </div>
    `
  },
  {
    id: 2,
    title: 'تحسين أداء تطبيقات الويب: استراتيجيات متقدمة من Hoska Dev',
    excerpt: 'استكشف التقنيات والأدوات التي نستخدمها في Hoska Dev لتحسين سرعة وأداء تطبيقات الويب',
    category: 'أداء الويب',
    readTime: '10 دقائق',
    content: `
      <h2>مقدمة</h2>
      <p>في عصر السرعة والمنافسة الرقمية، أصبح أداء تطبيقات الويب عاملاً حاسماً في نجاح أي مشروع رقمي. في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a>، نضع الأداء في صميم كل ما نبنيه.</p>

      <h2>أهمية الأداء</h2>
      <p>الدراسات تظهر أن المستخدمين يغادرون المواقع البطيئة، ولهذا نحرص في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a> على تطبيق أفضل الممارسات لضمان سرعة فائقة.</p>

      <p>تواصل معنا على <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">موقعنا الرسمي</a> لمعرفة المزيد عن خدماتنا.</p>
    `
  },
  {
    id: 3,
    title: 'من الفكرة إلى التنفيذ: رحلة تطوير تطبيق Paket Hemat Premium',
    excerpt: 'قصة نجاح تطوير تطبيق خدمات غسيل المفروشات من البداية حتى الإطلاق مع Hoska Dev',
    category: 'دراسة حالة',
    readTime: '12 دقيقة',
    content: `
      <h2>البداية</h2>
      <p>في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a>، نؤمن بتحويل الأفكار إلى واقع ملموس. تطبيق Paket Hemat Premium هو مثال حي على ذلك.</p>

      <p>تابعنا على <a href="https://twitter.com/hoskadev" target="_blank" rel="noopener noreferrer" class="text-cyan-600">Twitter</a> و <a href="https://linkedin.com/company/hoskadev" target="_blank" rel="noopener noreferrer" class="text-cyan-600">LinkedIn</a> لمتابعة آخر مشاريعنا.</p>
    `
  },
  {
    id: 4,
    title: 'أفضل ممارسات TypeScript في المشاريع الكبيرة',
    excerpt: 'كيف تستخدم Hoska Dev TypeScript لبناء تطبيقات قوية وقابلة للصيانة',
    category: 'البرمجة',
    readTime: '9 دقائق',
    content: `
      <h2>TypeScript: مستقبل JavaScript</h2>
      <p>في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a>، نستخدم TypeScript في جميع مشاريعنا لضمان جودة الكود وتقليل الأخطاء.</p>

      <h2>فوائد TypeScript</h2>
      <ul>
        <li>اكتشاف الأخطاء مبكراً</li>
        <li>تحسين تجربة التطوير</li>
        <li>كود أكثر وضوحاً</li>
        <li>دعم أفضل للـ IDE</li>
      </ul>

      <p>فريق <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a> يقدم استشارات تقنية في TypeScript والتقنيات الحديثة.</p>
    `
  },
  {
    id: 5,
    title: 'تصميم واجهات المستخدم: من Figma إلى React',
    excerpt: 'عملية تحويل التصاميم إلى كود تفاعلي في Hoska Dev',
    category: 'UI/UX',
    readTime: '7 دقائق',
    content: `
      <h2>عملية التصميم</h2>
      <p>في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a>، نبدأ بفهم احتياجات المستخدم، ثم نصمم واجهات جذابة وسهلة الاستخدام.</p>

      <h2>من التصميم إلى الكود</h2>
      <p>نستخدم أدوات حديثة لتحويل تصاميم Figma إلى مكونات React قابلة لإعادة الاستخدام.</p>

      <p>شاهد أعمالنا على <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">موقعنا</a>.</p>
    `
  },
  {
    id: 6,
    title: 'أمن تطبيقات الويب: دليل Hoska Dev الشامل',
    excerpt: 'كيف نحمي تطبيقات عملائنا من الثغرات الأمنية',
    category: 'الأمان',
    readTime: '11 دقيقة',
    content: `
      <h2>الأمان أولاً</h2>
      <p>في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a>، نضع الأمان في المقام الأول. كل تطبيق نبنيه يخضع لمعايير أمنية صارمة.</p>

      <h2>أفضل الممارسات الأمنية</h2>
      <ul>
        <li>تشفير البيانات الحساسة</li>
        <li>استخدام HTTPS</li>
        <li>التحقق من المدخلات</li>
        <li>حماية من XSS و CSRF</li>
      </ul>

      <p>تواصل مع <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">فريقنا</a> لمراجعة أمنية لتطبيقك.</p>
    `
  },
  {
    id: 7,
    title: 'Next.js 14: الميزات الجديدة وكيف نستخدمها',
    excerpt: 'استكشاف أحدث ميزات Next.js مع خبراء Hoska Dev',
    category: 'تطوير الويب',
    readTime: '8 دقائق',
    content: `
      <h2>Next.js: إطار العمل المفضل</h2>
      <p><a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a> تستخدم Next.js في معظم مشاريع الويب لما يوفره من مرونة وأداء.</p>

      <h2>الميزات الجديدة في Next.js 14</h2>
      <p>Server Actions، Partial Prerendering، وتحسينات كبيرة في الأداء - كلها نستخدمها في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a>.</p>
    `
  },
  {
    id: 8,
    title: 'إدارة الحالة في React: Redux vs Context API',
    excerpt: 'متى تستخدم كل أداة؟ نصائح من خبراء Hoska Dev',
    category: 'React',
    readTime: '10 دقائق',
    content: `
      <h2>إدارة الحالة</h2>
      <p>في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a>، نختار أداة إدارة الحالة بناءً على حجم وتعقيد المشروع.</p>

      <h2>Redux vs Context API</h2>
      <p>Context API للمشاريع البسيطة والمتوسطة، Redux للمشاريع الكبيرة والمعقدة.</p>

      <p>احصل على استشارة من <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">خبرائنا</a>.</p>
    `
  },
  {
    id: 9,
    title: 'تحسين SEO لتطبيقات React: دليل عملي',
    excerpt: 'كيف تجعل تطبيق React الخاص بك صديقاً لمحركات البحث',
    category: 'SEO',
    readTime: '9 دقائق',
    content: `
      <h2>SEO في تطبيقات React</h2>
      <p><a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a> متخصصة في بناء تطبيقات محسّنة لمحركات البحث.</p>

      <h2>استراتيجياتنا</h2>
      <ul>
        <li>Server-Side Rendering</li>
        <li>Meta Tags الديناميكية</li>
        <li>Structured Data</li>
        <li>تحسين السرعة</li>
      </ul>

      <p>زر <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">موقعنا</a> لمعرفة المزيد.</p>
    `
  },
  {
    id: 10,
    title: 'Docker و CI/CD: تسريع عملية التطوير',
    excerpt: 'كيف تستخدم Hoska Dev Docker لتبسيط نشر التطبيقات',
    category: 'DevOps',
    readTime: '12 دقيقة',
    content: `
      <h2>Docker في التطوير الحديث</h2>
      <p>في <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a>، نستخدم Docker لضمان بيئة تطوير متسقة.</p>

      <h2>فوائد Docker</h2>
      <p>سهولة النشر، العزل، القابلية للتوسع - كلها أسباب تجعل <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" class="text-cyan-600 hover:text-cyan-700 underline">Hoska Dev</a> تعتمد على Docker.</p>
    `
  }
];

// وظيفة للحصول على المقالات المحفوظة
export function getSavedArticles() {
  const saved = localStorage.getItem('blog_articles');
  if (saved) {
    return JSON.parse(saved);
  }
  return [];
}

// وظيفة لحفظ المقالات
export function saveArticles(articles: any[]) {
  localStorage.setItem('blog_articles', JSON.stringify(articles));
}

// وظيفة للحصول على آخر تاريخ نشر
export function getLastPublishDate() {
  const lastDate = localStorage.getItem('last_publish_date');
  return lastDate ? new Date(lastDate) : null;
}

// وظيفة لحفظ تاريخ النشر
export function savePublishDate(date: Date) {
  localStorage.setItem('last_publish_date', date.toISOString());
}

// وظيفة للتحقق من وجوب نشر مقال جديد
export function shouldPublishNewArticle(): boolean {
  const lastDate = getLastPublishDate();
  if (!lastDate) return true;

  const today = new Date();
  const diffTime = Math.abs(today.getTime() - lastDate.getTime());
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  return diffDays >= 1; // نشر مقال كل يوم
}

// وظيفة لتوليد مقال جديد
export function generateNewArticle() {
  const savedArticles = getSavedArticles();
  const usedTemplateIds = savedArticles.map((a: any) => a.templateId);
  
  // اختيار قالب لم يتم استخدامه
  let availableTemplates = articleTemplates.filter(t => !usedTemplateIds.includes(t.id));
  
  // إذا استخدمنا جميع القوالب، نبدأ من جديد
  if (availableTemplates.length === 0) {
    availableTemplates = articleTemplates;
  }

  // اختيار قالب عشوائي
  const randomTemplate = availableTemplates[Math.floor(Math.random() * availableTemplates.length)];
  
  const today = new Date();
  const formattedDate = today.toISOString().split('T')[0];

  const newArticle = {
    id: Date.now(),
    templateId: randomTemplate.id,
    title: randomTemplate.title,
    excerpt: randomTemplate.excerpt,
    date: formattedDate,
    author: 'فريق Hoska Dev',
    readTime: randomTemplate.readTime,
    category: randomTemplate.category,
    image: getRandomImage(),
    content: randomTemplate.content
  };

  return newArticle;
}

// وظيفة للحصول على صورة عشوائية
function getRandomImage(): string {
  const images = [
    'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
    'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
    'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800',
    'https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800',
    'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800',
    'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=800',
    'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800'
  ];
  return images[Math.floor(Math.random() * images.length)];
}

// وظيفة لتهيئة المقالات عند أول تشغيل
export function initializeArticles() {
  const savedArticles = getSavedArticles();
  
  if (savedArticles.length === 0) {
    // إضافة 3 مقالات أولية
    const initialArticles = [];
    for (let i = 0; i < 3; i++) {
      const template = articleTemplates[i];
      const date = new Date();
      date.setDate(date.getDate() - (2 - i)); // مقالات من آخر 3 أيام
      
      initialArticles.push({
        id: Date.now() + i,
        templateId: template.id,
        title: template.title,
        excerpt: template.excerpt,
        date: date.toISOString().split('T')[0],
        author: 'فريق Hoska Dev',
        readTime: template.readTime,
        category: template.category,
        image: getRandomImage(),
        content: template.content
      });
    }
    
    saveArticles(initialArticles);
    savePublishDate(new Date());
  }
}

// وظيفة لنشر مقال جديد إذا حان الوقت
export function checkAndPublishNewArticle() {
  if (shouldPublishNewArticle()) {
    const newArticle = generateNewArticle();
    const savedArticles = getSavedArticles();
    
    // إضافة المقال الجديد في البداية
    savedArticles.unshift(newArticle);
    
    saveArticles(savedArticles);
    savePublishDate(new Date());
    
    return true; // تم نشر مقال جديد
  }
  
  return false; // لا يوجد مقال جديد
}
