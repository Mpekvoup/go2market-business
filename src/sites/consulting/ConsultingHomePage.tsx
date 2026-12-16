import React from 'react';
import { Language } from '@/types';

interface ConsultingHomePageProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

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

const industries = [
  'Manufacturing & Industry',
  'Logistics & E-commerce',
  'Agriculture & Food Security',
  'Healthcare',
  'Food & Consumer Products',
  'Technology & Startups',
  'Investment & Partnerships',
  'Other Business Opportunities',
];

const ConsultingHomePage: React.FC<ConsultingHomePageProps> = () => {
  const now = new Date();
  let y = now.getFullYear();
  let m = now.getMonth();
  let today = now.getDate();
  let days = new Date(y, m + 1, 0).getDate();
  if (days - today < 3) { m += 1; today = 0; if (m > 11) { m = 0; y += 1; } days = new Date(y, m + 1, 0).getDate(); }
  const first = new Date(y, m, 1);
  const lead = (first.getDay() + 6) % 7;
  const monthName = first.toLocaleString('en-US', { month: 'long' });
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
            <div style={{display:'flex',flexWrap:'wrap',gap:'10px 28px',alignItems:'center',fontSize:'16px',fontWeight:400}}>
              <a className="nav navh" href="#about">About</a>
              <a className="nav navh" href="#consultation">Consultation</a>
              <a className="nav navh" href="#faq">FAQ</a>
              <a className="btn" href={PAY_URL} style={{background:ACCENT,color:'#FFFFFF',padding:'11px 22px',fontWeight:600}}>Book a Call</a>
            </div>
          </div>
        </div>

        {/* Hero */}
        <div style={{background:'#F0F0F0'}}>
          <div className="pad" style={{maxWidth:'1440px',margin:'0 auto',padding:'80px 32px 88px',display:'flex',flexWrap:'wrap',gap:'64px 72px',alignItems:'center'}}>
            <div style={{flex:'1 1 540px',minWidth:0}}>
              <div style={{margin:'0 0 28px',fontSize:'14px',fontWeight:600,letterSpacing:'.14em',color:ACCENT}}>BUSINESS CONSULTING | DOHA, QATAR</div>
              <h1 className="h1" style={{margin:'0 0 28px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'clamp(40px,5.4vw,68px)',lineHeight:1.08,fontWeight:400,letterSpacing:'-0.015em',maxWidth:'760px'}}>Explore Business Opportunities in Qatar</h1>
              <p style={{margin:'0 0 40px',fontSize:'21px',lineHeight:1.55,color:'#3A4651',maxWidth:'600px'}}>Discover how the Qatari market works, identify relevant opportunities, and understand the practical steps for entering the market.</p>
              <a className="btn" href={PAY_URL} style={{display:'inline-block',background:ACCENT,color:'#FFFFFF',padding:'18px 36px',fontSize:'18px',fontWeight:600}}>Book a Consultation</a>
            </div>
            <div className="ph" style={{flex:'0 1 380px',minWidth:'260px',position:'relative'}}>
              <div style={{position:'absolute',top:'22px',left:'22px',right:'-22px',bottom:'-22px',background:'#0E1A24'}} aria-hidden="true"></div>
              <img src="/assets/2565c4fcc7b196b0f383679183d89da3.jpg" alt="Begarys Otarov" style={{position:'relative',display:'block',width:'100%',aspectRatio:'4 / 5',objectFit:'cover',objectPosition:'50% 20%'}} />
            </div>
          </div>
          <div style={{borderTop:'1px solid #C9CDD1'}}>
            <div style={{maxWidth:'1440px',margin:'0 auto',padding:'0 32px',display:'flex',flexWrap:'wrap'}}>
              <div style={{flex:'1 1 260px',padding:'28px 0',display:'flex',alignItems:'baseline',gap:'12px'}}><span style={{fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'40px',lineHeight:1,fontWeight:600}}>$100</span><span style={{fontSize:'17px',color:'#3A4651'}}>/ 30 minutes</span></div>
              <div style={{flex:'1 1 260px',padding:'28px 0 28px 32px',borderLeft:'1px solid #C9CDD1',fontSize:'17px',color:'#3A4651',display:'flex',alignItems:'center'}}>Private online consultation</div>
              <div style={{flex:'1 1 260px',padding:'28px 0 28px 32px',borderLeft:'1px solid #C9CDD1',fontSize:'17px',color:'#3A4651',display:'flex',alignItems:'center'}}>One service, one price, no packages</div>
            </div>
          </div>
        </div>

        {/* Opportunities */}
        <div id="consultation">
          <div className="pad" style={{maxWidth:'1440px',margin:'0 auto',padding:'88px 32px',display:'flex',flexWrap:'wrap',gap:'48px 80px',alignItems:'flex-start'}}>
            <div style={{flex:'1 1 340px',minWidth:0,maxWidth:'440px'}}>
              <h2 className="h2" style={{margin:'0 0 24px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'40px',lineHeight:1.18,fontWeight:400}}>What Opportunities Are You Looking For in Qatar?</h2>
              <div style={{width:'120px',height:'1px',background:'#0E1A24',margin:'0 0 24px'}}></div>
              <p style={{margin:0,fontSize:'18px',color:'#3A4651'}}>Qatar offers opportunities across multiple industries. Every business has different needs, so each consultation is tailored to your specific situation.</p>
            </div>
            <div style={{flex:'2 1 520px',minWidth:0,display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:'0 48px',borderBottom:'1px solid #C9CDD1'}}>
              {industries.map((ind) => (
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
              <h2 className="h2" style={{margin:'0 0 24px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'40px',lineHeight:1.18,fontWeight:400}}>Make Your Next Business Move With Clarity</h2>
              <div style={{width:'120px',height:'1px',background:'#FFFFFF'}}></div>
            </div>
            <div style={{flex:'2 1 520px',minWidth:0,display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))',gap:'48px'}}>
              {[
                'An initial assessment of your business idea or existing company.',
                'Relevant opportunities in the Qatari market.',
                'Market conditions, potential challenges, and entry considerations.',
                'Possible partners, institutions, and business development directions.',
                'Practical next steps based on your objectives.',
              ].map((text, i) => (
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
              <h2 className="h2" style={{margin:'0 0 24px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'40px',lineHeight:1.18,fontWeight:400}}>Meet Your Consultant</h2>
              <div style={{width:'120px',height:'1px',background:'#0E1A24',margin:'0 0 24px'}}></div>
              <div style={{fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'24px',color:ACCENT}}>Begarys Otarov</div>
            </div>
            <div style={{flex:'2 1 520px',minWidth:0,maxWidth:'720px'}}>
              <p style={{margin:'0 0 24px',fontSize:'21px',lineHeight:1.55,fontWeight:400}}>I am a business development consultant based in Doha, Qatar, working with entrepreneurs and companies exploring opportunities in the Qatari and wider GCC markets.</p>
              <p style={{margin:'0 0 32px',color:'#3A4651'}}>Through my work with G2M International Consulting, I focus on connecting international businesses with relevant market opportunities and strategic partners.</p>
              <div style={{borderTop:'1px solid #C9CDD1',paddingTop:'20px',fontSize:'17px',color:'#3A4651'}}><span style={{fontWeight:600,color:'#0E1A24'}}>Languages</span>&nbsp;&nbsp;Kazakh | Russian | English | Arabic | Turkish</div>
            </div>
          </div>
        </div>

        {/* Clients */}
        <div style={{background:'#F0F0F0'}}>
          <div style={{maxWidth:'1440px',margin:'0 auto',padding:'0 32px 88px'}}>
            <h2 className="h2" style={{margin:'0 0 40px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'40px',lineHeight:1.18,fontWeight:400}}>Our Clients</h2>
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
            <h2 className="h2" style={{margin:'0 0 56px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'40px',lineHeight:1.18,fontWeight:400}}>How It Works</h2>
            <div style={{display:'flex',flexWrap:'wrap',gap:'40px 56px',borderTop:'1px solid #0E1A24',paddingTop:'40px'}}>
              {[
                { num: '01', title: 'Book', desc: 'Choose a convenient time for your consultation.' },
                { num: '02', title: 'Prepare', desc: 'Share a brief description of your business and objectives.' },
                { num: '03', title: 'Meet', desc: 'Join a private 30-minute online consultation.' },
              ].map((step) => (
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
            <h2 className="h2" style={{margin:'0 0 40px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'40px',lineHeight:1.18,fontWeight:400}}>Frequently Asked Questions</h2>
            {[
              { q: 'Who is this consultation for?', a: 'For entrepreneurs, investors, and companies interested in exploring business opportunities in Qatar.' },
              { q: 'Is the consultation industry-specific?', a: 'No. We can discuss businesses across different industries.' },
              { q: 'How long is the consultation?', a: '30 minutes.' },
              { q: 'How much does it cost?', a: '$100 per consultation.' },
              { q: 'Is this an online meeting?', a: 'Yes. The consultation takes place online.' },
            ].map((item, i, arr) => (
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
              <h2 className="h2" style={{margin:'28px 0 20px',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'44px',lineHeight:1.15,fontWeight:400}}>Let's Explore Your Business Opportunities in Qatar.</h2>
              <p style={{margin:0,fontSize:'20px',color:'#D5DBE0'}}>Bring your idea, business challenge, or expansion plans. Let's discuss the possibilities.</p>
              <div style={{maxWidth:'400px',marginTop:'40px',border:'1px solid #FFFFFF',padding:'36px 32px'}}>
                <div style={{display:'flex',alignItems:'baseline',gap:'10px',marginBottom:'24px'}}><span className="bigprice" style={{fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'52px',lineHeight:1,fontWeight:600}}>$100</span><span style={{fontSize:'17px',color:'#D5DBE0'}}>/ 30 minutes</span></div>
                <div style={{fontSize:'16px',color:'#D5DBE0',margin:'0 0 28px'}}>Pay online, then choose a time that suits you.</div>
                <a className="btn" href={PAY_URL} style={{display:'block',textAlign:'center',background:'#FFFFFF',color:'#0E1A24',padding:'18px 28px',fontSize:'18px',fontWeight:600}}>Book Your Consultation</a>
                <div style={{marginTop:'20px',paddingTop:'20px',borderTop:'1px solid rgba(255,255,255,0.2)',fontSize:'15px',color:'#D5DBE0',textAlign:'center'}}>
                  <div style={{marginBottom:'10px'}}>Or pay via Kaspi Gold:</div>
                  <button
                    onClick={() => { navigator.clipboard.writeText('77770106219'); alert('Number copied! Open Kaspi app → Transfers → Paste number'); }}
                    style={{background:'#F14635',color:'#FFFFFF',border:'none',padding:'14px 24px',fontSize:'16px',fontWeight:600,borderRadius:'8px',cursor:'pointer'}}
                  >
                    +7 777 010 62 19 — Copy
                  </button>
                </div>
              </div>
            </div>
            <div className="cal" style={{flex:'0 1 460px',minWidth:'300px',color:'#0E1A24',background:'#FFFFFF',border:'1px solid #C9CDD1',borderRadius:'28px',overflow:'hidden',boxShadow:'0 18px 50px rgba(14,26,36,.10)'}}>
              <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:'12px',padding:'22px 28px',background:'#F4F6F7',borderBottom:'1px solid #DDE1E4'}}>
                <div style={{fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'30px',fontWeight:600,lineHeight:1.1,letterSpacing:'-0.01em'}}>Pick a time</div>
                <div style={{border:'1px solid #C9CDD1',background:'#FFFFFF',borderRadius:'999px',padding:'8px 16px',fontSize:'14px',fontWeight:400,whiteSpace:'nowrap'}}>Times in GMT+3</div>
              </div>
              <div style={{padding:'32px 28px 12px'}}>
                <div style={{textAlign:'center',fontFamily:"'Noto Serif Display',Georgia,serif",fontSize:'26px',fontWeight:600,marginBottom:'24px'}}>Select a Day</div>
                <div style={{textAlign:'center',fontSize:'16px',fontWeight:600,marginBottom:'20px'}}>{monthName} {y}</div>
                <div style={{display:'grid',gridTemplateColumns:'repeat(7,minmax(0,1fr))',justifyItems:'center',marginBottom:'10px',fontSize:'13px',fontWeight:400,color:'#55606A'}}>
                  <div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div><div>Sun</div>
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
                  <div style={{fontSize:'15px',fontWeight:600,marginBottom:'6px'}}>Time zone</div>
                  <div style={{display:'flex',alignItems:'center',gap:'8px',fontSize:'16px',fontWeight:400}}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0E1A24" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="M2 12h20M12 2c3 3 4.5 6.5 4.5 10S15 19 12 22c-3-3-4.5-6.5-4.5-10S9 5 12 2Z"></path></svg>
                    Doha, Arabia Standard Time
                  </div>
                </div>
              </div>
              <div style={{marginTop:'20px',padding:'20px 28px 24px',borderTop:'1px solid #DDE1E4',fontSize:'14px',lineHeight:1.6,color:'#55606A'}}>Choose a day and you will pick your time in my Google Calendar. Link not opening? Message <a href="https://t.me/mullaum" style={{color:ACCENT,textDecoration:'underline'}}>@mullaum</a> on Telegram.</div>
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
              <div style={{fontSize:'16px',color:'#3A4651',marginBottom:'18px'}}>Business Consulting | Doha, Qatar</div>
              <div style={{fontSize:'14px',lineHeight:1.65,color:'#55606A',maxWidth:'460px'}}>Consultations are advisory. Decisions on licences, incentives and approvals are made by Qatari authorities.</div>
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
