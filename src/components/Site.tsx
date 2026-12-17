'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react';
import { content, type Locale } from '@/lib/content';

type PublicService = { id:string; name_ar:string; name_en:string; description_ar:string; description_en:string; price_syp:number; duration_minutes:number };

export default function Site() {
  const [services, setServices] = useState<PublicService[]>([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [locale, setLocale] = useState<Locale>('ar');
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[locale];
  const isAr = locale === 'ar';
  const ids = ['experience', 'services', 'work', 'about'];
  useEffect(() => { document.documentElement.lang = locale; document.documentElement.dir = isAr ? 'rtl' : 'ltr'; }, [locale, isAr]);
  useEffect(() => { let active = true; fetch('/api/public/services', { cache: 'no-store' }).then(async r => { const data = await r.json(); if (!r.ok) throw new Error('services unavailable'); if (active) setServices(data.services || []); }).catch(() => { if (active) setServices([]); }).finally(() => { if (active) setServicesLoading(false); }); return () => { active = false; }; }, []);
  return <main dir={isAr ? 'rtl' : 'ltr'} lang={locale}>
    <header className="site-header">
      <button className="icon-button menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
      <Link href="/" className="wordmark" aria-label="Rawan HairStyle home">rawan <span>hair</span>style</Link>
      <nav id="primary-navigation" className={`desktop-nav ${menuOpen ? 'mobile-open' : ''}`}>
        {t.nav.map((item, i) => <a key={item} href={`#${ids[i]}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
        <Link className="mobile-book" href="/booking">{t.book}<ArrowUpRight size={15}/></Link>
      </nav>
      <div className="header-actions">
        <button className="language-switch" onClick={() => setLocale(isAr ? 'en' : 'ar')} aria-label="Switch language">{isAr ? 'EN' : 'عربي'}</button>
        <Link href="/booking" className="header-book">{t.book}<ArrowUpRight size={15}/></Link>
      </div>
    </header>

    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <span className="eyebrow"><i/> {t.eyebrow}</span>
        <h1 id="hero-title">{t.heroTitle.split('\n').map((line, i) => <span key={i}>{line}</span>)}</h1>
        <p>{t.heroText}</p>
        <div className="hero-actions"><Link href="/booking" className="button button-dark">{t.book}<ArrowUpRight size={16}/></Link><a href="#experience" className="text-link">{t.explore}<ArrowDown size={15}/></a></div>
        <span className="hero-index">01 — 04</span>
      </div>
      <div className="hero-visual" role="img" aria-label="Editorial campaign image placeholder for Rawan HairStyle">
        <div className="hero-image-placeholder"><span className="image-kicker">CAMPAIGN IMAGE</span><span className="image-title">The beauty<br/>of being you.</span><span className="image-caption">RAWAN HAIRSTYLE · LATAKIA</span></div>
        <span className="hero-side-note">HAIR · BEAUTY · ARTISTRY</span>
      </div>
      <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><span>LATAKIA · SYRIA</span></div>
    </section>

    <section className="intro section-pad" id="experience">
      <div className="section-label"><span>01</span><span>{t.introEyebrow}</span></div>
      <div className="intro-content"><h2>{t.introTitle.split('\n').map((line,i)=><span key={i}>{line}</span>)}</h2><div className="intro-aside"><span className="ornament">✳</span><p>{t.introText}</p></div></div>
    </section>

    <section className="services section-pad" id="services">
      <div className="section-heading"><div><span className="eyebrow">{t.servicesEyebrow}</span><h2>{t.servicesTitle.split('\n').map((line,i)=><span key={i}>{line}</span>)}</h2></div><p>{t.servicesText}</p></div>
      {services.length ? <div className="service-list">{services.map((service, i) => <article className="service-row" key={service.id}><span className="service-index">{String(i + 1).padStart(2, '0')}</span><div className="service-copy"><h3>{isAr ? service.name_ar : service.name_en}</h3>{(isAr ? service.description_ar : service.description_en) && <p>{isAr ? service.description_ar : service.description_en}</p>}</div><span className="service-duration">{service.duration_minutes} {isAr ? 'دقيقة' : 'min'}</span><strong className="service-price">{new Intl.NumberFormat('en-US').format(Number(service.price_syp))} <small>ل.س</small></strong></article>)}</div> : <div className="empty-editorial"><span>✳</span><p>{servicesLoading ? (isAr ? 'جارٍ تحميل قائمة الخدمات…' : 'Loading the service menu…') : t.servicesEmpty}</p><Link href="/booking" className="text-link">{t.book}<ArrowUpRight size={15}/></Link></div>}
    </section>

    <section className="portfolio section-pad" id="work">
      <div className="section-heading"><div><span className="eyebrow">{t.workEyebrow}</span><h2>{t.workTitle.split('\n').map((line,i)=><span key={i}>{line}</span>)}</h2></div><p>{t.workText}</p></div>
      <div className="portfolio-placeholder"><span>YOUR WORK, BEAUTIFULLY TOLD.</span><p>{t.workEmpty}</p></div>
    </section>

    <section className="about section-pad" id="about">
      <div className="about-image"><span>RAWAN<br/>HAIRSTYLE</span></div>
      <div className="about-copy"><span className="eyebrow">{t.aboutEyebrow}</span><h2>{t.aboutTitle}</h2><p>{t.aboutText}</p><span className="signature">Rawan HairStyle</span></div>
    </section>

    <section className="experience-band section-pad"><span className="eyebrow">{t.experienceEyebrow}</span><h2>{t.experienceTitle.split('\n').map((line,i)=><span key={i}>{line}</span>)}</h2><p>{t.experienceText}</p></section>

    <section className="booking-cta section-pad"><div><span className="eyebrow">A MOMENT FOR YOURSELF</span><h2>{t.ctaTitle.split('\n').map((line,i)=><span key={i}>{line}</span>)}</h2><p>{t.ctaText}</p><Link href="/booking" className="button button-light">{t.book}<ArrowUpRight size={16}/></Link></div><div className="cta-mark">R<span>.</span></div></section>

    <footer className="site-footer"><Link href="/" className="wordmark">rawan <span>hair</span>style</Link><span>{t.footerNote}</span><span>{t.location}</span><span>© {new Date().getFullYear()} {t.rights}</span></footer>
    <Link href="/booking" className="mobile-booking-bar">{t.book}<ArrowUpRight size={17}/></Link>
  </main>;
}
