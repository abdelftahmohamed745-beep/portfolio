const B = import.meta.env.BASE_URL
export const EMAIL = 'dory.platform.service@gmail.com'
export const projects = [
  { id:'dawry', no:'01', name:'دوري', kind:'نظام إدارة عيادات',
    line:'المريض يحجز من موبايله وياخد دوره، الاستقبال بيشوف الطابور، والخزينة بتتحسب لوحدها.',
    url:'https://dory-health-os.vercel.app', domain:'dory-health-os.vercel.app', img:B+'shots/dawry.jpg' },
  { id:'store', no:'02', name:'لمسة', kind:'متجر إلكتروني',
    line:'عرض منتجات وسلة وطلب، متظبط على الموبايل قبل أي حاجة.',
    url:'https://mystore-ac6d.vercel.app', domain:'mystore-ac6d.vercel.app', img:B+'shots/store.jpg' },
  { id:'teacher', no:'03', name:'منصة الأستاذ محسن صابر', kind:'منصة تعليمية',
    line:'كورسات، حسابات طلاب، وحصة مجانية — منصة كاملة لمدرّس بيعلّم أونلاين.',
    url:'https://mohsen-saber-platform.vercel.app', domain:'mohsen-saber-platform.vercel.app', img:B+'shots/teacher.jpg' },
  { id:'earth', no:'04', name:'أرض', kind:'تجربة تفاعلية',
    line:'الأرض بصور أقمار صناعية حقيقية وتضاريس ثلاثية الأبعاد، بتفتح على الموبايل.',
    url:'https://ard-earth-explorer.vercel.app', domain:'ard-earth-explorer.vercel.app', img:B+'shots/earth.jpg' },
]
export const steps = [
  { n:'01', t:'نسمع', b:'المشكلة والميزانية، وأسئلة قليلة ومحددة.' },
  { n:'02', t:'نرسم', b:'الشاشات والمسارات قبل أي كود، ونوريك الشكل.' },
  { n:'03', t:'نبني', b:'نكتب النظام ونربطه بالبيانات، وبنختبره على موبايل.' },
  { n:'04', t:'نسلّم', b:'لينك شغال، شرح، ومتابعة بعد التسليم.' },
]
