import React, { useState, useEffect, useRef, useLayoutEffect } from 'react';
import { Apple, Play, Download } from 'lucide-react';

const LINKS = {
  android: "https://play.google.com/store/apps/details?id=com.egyptpost.easypay&hl=en",
  ios: "https://apps.apple.com/eg/app/easy-pay-%D8%A7%D9%8A%D8%B2%D9%8A-%D8%A8%D8%A7%D9%8A/id1474967348"
};

const ASSETS = {
  logo: "https://res.cloudinary.com/dqypii8pv/image/upload/f_auto,q_auto:eco,w_360,c_limit/v1784136486/Untitled_design_d9ca7x.png",
  phone: "https://res.cloudinary.com/dqypii8pv/image/upload/f_auto,q_auto:good,w_760,c_limit/v1784135503/Untitled_design_m9rm6t.png",
  heroCard: { id: "prepaid", src: "https://res.cloudinary.com/dqypii8pv/image/upload/f_auto,q_auto:good,w_720,c_limit/v1784137196/Gold_-_3_ljtmdj.png", alt: "Visa Prepaid Easy Pay" },
  cards: [
    { id: "meeza", src: "https://res.cloudinary.com/dqypii8pv/image/upload/f_auto,q_auto:eco,w_680,c_limit/v1784137198/Gold_-_2_enzxwg.png", alt: "Meeza Card" },
    { id: "classic", src: "https://res.cloudinary.com/dqypii8pv/image/upload/f_auto,q_auto:eco,w_680,c_limit/v1784137194/Gold_-_5_qvzbgj.png", alt: "Visa Debit Classic" },
    { id: "gold", src: "https://res.cloudinary.com/dqypii8pv/image/upload/f_auto,q_auto:eco,w_680,c_limit/v1784137431/Gold_ttaazy.png", alt: "Visa Debit Gold" },
    { id: "platinum", src: "https://res.cloudinary.com/dqypii8pv/image/upload/f_auto,q_auto:eco,w_680,c_limit/v1784137196/Gold_-_4_vqxj6d.png", alt: "Visa Platinum" }
  ]
};

const CONTENT = {
  hero: {
    title: { line1: "مع Easy Pay..", line2: "معاملاتك أسهل", line3: "من موبايلك" },
    body: "حوّل واستقبل فلوس، ادفع فواتيرك ومشترياتك بسهولة من خلال تطبيق Easy Pay.",
    cta: "حمّل التطبيق الآن"
  },
  features: [
    { num: "01", title: "حوّل فلوس فورًا", desc: "أرسل حوالات فورية بسهولة." },
    { num: "02", title: "استقبل حوالاتك", desc: "استقبل الحوالات مباشرة." },
    { num: "03", title: "ادفع فواتيرك", desc: "أنجز مدفوعاتك من التطبيق." },
    { num: "04", title: "ادفع بالـ QR", desc: "ادفع مشترياتك من موبايلك عند التجار المشاركين." }
  ],
  final: {
    headline: "جاهز تخلي معاملاتك أسهل؟",
    body: "حمّل Easy Pay الآن وابدأ استخدام خدماتك من موبايلك."
  },
  footer: "© " + new Date().getFullYear() + " البريد المصري - جميع الحقوق محفوظة."
};

const useDeviceDetect = () => {
  const [device, setDevice] = useState('unknown');
  useEffect(() => {
    const ua = navigator.userAgent;
    if (/android/i.test(ua)) setDevice('android');
    else if (/iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) setDevice('ios');
    else setDevice('desktop');
  }, []);
  return device;
};

const useGSAP = () => {
  const [gsapLoaded, setGsapLoaded] = useState(false);
  useEffect(() => {
    if (window.gsap && window.ScrollTrigger) {
      setGsapLoaded(true);
      return;
    }
    const scriptGsap = document.createElement('script');
    scriptGsap.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js";
    scriptGsap.async = true;
    const scriptScroll = document.createElement('script');
    scriptScroll.src = "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js";
    scriptScroll.async = true;
    scriptGsap.onload = () => document.body.appendChild(scriptScroll);
    scriptScroll.onload = () => {
      window.gsap.registerPlugin(window.ScrollTrigger);
      setGsapLoaded(true);
    };
    document.body.appendChild(scriptGsap);
    return () => {
      if (document.body.contains(scriptGsap)) document.body.removeChild(scriptGsap);
      if (document.body.contains(scriptScroll)) document.body.removeChild(scriptScroll);
    };
  }, []);
  return gsapLoaded;
};

const SmartCTA = ({ device, className = '', isSticky = false }) => {
  const isDesktop = device === 'desktop' || device === 'unknown';
  const baseStyle = "group relative inline-flex items-center justify-center gap-3 font-bold rounded-full overflow-hidden transition-transform duration-300 transform active:scale-95 focus:outline-none";
  const colorStyle = "bg-[#12A9E0] text-white";
  const sizeStyle = isSticky ? "px-6 py-4 text-base w-full shadow-[0_10px_25px_rgba(0,0,0,0.15)]" : "px-8 py-4 lg:px-10 lg:py-5 text-lg w-full sm:w-auto shadow-lg hover:shadow-xl hover:shadow-[#12A9E0]/20";

  if (isDesktop && !isSticky) {
    return (
      <div className={`flex flex-col sm:flex-row gap-4 w-full sm:w-auto ${className}`}>
        <a href={LINKS.android} target="_blank" rel="noopener noreferrer" className={`${baseStyle} bg-white text-[#0B1730] hover:bg-slate-50 px-8 py-4`}>
          <Play className="w-5 h-5 text-[#12A9E0]" /><span>Google Play</span>
        </a>
        <a href={LINKS.ios} target="_blank" rel="noopener noreferrer" className={`${baseStyle} ${colorStyle} px-8 py-4`}>
          <Apple className="w-5 h-5 mb-1" /><span>App Store</span>
        </a>
      </div>
    );
  }
  const link = device === 'ios' ? LINKS.ios : LINKS.android;
  const Icon = device === 'ios' ? Apple : Download;
  return (
    <a href={link} target="_blank" rel="noopener noreferrer" className={`${baseStyle} ${colorStyle} ${sizeStyle} ${className}`}>
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></span>
      <Icon className="w-6 h-6 relative z-10" /><span className="relative z-10">{CONTENT.hero.cta}</span>
    </a>
  );
};

export default function App() {
  const device = useDeviceDetect();
  const gsapLoaded = useGSAP();
  const mainRef = useRef(null);
  const ctaObserverRef = useRef(null);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setShowSticky(!entry.isIntersecting && window.scrollY > window.innerHeight * 0.7),
      { threshold: 0 }
    );
    if (ctaObserverRef.current) observer.observe(ctaObserverRef.current);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!gsapLoaded) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let ctx = window.gsap.context(() => {
      const gsap = window.gsap;
      gsap.fromTo(".hero-phone-img", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4, ease: "power3.out" });
      gsap.fromTo(".hero-easypay-card", { y: 40, opacity: 0, scale: 0.95, rotation: 3 }, { y: 0, opacity: 1, scale: 1, rotation: 0, duration: 1.4, delay: 0.15, ease: "power3.out" });
      gsap.fromTo(".hero-text", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.15, ease: "power3.out", delay: 0.1 });

      let mm = gsap.matchMedia();
      mm.add({ isDesktop: "(min-width: 1024px)", isMobile: "(max-width: 1023px)" }, (context) => {
        let { isDesktop, isMobile } = context.conditions;
        const scrollDuration = window.innerHeight * (isDesktop ? 5 : 4.2);
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ".cinematic-pin", start: "top top", end: () => `+=${scrollDuration}`, scrub: isDesktop ? 1.2 : 0.65, pin: true, anticipatePin: 1 }
        });
        gsap.set(".campaign-card", { opacity: 0 });
        gsap.set(".feature-copy", { opacity: 0, y: 20 });
        tl.addLabel("heroExit", "+=0.1");
        tl.to(".hero-text", { opacity: 0, y: -20, duration: 0.6, ease: "power2.inOut" }, "heroExit");
        tl.to(".hero-phone-img", { opacity: 0, y: isMobile ? 30 : 0, x: isDesktop ? "-15vw" : "0", scale: 0.95, duration: 0.8, ease: "power2.inOut" }, "heroExit");
        tl.to(".hero-easypay-card", { opacity: 0, y: isMobile ? -20 : -10, x: isDesktop ? "10vw" : "0", scale: 0.95, rotation: isMobile ? -3 : 3, duration: 0.8, ease: "power2.inOut" }, "heroExit");
        tl.to(".scene-2-container", { opacity: 1, duration: 0.1 }, "heroExit+=0.4");

        if (isMobile) {
          tl.addLabel("cardsStart", "heroExit+=0.6");
          CONTENT.features.forEach((feat, index) => {
            const activeCardIdx = index;
            const featLabel = `feature${index + 1}`;
            tl.addLabel(featLabel, `cardsStart+=${index * 1.8}`);
            if (index > 0) tl.to(`.card-${index - 1}`, { opacity: 0, x: -30, y: -15, rotation: -4, scale: 0.95, duration: 0.6, ease: "power2.inOut" }, featLabel);
            tl.fromTo(`.card-${activeCardIdx}`, { opacity: 0, x: 30, y: 15, rotation: 4, scale: 0.95 }, { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1, duration: 0.8, ease: "power3.out" }, `${featLabel}+=0.15`);
            tl.fromTo(`.feature-${index}`, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, `${featLabel}+=0.3`);
            tl.to(`.feature-${index}`, { opacity: 1, duration: 1.0 }, `${featLabel}+=0.9`);
            if (index < CONTENT.features.length - 1) {
              tl.to(`.feature-${index}`, { opacity: 0, y: -15, duration: 0.5, ease: "power2.inOut" }, `${featLabel}+=1.6`);
            } else {
              tl.addLabel("endScene", `${featLabel}+=1.8`);
              tl.to(`.feature-${index}`, { opacity: 0, duration: 0.5 }, "endScene");
              tl.to(`.card-${activeCardIdx}`, { opacity: 0, y: -20, scale: 0.95, duration: 0.6 }, "endScene");
            }
          });
        } else {
          tl.addLabel("fanOpen", "heroExit+=0.5");
          const desktopFan = [
            { x: -280, y: 25, rot: -8 }, { x: -100, y: 5, rot: -3 },
            { x: 100, y: 5, rot: 3 }, { x: 280, y: 25, rot: 8 }
          ];
          desktopFan.forEach((setting, i) => {
            tl.fromTo(`.card-${i}`, { opacity: 0, scale: 0.8, x: "-15vw", y: 0, rotation: 0 },
              { opacity: 1, x: `calc(15vw + ${setting.x}px)`, y: setting.y, rotation: setting.rot, scale: 0.95, duration: 1.2, ease: "power3.inOut" }, "fanOpen");
          });
          CONTENT.features.forEach((feat, index) => {
            const featLabel = `feat${index}`;
            tl.addLabel(featLabel, `fanOpen+=${index * 1.8 + 0.8}`);
            tl.to(".campaign-card", {
              opacity: (i) => i === index ? 1 : 0.6,
              scale: (i) => i === index ? 1.03 : 0.95,
              y: (i) => i === index ? desktopFan[i].y - 15 : desktopFan[i].y,
              duration: 0.8, ease: "power2.out"
            }, featLabel);
            tl.fromTo(`.feature-${index}`, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" }, featLabel);
            tl.to(`.feature-${index}`, { opacity: 1, duration: 1.0 }, `${featLabel}+=0.6`);
            if (index < CONTENT.features.length - 1) {
              tl.to(`.feature-${index}`, { opacity: 0, y: -15, duration: 0.5 }, `${featLabel}+=1.6`);
            } else {
              tl.addLabel("endScene", `${featLabel}+=1.6`);
              tl.to(`.feature-${index}`, { opacity: 0, duration: 0.5 }, "endScene");
              tl.to(".campaign-card", { opacity: 0, scale: 0.8, duration: 0.8 }, "endScene");
            }
          });
        }
      });
    }, mainRef);
    return () => ctx.revert();
  }, [gsapLoaded]);

  useEffect(() => {
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    document.title = "Easy Pay | حمّل تطبيق إيزي باي";
  }, []);

  return (
    <div ref={mainRef} className="font-['Alexandria',sans-serif] bg-[#0B1730] text-white selection:bg-[#12A9E0] selection:text-white overflow-x-hidden relative min-h-screen">
      <div className="cinematic-pin w-full min-h-[100svh] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1730] via-[#0D1C38] to-[#0B1730] -z-10"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vw] lg:w-[60vw] lg:h-[60vw] bg-[#12A9E0] opacity-[0.05] blur-[120px] rounded-full -z-10 pointer-events-none"></div>
        <header className="absolute top-6 right-6 lg:top-10 lg:right-12 z-50 pointer-events-auto">
          <img src={ASSETS.logo} alt="Egypt Post" className="w-[clamp(110px,30vw,150px)] h-auto object-contain" />
        </header>
        <div className="w-full min-h-[100svh] flex flex-col pt-[92px] sm:pt-[110px] lg:pt-[clamp(100px,15vh,120px)] px-5 sm:px-6 lg:px-12 max-w-7xl mx-auto relative z-30">
          <div className="hero-text flex-none max-w-2xl relative">
            <h1 className="flex flex-col gap-2 md:gap-3 font-bold text-white mb-6 tracking-tight pointer-events-auto" style={{ fontSize: 'clamp(2.15rem, 9vw, 4.5rem)', lineHeight: 1.22 }}>
              <span className="block">{CONTENT.hero.title.line1}</span>
              <span className="block text-white/95">{CONTENT.hero.title.line2}</span>
              <span className="block text-white/95">{CONTENT.hero.title.line3}</span>
            </h1>
            <p className="text-[15px] sm:text-lg lg:text-2xl font-light text-slate-300 leading-[1.9] mb-6 sm:mb-8 lg:mb-10 max-w-lg pointer-events-auto">{CONTENT.hero.body}</p>
            <div ref={ctaObserverRef} className="pointer-events-auto inline-block"><SmartCTA device={device} /></div>
          </div>
          <div className="hero-visual flex-1 w-full flex flex-col justify-end items-center mt-3 sm:mt-8 lg:absolute lg:right-12 lg:top-[15vh] lg:h-[70vh] lg:mt-0 lg:w-auto lg:items-start pointer-events-none pb-4 lg:pb-0">
            <div className="relative flex items-center justify-center w-full max-w-[400px] mx-auto lg:max-w-none">
              <img src={ASSETS.heroCard.src} alt={ASSETS.heroCard.alt} className="hero-easypay-card absolute z-20 w-[65%] lg:w-[300px] top-[10%] -right-[5%] lg:-right-10 object-contain drop-shadow-[0_20px_45px_rgba(0,0,0,0.25)] will-change-transform" />
              <img src={ASSETS.phone} alt="Easy Pay App" className="hero-phone-img relative z-10 w-[85%] lg:w-[380px] object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.28)] will-change-transform" />
            </div>
          </div>
        </div>
        <div className="scene-2-container absolute inset-0 z-40 pointer-events-none opacity-0 flex flex-col items-center pt-[clamp(150px,22svh,220px)] pb-[max(150px,16svh)] lg:pt-0 lg:pb-0 lg:block">
          <div className="card-anchor relative w-[clamp(250px,76vw,350px)] aspect-[1.586/1] flex-shrink-0 lg:absolute lg:top-1/2 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:w-[400px]">
            {ASSETS.cards.map((card, index) => <img key={card.id} src={card.src} alt={card.alt} className={`campaign-card card-${index} absolute top-0 left-0 w-full h-full object-contain drop-shadow-[0_20px_45px_rgba(0,0,0,0.25)] will-change-transform lg:left-1/2 lg:-translate-x-1/2`} />)}
          </div>
          <div className="text-anchor relative flex-1 w-full px-6 mt-[clamp(24px,4vh,48px)] lg:absolute lg:bottom-0 lg:left-0 lg:w-[450px] lg:h-full lg:mt-0 lg:px-12">
            <div className="relative w-full h-full lg:h-auto lg:top-1/2 lg:-translate-y-1/2">
              {CONTENT.features.map((feature, i) => (
                <div key={i} className={`feature-copy feature-${i} absolute top-0 right-0 w-full text-center lg:text-left opacity-0`}>
                  <div className="text-[#12A9E0] font-bold text-[5rem] lg:text-[7rem] opacity-[0.12] mb-[-30px] lg:mb-[-40px] pr-2 leading-none">{feature.num}</div>
                  <h2 className="text-2xl sm:text-3xl lg:text-5xl font-bold text-white mb-2 lg:mb-4 drop-shadow-md">{feature.title}</h2>
                  <p className="text-lg sm:text-xl lg:text-2xl font-light text-slate-300 drop-shadow-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <section className="relative z-20 bg-[#0B1730] pt-32 pb-[15vh] lg:pb-32 px-6 overflow-hidden flex flex-col items-center text-center border-t border-slate-800/50">
        <img src={ASSETS.logo} alt="Egypt Post" className="w-[clamp(100px,25vw,140px)] h-auto object-contain mb-10 opacity-[0.85]" />
        <h2 className="text-4xl lg:text-6xl font-bold text-white mb-6 tracking-tight relative z-10">{CONTENT.final.headline}</h2>
        <p className="text-xl lg:text-2xl text-slate-400 font-light mb-12 max-w-2xl relative z-10">{CONTENT.final.body}</p>
        <div className="relative z-10"><SmartCTA device={device} /></div>
      </section>
      <footer className="relative z-20 bg-[#081226] py-8 pb-32 lg:pb-8 px-6 text-center text-slate-500 text-sm font-light"><p>{CONTENT.footer}</p></footer>
      <div className={`fixed bottom-0 left-0 w-full z-50 p-4 bg-[#0B1730]/95 backdrop-blur-xl border-t border-slate-800/50 transition-transform duration-500 ease-[cubic-bezier(0.3,1,0.3,1)] pb-[max(env(safe-area-inset-bottom),1rem)] lg:hidden ${showSticky ? 'translate-y-0' : 'translate-y-full'}`}>
        <SmartCTA device={device} isSticky={true} />
      </div>
    </div>
  );
}
