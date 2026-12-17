import React, { useState } from 'react';
import { Language } from '@/types';

interface ConsultingHomePageProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

type Lang3 = 'en' | 'ru' | 'kz';

const ACCENT = '#2251FF';
const PAY_URL = 'https://calendar.app.google/yWxtkH91VpHvCeEW6';

const Star = ({ size = 24, fill = '#FFFFFF' }: { size?: number; fill?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 0C12 7 17 12 24 12C17 12 12 17 12 24C12 17 7 12 0 12C7 12 12 7 12 0Z" fill={fill} />
  </svg>
);

const clients = [
  { src: '/assets/95964747c1f677a7d65d6cbec5e5ed6e.png', alt: 'Transforma Travel Group' },
  { src: '/assets/6badd68532765baeb3f27763e9e580e7.png', alt: 'Qalan' },
  { src: '/assets/ed688ddff7c1905d677b9e098c43d420.png', alt: 'Unitake Films' },
  { src: '/assets/6fa5c42cfa73c25225fc0dae236f9459.png', alt: 'Client logo' },
  { src: '/assets/b724da72d81ac89b121872eca251a939.png', alt: 'Blackhouse' },
  { src: '/assets/8cf909e0a11b988cc6a4cceda3c45003.png', alt: 'Caring Hands' },
  { src: '/assets/43065c9315855e3ed32e2498850ac9d9.png', alt: 'Client logo' },
  { src: '/assets/3ab3f97c4640501db367197fe1480938.png', alt: 'FiftyFive Group' },
  { src: '/assets/4aed478c6a53ed0b4bf2f39c7aac377e.png', alt: 'Newoon' },
  { src: '/assets/3193906822d174e72718f00cba4bac7a.png', alt: 'Client logo' },
  { src: '/assets/73bcc71bf50e39d079a7bab92e0cb1fa.png', alt: 'Parqour' },
  { src: '/assets/38f5ea1bfff1dbe9865d7f7d741921b7.png', alt: 'musa' },
  { src: '/assets/54b4a533fccf8b1197434fdc042b2474.png', alt: 'ATFX' },
  { src: '/assets/cc3375436d0bf180399f9032f888d37a.png', alt: 'Client logo' },
  { src: '/assets/48f711989012f85735aaea9609fcb483.png', alt: 'Darumen' },
];

const content = {
  en: {
    about: 'About',
    consultation: 'Consultation',
    faq: 'FAQ',
    bookCall: 'Book a Call',
    tagline: 'BUSINESS CONSULTING | DOHA, QATAR',
    heroTitle: 'Explore Business Opportunities in Qatar',
    heroDesc: 'Discover how the Qatari market works, identify relevant opportunities, and understand the practical steps for entering the market.',
    bookConsultation: 'Book a Consultation',
    price: '$100',
    duration: '/ 30 minutes',
    privateOnline: 'Private online consultation',
    oneService: 'One service, one price, no packages',
    opportunitiesTitle: 'What Opportunities Are You Looking For in Qatar?',
    opportunitiesDesc: 'Qatar offers opportunities across multiple industries. Every business has different needs, so each consultation is tailored to your specific situation.',
    industries: ['Manufacturing & Industry', 'Logistics & E-commerce', 'Agriculture & Food Security', 'Healthcare', 'Food & Consumer Products', 'Technology & Startups', 'Investment & Partnerships', 'Other Business Opportunities'],
    valueTitle: 'Make Your Next Business Move With Clarity',
    valueProps: [
      'An initial assessment of your business idea or existing company.',
      'Relevant opportunities in the Qatari market.',
      'Market conditions, potential challenges, and entry considerations.',
      'Possible partners, institutions, and business development directions.',
      'Practical next steps based on your objectives.',
    ],
    meetTitle: 'Meet Your Consultant',
    meetDesc1: 'I am a business development consultant based in Doha, Qatar, working with entrepreneurs and companies exploring opportunities in the Qatari and wider GCC markets.',
    meetDesc2: 'Through my work with G2M International Consulting, I focus on connecting international businesses with relevant market opportunities and strategic partners.',
    languages: 'Languages',
    languagesList: 'Kazakh | Russian | English | Arabic | Turkish',
    ourClients: 'Our Clients',
    howItWorks: 'How It Works',
    steps: [
      { num: '01', title: 'Book', desc: 'Choose a convenient time for your consultation.' },
      { num: '02', title: 'Prepare', desc: 'Share a brief description of your business and objectives.' },
      { num: '03', title: 'Meet', desc: 'Join a private 30-minute online consultation.' },
    ],
    faqTitle: 'Frequently Asked Questions',
    faqs: [
      { q: 'Who is this consultation for?', a: 'For entrepreneurs, investors, and companies interested in exploring business opportunities in Qatar.' },
      { q: 'Is the consultation industry-specific?', a: 'No. We can discuss businesses across different industries.' },
      { q: 'How long is the consultation?', a: '30 minutes.' },
      { q: 'How much does it cost?', a: '$100 per consultation.' },
      { q: 'Is this an online meeting?', a: 'Yes. The consultation takes place online.' },
    ],
    bookingTitle: "Let's Explore Your Business Opportunities in Qatar.",
    bookingDesc: "Bring your idea, business challenge, or expansion plans. Let's discuss the possibilities.",
    payOnline: 'Pay online, then choose a time that suits you.',
    bookYour: 'Book Your Consultation',
    orPayKaspi: 'Or pay via Kaspi:',
    payKaspi: 'Pay via Kaspi',
    pickTime: 'Pick a time',
    timesIn: 'Times in GMT+3',
    selectDay: 'Select a Day',
    weekdays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    timezone: 'Time zone',
    dohaTime: 'Doha, Arabia Standard Time',
    calendarHelp: 'Choose a day and you will pick your time in my Google Calendar. Link not opening? Message',
    onTelegram: 'on Telegram.',
    footerTagline: 'Business Consulting | Doha, Qatar',
    footerDisclaimer: 'Consultations are advisory. Decisions on licences, incentives and approvals are made by Qatari authorities.',
  },
  ru: {
    about: 'О нас',
    consultation: 'Консультация',
    faq: 'FAQ',
    bookCall: 'Записаться',
    tagline: 'БИЗНЕС-КОНСАЛТИНГ | ДОХА, КАТАР',
    heroTitle: 'Откройте бизнес-возможности в Катаре',
    heroDesc: 'Узнайте, как работает катарский рынок, найдите подходящие возможности и поймите практические шаги для выхода на рынок.',
    bookConsultation: 'Записаться на консультацию',
    price: '50 000 ₸',
    duration: '/ 30 минут',
    privateOnline: 'Личная онлайн-консультация',
    oneService: 'Одна услуга, одна цена, без пакетов',
    opportunitiesTitle: 'Какие возможности вы ищете в Катаре?',
    opportunitiesDesc: 'Катар предлагает возможности в различных отраслях. У каждого бизнеса свои потребности, поэтому каждая консультация адаптирована под вашу ситуацию.',
    industries: ['Производство и промышленность', 'Логистика и e-commerce', 'Сельское хозяйство и продовольствие', 'Здравоохранение', 'Продукты питания и товары', 'Технологии и стартапы', 'Инвестиции и партнёрства', 'Другие возможности'],
    valueTitle: 'Сделайте следующий бизнес-шаг уверенно',
    valueProps: [
      'Первичная оценка вашей бизнес-идеи или существующей компании.',
      'Актуальные возможности на катарском рынке.',
      'Рыночные условия, потенциальные сложности и особенности входа.',
      'Возможные партнёры, институции и направления развития.',
      'Практические следующие шаги на основе ваших целей.',
    ],
    meetTitle: 'Познакомьтесь с консультантом',
    meetDesc1: 'Я консультант по развитию бизнеса из Дохи, Катар. Работаю с предпринимателями и компаниями, изучающими возможности в Катаре и регионе GCC.',
    meetDesc2: 'Через G2M International Consulting я помогаю международным компаниям находить рыночные возможности и стратегических партнёров.',
    languages: 'Языки',
    languagesList: 'Казахский | Русский | Английский | Арабский | Турецкий',
    ourClients: 'Наши клиенты',
    howItWorks: 'Как это работает',
    steps: [
      { num: '01', title: 'Запись', desc: 'Выберите удобное время для консультации.' },
      { num: '02', title: 'Подготовка', desc: 'Расскажите кратко о вашем бизнесе и целях.' },
      { num: '03', title: 'Встреча', desc: 'Присоединяйтесь к 30-минутной онлайн-консультации.' },
    ],
    faqTitle: 'Часто задаваемые вопросы',
    faqs: [
      { q: 'Для кого эта консультация?', a: 'Для предпринимателей, инвесторов и компаний, заинтересованных в бизнес-возможностях в Катаре.' },
      { q: 'Консультация привязана к отрасли?', a: 'Нет. Мы можем обсудить бизнес в разных отраслях.' },
      { q: 'Сколько длится консультация?', a: '30 минут.' },
      { q: 'Сколько это стоит?', a: '$100 за консультацию.' },
      { q: 'Это онлайн-встреча?', a: 'Да. Консультация проходит онлайн.' },
    ],
    bookingTitle: 'Давайте изучим ваши бизнес-возможности в Катаре.',
    bookingDesc: 'Принесите свою идею, бизнес-задачу или планы расширения. Обсудим возможности.',
    payOnline: 'Оплатите онлайн, затем выберите удобное время.',
    bookYour: 'Записаться на консультацию',
    orPayKaspi: 'Или оплатить через Kaspi:',
    payKaspi: 'Оплатить через Kaspi',
    pickTime: 'Выберите время',
    timesIn: 'Время GMT+3',
    selectDay: 'Выберите день',
    weekdays: ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'],
    timezone: 'Часовой пояс',
    dohaTime: 'Доха, Аравийское стандартное время',
    calendarHelp: 'Выберите день, затем время в Google Calendar. Ссылка не открывается? Напишите',
    onTelegram: 'в Telegram.',
    footerTagline: 'Бизнес-консалтинг | Доха, Катар',
    footerDisclaimer: 'Консультации носят рекомендательный характер. Решения по лицензиям и разрешениям принимаются властями Катара.',
  },
  kz: {
    about: 'Біз туралы',
    consultation: 'Кеңес',
    faq: 'FAQ',
    bookCall: 'Жазылу',
    tagline: 'БИЗНЕС-КОНСАЛТИНГ | ДОХА, КАТАР',
    heroTitle: 'Катардағы бизнес мүмкіндіктерді ашыңыз',
    heroDesc: 'Катар нарығының қалай жұмыс істейтінін біліңіз, сәйкес мүмкіндіктерді табыңыз және нарыққа шығудың практикалық қадамдарын түсініңіз.',
    bookConsultation: 'Кеңеске жазылу',
    price: '50 000 ₸',
    duration: '/ 30 минут',
    privateOnline: 'Жеке онлайн-кеңес',
    oneService: 'Бір қызмет, бір баға, пакеттерсіз',
    opportunitiesTitle: 'Катарда қандай мүмкіндіктер іздейсіз?',
    opportunitiesDesc: 'Катар әртүрлі салаларда мүмкіндіктер ұсынады. Әр бизнестің қажеттіліктері әртүрлі, сондықтан әр кеңес сіздің жағдайыңызға бейімделген.',
    industries: ['Өндіріс және өнеркәсіп', 'Логистика және e-commerce', 'Ауыл шаруашылығы', 'Денсаулық сақтау', 'Тамақ өнімдері', 'Технологиялар және стартаптар', 'Инвестициялар және серіктестіктер', 'Басқа мүмкіндіктер'],
    valueTitle: 'Келесі бизнес-қадамыңызды сенімді жасаңыз',
    valueProps: [
      'Бизнес-идеяңыздың немесе компанияңыздың алғашқы бағасы.',
      'Катар нарығындағы өзекті мүмкіндіктер.',
      'Нарық жағдайлары, ықтимал қиындықтар және кіру ерекшеліктері.',
      'Мүмкін серіктестер, мекемелер және даму бағыттары.',
      'Мақсаттарыңызға негізделген практикалық келесі қадамдар.',
    ],
    meetTitle: 'Кеңесшімен танысыңыз',
    meetDesc1: 'Мен Доха, Катардағы бизнес-даму кеңесшісімін. Катар мен GCC аймағындағы мүмкіндіктерді зерттейтін кәсіпкерлермен және компаниялармен жұмыс істеймін.',
    meetDesc2: 'G2M International Consulting арқылы халықаралық бизнестерге нарықтық мүмкіндіктер мен стратегиялық серіктестерді табуға көмектесемін.',
    languages: 'Тілдер',
    languagesList: 'Қазақша | Орысша | Ағылшынша | Арабша | Түрікше',
    ourClients: 'Біздің клиенттер',
    howItWorks: 'Қалай жұмыс істейді',
    steps: [
      { num: '01', title: 'Жазылу', desc: 'Кеңеске ыңғайлы уақыт таңдаңыз.' },
      { num: '02', title: 'Дайындық', desc: 'Бизнесіңіз бен мақсаттарыңыз туралы қысқаша айтыңыз.' },
      { num: '03', title: 'Кездесу', desc: '30 минуттық онлайн-кеңеске қосылыңыз.' },
    ],
    faqTitle: 'Жиі қойылатын сұрақтар',
    faqs: [
      { q: 'Бұл кеңес кімге арналған?', a: 'Катардағы бизнес-мүмкіндіктерге қызығушылық танытатын кәсіпкерлер, инвесторлар және компаниялар үшін.' },
      { q: 'Кеңес белгілі бір салаға байланысты ма?', a: 'Жоқ. Біз әртүрлі салалардағы бизнесті талқылай аламыз.' },
      { q: 'Кеңес қанша уақыт?', a: '30 минут.' },
      { q: 'Бұл қанша тұрады?', a: 'Бір кеңес $100.' },
      { q: 'Бұл онлайн-кездесу ме?', a: 'Иә. Кеңес онлайн өтеді.' },
    ],
    bookingTitle: 'Катардағы бизнес-мүмкіндіктеріңізді бірге зерттейік.',
    bookingDesc: 'Идеяңызды, бизнес-міндетіңізді немесе кеңею жоспарларыңызды әкеліңіз. Мүмкіндіктерді талқылайық.',
    payOnline: 'Онлайн төлеңіз, содан кейін ыңғайлы уақыт таңдаңыз.',
    bookYour: 'Кеңеске жазылу',
    orPayKaspi: 'Немесе Kaspi арқылы төлеңіз:',
    payKaspi: 'Kaspi арқылы төлеу',
    pickTime: 'Уақыт таңдаңыз',
    timesIn: 'GMT+3 уақыты',
    selectDay: 'Күн таңдаңыз',
    weekdays: ['Дс', 'Сс', 'Ср', 'Бс', 'Жм', 'Сб', 'Жс'],
    timezone: 'Уақыт белдеуі',
    dohaTime: 'Доха, Аравия стандартты уақыты',
    calendarHelp: 'Күнді таңдаңыз, содан кейін Google Calendar-да уақытты. Сілтеме ашылмай ма? Жазыңыз',
    onTelegram: 'Telegram-да.',
    footerTagline: 'Бизнес-консалтинг | Доха, Катар',
    footerDisclaimer: 'Кеңестер ұсыныс сипатында. Лицензиялар мен рұқсаттар бойынша шешімдерді Катар билігі қабылдайды.',
  },
};

const ConsultingHomePage: React.FC<ConsultingHomePageProps> = () => {
  const [lang, setLang] = useState<Lang3>('ru');
  const t = content[lang];

  const now = new Date();
  let y = now.getFullYear();
  let m = now.getMonth();
  let today = now.getDate();
  let days = new Date(y, m + 1, 0).getDate();
  if (days - today < 3) { m += 1; today = 0; if (m > 11) { m = 0; y += 1; } days = new Date(y, m + 1, 0).getDate(); }
  const first = new Date(y, m, 1);
  const lead = (first.getDay() + 6) % 7;
  const monthLocale = lang === 'en' ? 'en-US' : lang === 'ru' ? 'ru-RU' : 'kk-KZ';
  const monthName = first.toLocaleString(monthLocale, { month: 'long' });
  const cells: { blank?: boolean; avail?: boolean; off?: boolean; isToday?: boolean; label: string }[] = [];
  for (let i = 0; i < lead; i++) cells.push({ blank: true, label: '' });
  for (let d = 1; d <= days; d++) cells.push({ avail: d > today, off: d <= today, isToday: d === today, label: String(d) });

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans:wght@300;400;600&family=Noto+Serif+Display:wght@400;600&family=Noto+Kufi+Arabic:wght@500&display=swap');
        html{scroll-behavior:smooth}
        @media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
        body{margin:0}
        a{text-decoration:none;color:inherit}
        a.nav:hover{text-decoration:underline}
        a.btn:hover{filter:brightness(1.1)}
        a.day:hover{background:${ACCENT}!important;color:#FFFFFF!important}
        a:focus-visible,summary:focus-visible{outline:3px solid #8CA6FF;outline-offset:3px}
        .pattern-light{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'%3E%3Cg fill='none' stroke='%23FFFFFF' stroke-opacity='.06' stroke-width='1'%3E%3Crect x='16' y='16' width='40' height='40'/%3E%3Crect x='16' y='16' width='40' height='40' transform='rotate(45 36 36)'/%3E%3C/g%3E%3C/svg%3E");background-size:72px 72px}
        details>summary{list-style:none;cursor:pointer}
        details>summary::-webkit-details-marker{display:none}
        details>summary::after{content:"+";float:right;font-size:28px;line-height:1;font-weight:300;color:${ACCENT}}
        details[open]>summary::after{content:"−"}
        .lang-btn{background:transparent;border:1px solid rgba(255,255,255,0.3);color:#FFFFFF;padding:6px 10px;font-size:13px;cursor:pointer;border-radius:4px}
        .lang-btn.active{background:rgba(255,255,255,0.2);border-color:#FFFFFF}
        .lang-btn:hover{border-color:#FFFFFF}
        @media (max-width:720px){
          .pad{padding-top:56px!important;padding-bottom:56px!important;padding-left:20px!important;padding-right:20px!important;gap:36px 40px!important}
          .h2{font-size:30px!important}
          .h1{font-size:36px!important}
          .navh{display:none!important}
          .brand{font-size:19px!important}
          .ph{flex:1 1 100%!important;max-width:280px}
          .cal{flex:1 1 100%!important}
          .cg{grid-template-columns:repeat(2,minmax(0,1fr))!important}
          .cc{height:92px!important}
          .bigprice{font-size:44px!important}
        }
      `}</style>

      <div style={{background:'#FFFFFF',color:'#0E1A24',fontFamily:"'Noto Sans',system-ui,sans-serif",fontWeight:300,fontSize:'18px',lineHeight:1.65}}>

        {/* Header */}
        <div style={{background:'#0E1A24',color:'#FFFFFF'}}>
          <div className="padh" style={{maxWidth:'1440px',margin:'0 auto',padding:'20px 32px',display:'flex',flexWrap:'wrap',gap:'12px 32px',alignItems:'center',justifyContent:'space-between'}}>
            <div style={{display:'flex',alignItems:'center',gap:'14px'}}>
              <Star size={22} />
              <div className="brand" style={{fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'23px',fontWeight:400}}>Begarys Otarov</div>
            </div>
            <div style={{display:'flex',flexWrap:'wrap',gap:'10px 20px',alignItems:'center',fontSize:'16px',fontWeight:400}}>
              <div style={{display:'flex',gap:'4px',marginRight:'8px'}}>
                <button className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')}>EN</button>
                <button className={`lang-btn ${lang === 'ru' ? 'active' : ''}`} onClick={() => setLang('ru')}>RU</button>
                <button className={`lang-btn ${lang === 'kz' ? 'active' : ''}`} onClick={() => setLang('kz')}>KZ</button>
              </div>
              <a className="nav navh" href="#about">{t.about}</a>
              <a className="nav navh" href="#consultation">{t.consultation}</a>
              <a className="nav navh" href="#faq">{t.faq}</a>
              <a className="btn" href={PAY_URL} style={{background:ACCENT,color:'#FFFFFF',padding:'11px 22px',fontWeight:600}}>{t.bookCall}</a>
            </div>
          </div>
        </div>

        {/* Hero */}
        <div style={{background:'#F0F0F0'}}>
          <div className="pad" style={{maxWidth:'1440px',margin:'0 auto',padding:'80px 32px 88px',display:'flex',flexWrap:'wrap',gap:'64px 72px',alignItems:'center'}}>
            <div style={{flex:'1 1 540px',minWidth:0}}>
              <div style={{margin:'0 0 28px',fontSize:'14px',fontWeight:600,letterSpacing:'.14em',color:ACCENT}}>{t.tagline}</div>
              <h1 className="h1" style={{margin:'0 0 28px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'clamp(40px,5.4vw,68px)',lineHeight:1.08,fontWeight:400,letterSpacing:'-0.015em',maxWidth:'760px'}}>{t.heroTitle}</h1>
              <p style={{margin:'0 0 40px',fontSize:'21px',lineHeight:1.55,color:'#3A4651',maxWidth:'600px'}}>{t.heroDesc}</p>
              <a className="btn" href={PAY_URL} style={{display:'inline-block',background:ACCENT,color:'#FFFFFF',padding:'18px 36px',fontSize:'18px',fontWeight:600}}>{t.bookConsultation}</a>
            </div>
            <div className="ph" style={{flex:'0 1 380px',minWidth:'260px',position:'relative'}}>
              <div style={{position:'absolute',top:'22px',left:'22px',right:'-22px',bottom:'-22px',background:'#0E1A24'}} aria-hidden="true"></div>
              <img src="/assets/2565c4fcc7b196b0f383679183d89da3.jpg" alt="Begarys Otarov" style={{position:'relative',display:'block',width:'100%',aspectRatio:'4 / 5',objectFit:'cover',objectPosition:'50% 20%'}} />
            </div>
          </div>
          <div style={{borderTop:'1px solid #C9CDD1'}}>
            <div style={{maxWidth:'1440px',margin:'0 auto',padding:'0 32px',display:'flex',flexWrap:'wrap'}}>
              <div style={{flex:'1 1 260px',padding:'28px 0',display:'flex',alignItems:'baseline',gap:'12px'}}><span style={{fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'40px',lineHeight:1,fontWeight:600}}>{t.price}</span><span style={{fontSize:'17px',color:'#3A4651'}}>{t.duration}</span></div>
              <div style={{flex:'1 1 260px',padding:'28px 0 28px 32px',borderLeft:'1px solid #C9CDD1',fontSize:'17px',color:'#3A4651',display:'flex',alignItems:'center'}}>{t.privateOnline}</div>
              <div style={{flex:'1 1 260px',padding:'28px 0 28px 32px',borderLeft:'1px solid #C9CDD1',fontSize:'17px',color:'#3A4651',display:'flex',alignItems:'center'}}>{t.oneService}</div>
            </div>
          </div>
        </div>

        {/* Opportunities */}
        <div id="consultation">
          <div className="pad" style={{maxWidth:'1440px',margin:'0 auto',padding:'88px 32px',display:'flex',flexWrap:'wrap',gap:'48px 80px',alignItems:'flex-start'}}>
            <div style={{flex:'1 1 340px',minWidth:0,maxWidth:'440px'}}>
              <h2 className="h2" style={{margin:'0 0 24px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'40px',lineHeight:1.18,fontWeight:400}}>{t.opportunitiesTitle}</h2>
              <div style={{width:'120px',height:'1px',background:'#0E1A24',margin:'0 0 24px'}}></div>
              <p style={{margin:0,fontSize:'18px',color:'#3A4651'}}>{t.opportunitiesDesc}</p>
            </div>
            <div style={{flex:'2 1 520px',minWidth:0,display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:'0 48px',borderBottom:'1px solid #C9CDD1'}}>
              {t.industries.map((ind) => (
                <div key={ind} style={{display:'flex',gap:'16px',alignItems:'center',padding:'22px 0',borderTop:'1px solid #C9CDD1',fontSize:'20px',fontWeight:400}}>
                  <Star size={14} fill="#0E1A24" />
                  {ind}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Value props */}
        <div style={{position:'relative',overflow:'hidden',background:'#0E1A24',color:'#FFFFFF'}}>
          <div className="pad" style={{position:'relative',maxWidth:'1440px',margin:'0 auto',padding:'88px 32px',display:'flex',flexWrap:'wrap',gap:'56px 80px',alignItems:'flex-start'}}>
            <div style={{flex:'1 1 340px',minWidth:0,maxWidth:'440px'}}>
              <h2 className="h2" style={{margin:'0 0 24px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'40px',lineHeight:1.18,fontWeight:400}}>{t.valueTitle}</h2>
              <div style={{width:'120px',height:'1px',background:'#FFFFFF'}}></div>
            </div>
            <div style={{flex:'2 1 520px',minWidth:0,display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:'48px'}}>
              {t.valueProps.map((text, i) => (
                <div key={i} style={{display:'flex',gap:'18px',alignItems:'flex-start'}}>
                  <Star size={16} />
                  <div style={{fontSize:'18px',color:'#E4E8EC',paddingTop:'2px'}}>{text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* About */}
        <div id="about" style={{background:'#F0F0F0'}}>
          <div className="pad" style={{maxWidth:'1440px',margin:'0 auto',padding:'88px 32px 72px',display:'flex',flexWrap:'wrap',gap:'48px 80px',alignItems:'flex-start'}}>
            <div style={{flex:'1 1 340px',minWidth:0,maxWidth:'440px'}}>
              <h2 className="h2" style={{margin:'0 0 24px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'40px',lineHeight:1.18,fontWeight:400}}>{t.meetTitle}</h2>
              <div style={{width:'120px',height:'1px',background:'#0E1A24',margin:'0 0 24px'}}></div>
              <div style={{fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'24px',color:ACCENT}}>Begarys Otarov</div>
            </div>
            <div style={{flex:'2 1 520px',minWidth:0,maxWidth:'720px'}}>
              <p style={{margin:'0 0 24px',fontSize:'21px',lineHeight:1.55,fontWeight:400}}>{t.meetDesc1}</p>
              <p style={{margin:'0 0 32px',color:'#3A4651'}}>{t.meetDesc2}</p>
              <div style={{borderTop:'1px solid #C9CDD1',paddingTop:'20px',fontSize:'17px',color:'#3A4651'}}><span style={{fontWeight:600,color:'#0E1A24'}}>{t.languages}</span>&nbsp;&nbsp;{t.languagesList}</div>
            </div>
          </div>
        </div>

        {/* Clients */}
        <div style={{background:'#F0F0F0'}}>
          <div style={{maxWidth:'1440px',margin:'0 auto',padding:'0 32px 88px'}}>
            <h2 className="h2" style={{margin:'0 0 40px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'40px',lineHeight:1.18,fontWeight:400}}>{t.ourClients}</h2>
            <div className="cg" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(200px,1fr))',borderTop:'1px solid #C9CDD1'}}>
              {clients.map((c, i) => (
                <div key={i} className="cc" style={{display:'flex',alignItems:'center',justifyContent:'center',height:'128px',padding:'0 24px',borderBottom:'1px solid #C9CDD1'}}>
                  <img src={c.src} alt={c.alt} style={{maxWidth:'100%',maxHeight:'68px',width:'auto',height:'auto',objectFit:'contain'}} />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* How it works */}
        <div>
          <div className="pad" style={{maxWidth:'1440px',margin:'0 auto',padding:'88px 32px'}}>
            <h2 className="h2" style={{margin:'0 0 56px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'40px',lineHeight:1.18,fontWeight:400}}>{t.howItWorks}</h2>
            <div style={{display:'flex',flexWrap:'wrap',gap:'40px 56px',borderTop:'1px solid #0E1A24',paddingTop:'40px'}}>
              {t.steps.map((step) => (
                <div key={step.num} style={{flex:'1 1 260px',minWidth:0,display:'flex',gap:'20px',alignItems:'flex-start'}}>
                  <div style={{flex:'0 0 auto',width:'48px',height:'48px',border:'1px solid currentColor',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'16px',fontWeight:300,letterSpacing:'.02em'}}>{step.num}</div>
                  <div>
                    <div style={{fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'26px',lineHeight:1.2,marginBottom:'8px'}}>{step.title}</div>
                    <div style={{fontSize:'17px',color:'#3A4651'}}>{step.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div id="faq" style={{background:'#F0F0F0'}}>
          <div className="pad" style={{maxWidth:'1000px',margin:'0 auto',padding:'88px 32px'}}>
            <h2 className="h2" style={{margin:'0 0 40px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'40px',lineHeight:1.18,fontWeight:400}}>{t.faqTitle}</h2>
            {t.faqs.map((item, i, arr) => (
              <details key={i} style={{borderTop: i === 0 ? '1px solid #0E1A24' : '1px solid #C9CDD1', borderBottom: i === arr.length - 1 ? '1px solid #0E1A24' : undefined, padding:'22px 0'}}>
                <summary style={{fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'22px',lineHeight:1.3,paddingRight:'40px'}}>{item.q}</summary>
                <p style={{margin:'16px 0 0',fontSize:'17px',color:'#3A4651',maxWidth:'680px'}}>{item.a}</p>
              </details>
            ))}
          </div>
        </div>

        {/* Booking */}
        <div id="book" style={{position:'relative',overflow:'hidden',background:'#0E1A24',color:'#FFFFFF'}}>
          <div className="pattern-light" style={{position:'absolute',top:0,right:0,bottom:0,left:0}} aria-hidden="true"></div>
          <div className="pad" style={{position:'relative',maxWidth:'1440px',margin:'0 auto',padding:'88px 32px',display:'flex',flexWrap:'wrap',gap:'48px 80px',alignItems:'flex-start',justifyContent:'space-between'}}>
            <div style={{flex:'1 1 480px',minWidth:0,maxWidth:'680px'}}>
              <Star size={28} />
              <h2 className="h2" style={{margin:'28px 0 20px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'44px',lineHeight:1.15,fontWeight:400}}>{t.bookingTitle}</h2>
              <p style={{margin:0,fontSize:'20px',color:'#D5DBE0'}}>{t.bookingDesc}</p>
              <div style={{maxWidth:'400px',marginTop:'40px',border:'1px solid #FFFFFF',padding:'36px 32px'}}>
                <div style={{display:'flex',alignItems:'baseline',gap:'10px',marginBottom:'24px'}}><span className="bigprice" style={{fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'52px',lineHeight:1,fontWeight:600}}>{t.price}</span><span style={{fontSize:'17px',color:'#D5DBE0'}}>{t.duration}</span></div>
                <div style={{fontSize:'16px',color:'#D5DBE0',margin:'0 0 28px'}}>{t.payOnline}</div>
                <a className="btn" href={PAY_URL} style={{display:'block',textAlign:'center',background:'#FFFFFF',color:'#0E1A24',padding:'18px 28px',fontSize:'18px',fontWeight:600}}>{t.bookYour}</a>
                <div style={{marginTop:'20px',paddingTop:'20px',borderTop:'1px solid rgba(255,255,255,0.2)',fontSize:'15px',color:'#D5DBE0',textAlign:'center'}}>
                  <div style={{marginBottom:'12px'}}>{t.orPayKaspi}</div>
                  <a
                    href="https://pay.kaspi.kz/pay/v3hq2q0e"
                    target="_blank"
                    rel="noopener"
                    style={{display:'inline-flex',alignItems:'center',gap:'12px',background:'#FFFFFF',color:'#0E1A24',padding:'16px 28px',fontSize:'16px',fontWeight:600,borderRadius:'12px',textDecoration:'none',boxShadow:'0 4px 12px rgba(0,0,0,0.15)'}}
                  >
                    <img src="https://kaspi.kz/img/Logo.svg" alt="Kaspi" style={{height:'24px',width:'auto'}} />
                    <span>{t.payKaspi}</span>
                  </a>
                </div>
              </div>
            </div>
            <div className="cal" style={{flex:'0 1 460px',minWidth:'300px',color:'#0E1A24',background:'#FFFFFF',border:'1px solid #C9CDD1',borderRadius:'28px',overflow:'hidden',boxShadow:'0 18px 50px rgba(14,26,36,.10)'}}>
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:'12px',padding:'22px 28px',background:'#F4F6F7',borderBottom:'1px solid #DDE1E4'}}>
                <div style={{fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'30px',fontWeight:600,lineHeight:1.1,letterSpacing:'-0.01em'}}>{t.pickTime}</div>
                <div style={{border:'1px solid #C9CDD1',background:'#FFFFFF',borderRadius:'999px',padding:'8px 16px',fontSize:'14px',fontWeight:400,whiteSpace:'nowrap'}}>{t.timesIn}</div>
              </div>
              <div style={{padding:'32px 28px 12px'}}>
                <div style={{textAlign:'center',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'26px',fontWeight:600,marginBottom:'24px'}}>{t.selectDay}</div>
                <div style={{textAlign:'center',fontSize:'16px',fontWeight:600,marginBottom:'20px'}}>{monthName} {y}</div>
                <div style={{display:'grid',gridTemplateColumns:'repeat(7,minmax(0,1fr))',justifyItems:'center',marginBottom:'10px',fontSize:'13px',fontWeight:400,color:'#55606A'}}>
                  {t.weekdays.map((d) => <div key={d}>{d}</div>)}
                </div>
                <div style={{display:'grid',gridTemplateColumns:'repeat(7,minmax(0,1fr))',rowGap:'6px',justifyItems:'center'}}>
                  {cells.map((cell, i) => {
                    if (cell.blank) return <div key={i} style={{height:'44px'}}></div>;
                    if (cell.avail) return (
                      <a key={i} className="day" href={PAY_URL} target="_blank" rel="noopener" style={{width:'44px',height:'44px',borderRadius:'50%',display:'flex',alignItems:'center',justifyContent:'center',background:`color-mix(in srgb, ${ACCENT} 10%, white)`,color:ACCENT,fontSize:'16px',fontWeight:400}}>{cell.label}</a>
                    );
                    return (
                      <div key={i} style={{position:'relative',width:'44px',height:'44px',display:'flex',alignItems:'center',justifyContent:'center',fontSize:'16px',fontWeight:400,color:'#55606A'}}>
                        {cell.label}
                        {cell.isToday && <span style={{position:'absolute',left:'50%',bottom:'3px',width:'4px',height:'4px',marginLeft:'-2px',borderRadius:'50%',background:'#0E1A24'}}></span>}
                      </div>
                    );
                  })}
                </div>
                <div style={{marginTop:'24px'}}>
                  <div style={{fontSize:'15px',fontWeight:600,marginBottom:'6px'}}>{t.timezone}</div>
                  <div style={{display:'flex',alignItems:'center',gap:'8px',fontSize:'16px',fontWeight:400}}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0E1A24" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20M12 2c3 3 4.5 6.5 4.5 10S15 19 12 22c-3-3-4.5-6.5-4.5-10S9 5 12 2Z"></path></svg>
                    {t.dohaTime}
                  </div>
                </div>
              </div>
              <div style={{marginTop:'20px',padding:'20px 28px 24px',borderTop:'1px solid #DDE1E4',fontSize:'14px',lineHeight:1.6,color:'#55606A'}}>{t.calendarHelp} <a href="https://t.me/mullaum" style={{color:ACCENT,textDecoration:'underline'}}>@mullaum</a> {t.onTelegram}</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{position:'relative',overflow:'hidden',background:'#F0F0F0',color:'#0E1A24'}}>
          <svg viewBox="0 0 1440 160" preserveAspectRatio="xMidYMax slice" style={{position:'absolute',left:0,right:0,bottom:0,width:'100%',height:'160px'}} aria-hidden="true">
            <g fill="none" stroke="#0E1A24" strokeWidth="1.2">
              <rect x="40" y="90" width="46" height="70"></rect><rect x="96" y="62" width="34" height="98"></rect><rect x="140" y="102" width="56" height="58"></rect>
              <rect x="230" y="46" width="40" height="114"></rect><rect x="278" y="80" width="30" height="80"></rect>
              <rect x="352" y="30" width="14" height="130"></rect><ellipse cx="359" cy="52" rx="20" ry="6"></ellipse>
              <rect x="420" y="60" width="46" height="100"></rect><path d="M420 60 Q443 30 466 60Z"></path>
              <polygon points="540,160 566,14 592,160"></polygon>
              <rect x="630" y="86" width="52" height="74"></rect><rect x="690" y="56" width="32" height="104"></rect>
              <rect x="770" y="40" width="38" height="120"></rect><rect x="816" y="94" width="48" height="66"></rect>
              <rect x="910" y="66" width="44" height="94"></rect><path d="M910 66 Q932 38 954 66Z"></path>
              <rect x="1010" y="26" width="12" height="134"></rect><ellipse cx="1016" cy="48" rx="18" ry="5"></ellipse>
              <rect x="1080" y="80" width="50" height="80"></rect><rect x="1140" y="54" width="34" height="106"></rect>
              <rect x="1220" y="98" width="56" height="62"></rect><rect x="1286" y="70" width="38" height="90"></rect>
              <polygon points="1350,160 1372,34 1394,160"></polygon>
            </g>
          </svg>
          <div style={{position:'relative',maxWidth:'1440px',margin:'0 auto',padding:'64px 32px 190px',display:'flex',flexWrap:'wrap',gap:'28px 64px',justifyContent:'space-between',alignItems:'flex-start'}}>
            <div style={{flex:'1 1 360px'}}>
              <div style={{fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'26px',fontWeight:400,marginBottom:'6px'}}>Begarys Otarov</div>
              <div style={{fontSize:'16px',color:'#3A4651',marginBottom:'18px'}}>{t.footerTagline}</div>
              <div style={{fontSize:'14px',lineHeight:1.65,color:'#55606A',maxWidth:'460px'}}>{t.footerDisclaimer}</div>
            </div>
            <div style={{display:'flex',flexDirection:'column',gap:'10px',fontSize:'16px',fontWeight:400}}>
              <a className="nav" href="https://t.me/mullaum">Telegram: @mullaum</a>
              <div style={{marginTop:'8px',color:'#3A4651'}}><span lang="ar" dir="rtl" style={{fontFamily:"'Noto Kufi Arabic',sans-serif",fontSize:'20px'}}>الدوحة، قطر</span></div>
            </div>
          </div>
        </div>

      </div>
    </>
  );
};

export default ConsultingHomePage;
