import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const translations = {
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.about': 'من نحن',
    'nav.product': 'المنتج',
    'nav.warranty': 'الضمان',
    'nav.contact': 'تواصل معنا',

    // Home Page
    'home.hero.title': 'منتج ثوري يغير حياتك',
    'home.hero.subtitle': 'اكتشف الابتكار والجودة العالية في كل تفصيل',
    'home.hero.cta': 'تعرف على المنتج',
    'home.hero.newProducts': 'أحدث منتجاتنا لعام 2025',
    'home.hero.stats.customers': 'عميل سعيد',
    'home.hero.stats.satisfaction': 'رضا العملاء',
    'home.hero.stats.support': 'دعم فني',
    
    'home.features.title': 'لماذا تختارنا؟',
    'home.features.subtitle': 'نقدم أفضل المنتجات مع خدمة عملاء استثنائية',
    'home.features.whyBest': 'لماذا نحن الأفضل',
    'home.features.quality': 'جودة عالية',
    'home.features.quality.desc': 'منتج مصنوع بأعلى معايير الجودة العالمية',
    'home.features.warranty': 'ضمان شامل',
    'home.features.warranty.desc': 'ضمان كامل يغطي جميع العيوب الصناعية',
    'home.features.support': 'دعم عملاء',
    'home.features.support.desc': 'فريق دعم متاح 24/7 لمساعدتك',
    'home.features.learnMore': 'معرفة المزيد',

    // Products Section
    'home.products.title': 'منتجاتنا',
    'home.products.subtitle': 'اكتشف مجموعتنا الواسعة من المنتجات عالية الجودة',
    'home.products.featured': 'منتجاتنا المميزة',
    'home.products.bestSeller': 'الأفضل مبيعاً',
    'home.products.viewDetails': 'عرض التفاصيل',
    'home.products.quickView': 'عرض سريع',
    'home.products.viewAll': 'عرض جميع المنتجات',
    'home.products.taxIncluded': 'شامل الضريبة',
    'home.products.details': 'التفاصيل',

    // Products List
    'products.smart-pro.name': 'جهاز ذكي برو',
    'products.smart-pro.desc': 'أحدث التقنيات في جهاز واحد',
    'products.smart-max.name': 'جهاز ذكي ماكس',
    'products.smart-max.desc': 'قوة وأداء استثنائي',
    'products.smart-lite.name': 'جهاز ذكي لايت',
    'products.smart-lite.desc': 'خفيف وسهل الاستخدام',
    'products.smart-plus.name': 'جهاز ذكي بلس',
    'products.smart-plus.desc': 'التوازن المثالي',
    'products.smart-ultra.name': 'جهاز ذكي الترا',
    'products.smart-ultra.desc': 'للمحترفين فقط',
    'products.smart-mini.name': 'جهاز ذكي ميني',
    'products.smart-mini.desc': 'صغير وقوي',

    // CTA Section
    'home.cta.warranty': 'ضمان شامل لمدة عامين',
    'home.cta.replacement': 'استبدال فوري',
    'home.cta.freeMaintenance': 'صيانة مجانية',
    'home.cta.support247': 'دعم على مدار الساعة',
    'home.cta.talkExpert': 'تحدث مع خبير',

    // About Page
    'about.title': 'من نحن',
    'about.intro': 'شركة متخصصة في تطوير المنتجات الابتكارية',
    'about.mission': 'رسالتنا',
    'about.mission.text': 'نسعى لتقديم منتجات عالية الجودة تحسن من جودة حياة عملائنا وتلبي احتياجاتهم بكفاءة واحترافية.',
    'about.vision': 'رؤيتنا',
    'about.vision.text': 'أن نكون الخيار الأول للعملاء في السوق من خلال الابتكار المستمر والتطوير الدائم.',
    'about.values': 'قيمنا',
    'about.values.innovation': 'الابتكار',
    'about.values.quality': 'الجودة',
    'about.values.trust': 'الثقة',

    // Product Page
    'product.title': 'المنتج',
    'product.description': 'وصف المنتج',
    'product.features': 'المميزات الرئيسية',
    'product.specs': 'المواصفات التقنية',
    'product.warranty.btn': 'تسجيل الضمان',
    'product.feature1': 'تصميم عصري وأنيق',
    'product.feature2': 'أداء عالي وموثوق',
    'product.feature3': 'سهل الاستخدام',
    'product.feature4': 'عمر بطارية طويل',

    // Warranty Page
    'warranty.title': 'تفعيل الضمان',
    'warranty.subtitle': 'قم بتسجيل منتجك للحصول على ضمان شامل',
    'warranty.form.serialNumber': 'رقم المنتج',
    'warranty.form.email': 'البريد الإلكتروني',
    'warranty.form.phone': 'رقم الجوال',
    'warranty.form.purchaseDate': 'تاريخ الشراء',
    'warranty.form.submit': 'تفعيل الضمان',
    'warranty.form.success': 'تم تفعيل الضمان بنجاح',
    'warranty.coverage': 'تغطية الضمان',
    'warranty.coverage.text': 'يغطي الضمان جميع العيوب الصناعية لمدة سنتين من تاريخ الشراء',

    // Contact Page
    'contact.title': 'تواصل معنا',
    'contact.subtitle': 'نحن هنا لمساعدتك',
    'contact.form.name': 'الاسم',
    'contact.form.email': 'البريد الإلكتروني',
    'contact.form.phone': 'رقم الجوال',
    'contact.form.message': 'الرسالة',
    'contact.form.submit': 'إرسال',
    'contact.form.success': 'تم إرسال رسالتك بنجاح',
    'contact.info.phone': 'الهاتف',
    'contact.info.email': 'البريد الإلكتروني',
    'contact.info.address': 'العنوان',

    // Footer
    'footer.rights': 'جميع الحقوق محفوظة',
    'footer.privacy': 'سياسة الخصوصية',
    'footer.terms': 'شروط الاستخدام',
    'footer.quickLinks': 'روابط سريعة',
    'footer.support': 'الدعم',
    'footer.contactUs': 'تواصل معنا',
    'footer.email': 'البريد الإلكتروني',
    'footer.phone': 'الهاتف',
    'footer.address': 'العنوان',
    'footer.location': 'الرياض، المملكة العربية السعودية',
    'footer.madeWith': 'صُنع بـ',
    'footer.in': 'في المملكة العربية السعودية',

    // Common
    'common.loading': 'جاري التحميل...',
    'common.error': 'حدث خطأ',
    'common.required': 'هذا الحقل مطلوب',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.about': 'About',
    'nav.product': 'Product',
    'nav.warranty': 'Warranty',
    'nav.contact': 'Contact',

    // Home Page
    'home.hero.title': 'Revolutionary Product That Changes Your Life',
    'home.hero.subtitle': 'Discover Innovation and Premium Quality in Every Detail',
    'home.hero.cta': 'Explore Product',
    'home.hero.newProducts': 'Our Latest Products for 2025',
    'home.hero.stats.customers': 'Happy Customers',
    'home.hero.stats.satisfaction': 'Customer Satisfaction',
    'home.hero.stats.support': 'Technical Support',
    
    'home.features.title': 'Why Choose Us?',
    'home.features.subtitle': 'We offer the best products with exceptional customer service',
    'home.features.whyBest': 'Why We Are the Best',
    'home.features.quality': 'Premium Quality',
    'home.features.quality.desc': 'Product manufactured to the highest international quality standards',
    'home.features.warranty': 'Complete Warranty',
    'home.features.warranty.desc': 'Comprehensive warranty covering all manufacturing defects',
    'home.features.support': 'Customer Support',
    'home.features.support.desc': 'Support team available 24/7 to assist you',
    'home.features.learnMore': 'Learn More',

    // Products Section
    'home.products.title': 'Our Products',
    'home.products.subtitle': 'Discover our wide range of high-quality products',
    'home.products.featured': 'Our Featured Products',
    'home.products.bestSeller': 'Best Seller',
    'home.products.viewDetails': 'View Details',
    'home.products.quickView': 'Quick View',
    'home.products.viewAll': 'View All Products',
    'home.products.taxIncluded': 'Tax Included',
    'home.products.details': 'Details',

    // Products List
    'products.smart-pro.name': 'Smart Device Pro',
    'products.smart-pro.desc': 'Latest technology in one device',
    'products.smart-max.name': 'Smart Device Max',
    'products.smart-max.desc': 'Power and exceptional performance',
    'products.smart-lite.name': 'Smart Device Lite',
    'products.smart-lite.desc': 'Lightweight and easy to use',
    'products.smart-plus.name': 'Smart Device Plus',
    'products.smart-plus.desc': 'The perfect balance',
    'products.smart-ultra.name': 'Smart Device Ultra',
    'products.smart-ultra.desc': 'For professionals only',
    'products.smart-mini.name': 'Smart Device Mini',
    'products.smart-mini.desc': 'Small but powerful',

    // CTA Section
    'home.cta.warranty': 'Comprehensive warranty for two years',
    'home.cta.replacement': 'Instant replacement',
    'home.cta.freeMaintenance': 'Free maintenance',
    'home.cta.support247': '24/7 support',
    'home.cta.talkExpert': 'Talk to an expert',

    // About Page
    'about.title': 'About Us',
    'about.intro': 'A company specialized in developing innovative products',
    'about.mission': 'Our Mission',
    'about.mission.text': 'We strive to deliver high-quality products that improve our customers\' lives and meet their needs efficiently and professionally.',
    'about.vision': 'Our Vision',
    'about.vision.text': 'To be the first choice for customers in the market through continuous innovation and constant development.',
    'about.values': 'Our Values',
    'about.values.innovation': 'Innovation',
    'about.values.quality': 'Quality',
    'about.values.trust': 'Trust',

    // Product Page
    'product.title': 'Product',
    'product.description': 'Product Description',
    'product.features': 'Key Features',
    'product.specs': 'Technical Specifications',
    'product.warranty.btn': 'Register Warranty',
    'product.feature1': 'Modern and Elegant Design',
    'product.feature2': 'High Performance and Reliability',
    'product.feature3': 'Easy to Use',
    'product.feature4': 'Long Battery Life',

    // Warranty Page
    'warranty.title': 'Activate Warranty',
    'warranty.subtitle': 'Register your product to get comprehensive warranty coverage',
    'warranty.form.serialNumber': 'Product Serial Number',
    'warranty.form.email': 'Email Address',
    'warranty.form.phone': 'Phone Number',
    'warranty.form.purchaseDate': 'Purchase Date',
    'warranty.form.submit': 'Activate Warranty',
    'warranty.form.success': 'Warranty activated successfully',
    'warranty.coverage': 'Warranty Coverage',
    'warranty.coverage.text': 'Warranty covers all manufacturing defects for two years from the date of purchase',

    // Contact Page
    'contact.title': 'Contact Us',
    'contact.subtitle': 'We\'re here to help',
    'contact.form.name': 'Name',
    'contact.form.email': 'Email Address',
    'contact.form.phone': 'Phone Number',
    'contact.form.message': 'Message',
    'contact.form.submit': 'Send',
    'contact.form.success': 'Your message has been sent successfully',
    'contact.info.phone': 'Phone',
    'contact.info.email': 'Email',
    'contact.info.address': 'Address',

    // Footer
    'footer.rights': 'All rights reserved',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Use',
    'footer.quickLinks': 'Quick Links',
    'footer.support': 'Support',
    'footer.contactUs': 'Contact Us',
    'footer.email': 'Email',
    'footer.phone': 'Phone',
    'footer.address': 'Address',
    'footer.location': 'Riyadh, Saudi Arabia',
    'footer.madeWith': 'Made with',
    'footer.in': 'in Saudi Arabia',

    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.required': 'This field is required',
  },
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem('language');
    return (saved as Language) || 'ar';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'ar' ? 'en' : 'ar');
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations['ar']] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}

