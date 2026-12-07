const B = import.meta.env.BASE_URL

export const projects = [
  {
    id: 'dawry',
    no: '01',
    name: 'دوري',
    category: 'نظام إدارة عيادات',
    desc: 'طابور حي، حجز بـ QR، شاشة انتظار للتلفزيون، ملفات مرضى وخزينة يومية. نظام كامل بيدير يوم عيادة من أول ما المريض يحجز لحد ما يمشي.',
    tags: ['طابور مباشر', 'حجز QR', 'ملفات مرضى', 'عربي + إنجليزي'],
    url: 'https://dory-health-os.vercel.app',
    domain: 'dory-health-os.vercel.app',
    img: B + 'shots/dawry.jpg',
  },
  {
    id: 'store',
    no: '02',
    name: 'لمسة',
    category: 'متجر إلكتروني',
    desc: 'متجر منتجات بصفحات خفيفة وسلة بسيطة. العرض والصور والطلب كله متظبط على الموبايل الأول، لأن ده اللي العميل بيشتري منه فعلًا.',
    tags: ['متجر', 'سلة وطلب', 'موبايل أولًا'],
    url: 'https://mystore-ac6d.vercel.app',
    domain: 'mystore-ac6d.vercel.app',
    img: B + 'shots/store.jpg',
  },
  {
    id: 'teacher',
    no: '03',
    name: 'منصة الأستاذ محسن صابر',
    category: 'منصة تعليمية',
    desc: 'منصة لغة عربية كاملة: كورسات، حصة مجانية، حسابات طلاب، وصفحات شرح. مدرّس بيعلّم أونلاين بقى عنده مكان واحد لكل حاجة.',
    tags: ['كورسات', 'حسابات طلاب', 'صفحات شرح'],
    url: 'https://mohsen-saber-platform.vercel.app',
    domain: 'mohsen-saber-platform.vercel.app',
    img: B + 'shots/teacher.jpg',
  },
  {
    id: 'earth',
    no: '04',
    name: 'أرض',
    category: 'تجربة تفاعلية',
    desc: 'الأرض بصور أقمار صناعية حقيقية وتضاريس ثلاثية الأبعاد، مع مدن ومناطق تتصفحها. تجربة بتحمّل بسرعة وبتشتغل على الموبايل.',
    tags: ['ثلاثي الأبعاد', 'صور أقمار صناعية', 'تفاعلي'],
    url: 'https://ard-earth-explorer.vercel.app',
    domain: 'ard-earth-explorer.vercel.app',
    img: B + 'shots/earth.jpg',
  },
]

export const marquee = [
  'أنظمة إدارة',
  'متاجر إلكترونية',
  'منصات تعليم',
  'مواقع تعريفية',
  'لوحات تحكم',
  'حجز أونلاين',
]

export const steps = [
  { no: '01', title: 'نسمع', body: 'بتقولنا المشكلة والميزانية. بنسأل أسئلة قليلة ومحددة، مش استبيان.' },
  { no: '02', title: 'نرسم', body: 'بنحدد الشاشات والمسارات قبل أي كود، ونوريك الشكل قبل ما نبني.' },
  { no: '03', title: 'نبني', body: 'بنكتب النظام ونربطه بالبيانات، وبنختبره على موبايل حقيقي.' },
  { no: '04', title: 'نسلّم', body: 'بنرفعه على لينك شغال، بنشرحه لك، وبنفضل موجود بعد التسليم.' },
]

export const services = [
  { icon: 'layers', title: 'أنظمة إدارة', body: 'عيادات، مخازن، حجز، موظفين، وكل حاجة ليها طابور أو حساب.' },
  { icon: 'bag', title: 'متاجر إلكترونية', body: 'عرض منتجات، سلة، وطلب بسيط من غير تعقيد.' },
  { icon: 'cap', title: 'منصات تعليم', body: 'كورسات، حسابات طلاب، اختبارات، ومتابعة.' },
  { icon: 'globe', title: 'مواقع تعريفية', body: 'موقع يعرّف بشغلك ويجيب لك مكالمات.' },
  { icon: 'chart', title: 'لوحات تحكم وتقارير', body: 'أرقام اليوم والشهر في مكان واحد بدل شيتات إكسل.' },
  { icon: 'phone', title: 'عربي وإنجليزي + دارك مود', body: 'نفس النظام بلغتين، وشكل مريح بالليل والنهار.' },
]

export const EMAIL = 'dory.platform.service@gmail.com'
