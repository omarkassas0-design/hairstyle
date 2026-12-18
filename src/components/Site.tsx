'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, Menu, X } from 'lucide-react';
import { content, type Locale } from '@/lib/content';

type PublicService = {
  id: string;
  name_ar: string;
  name_en: string;
  description_ar: string;
  description_en: string;
  price_syp: number;
  duration_minutes: number;
};

function ServiceSkeleton({ index }: { index: number }) {
  return (
    <div className="service-row service-skeleton" aria-hidden="true">
      <span className="skeleton skeleton-index" />
      <div className="service-copy">
        <span className={`skeleton skeleton-title skeleton-title-${index % 3}`} />
        <span className="skeleton skeleton-description" />
      </div>
      <span className="skeleton skeleton-duration" />
      <span className="skeleton skeleton-price" />
    </div>
  );
}

export default function Site() {
  const [services, setServices] = useState<PublicService[]>([]);
  const [servicesLoading, setServicesLoading] = useState(true);
  const [locale, setLocale] = useState<Locale>('ar');
  const [menuOpen, setMenuOpen] = useState(false);
  const [pageReady, setPageReady] = useState(false);

  const t = content[locale];
  const isAr = locale === 'ar';
  const ids = ['experience', 'services', 'work', 'about'];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';
  }, [locale, isAr]);

  useEffect(() => {
    let active = true;
    const revealPage = window.setTimeout(() => {
      if (active) setPageReady(true);
    }, 80);

    fetch('/api/public/services', { cache: 'no-store' })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) throw new Error('Services unavailable');
        if (active) setServices(Array.isArray(data.services) ? data.services : []);
      })
      .catch(() => {
        if (active) setServices([]);
      })
      .finally(() => {
        if (active) setServicesLoading(false);
      });

    return () => {
      active = false;
      window.clearTimeout(revealPage);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', closeOnEscape);
    return () => document.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <main className={`site-shell ${pageReady ? 'page-ready' : 'page-entering'}`} dir={isAr ? 'rtl' : 'ltr'} lang={locale}>
      <a className="skip-link" href="#main-content">{isAr ? 'تجاوز إلى المحتوى' : 'Skip to content'}</a>

      <header className="site-header">
        <button
          className="icon-button menu-toggle"
          type="button"
          aria-label={menuOpen ? (isAr ? 'إغلاق القائمة' : 'Close menu') : (isAr ? 'فتح القائمة' : 'Open menu')}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <Link href="/" className="wordmark" aria-label="Rawan HairStyle home">
          rawan <span>hair</span>style
        </Link>

        <nav id="primary-navigation" className={`desktop-nav ${menuOpen ? 'mobile-open' : ''}`} aria-label={isAr ? 'القائمة الرئيسية' : 'Main navigation'}>
          {t.nav.map((item, index) => (
            <a key={item} href={`#${ids[index]}`} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <Link className="mobile-book" href="/booking" onClick={() => setMenuOpen(false)}>
            {t.book}<ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </nav>

        <div className="header-actions">
          <button
            className="language-switch"
            type="button"
            onClick={() => setLocale(isAr ? 'en' : 'ar')}
            aria-label={isAr ? 'Switch language to English' : 'تغيير اللغة إلى العربية'}
          >
            {isAr ? 'EN' : 'عربي'}
          </button>
          <Link href="/booking" className="header-book">
            {t.book}<ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </header>

      <div id="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <span className="eyebrow"><i aria-hidden="true" />{t.eyebrow}</span>
            <h1 id="hero-title">{t.heroTitle.split('\n').map((line, index) => <span key={index}>{line}</span>)}</h1>
            <p>{t.heroText}</p>
            <div className="hero-actions">
              <Link href="/booking" className="button button-dark">{t.book}<ArrowUpRight size={16} aria-hidden="true" /></Link>
              <a href="#experience" className="text-link">{t.explore}<ArrowDown size={15} aria-hidden="true" /></a>
            </div>
            <span className="hero-index">01 — 04</span>
          </div>

          <div className="hero-visual" aria-label={isAr ? 'مساحة الصورة الرئيسية للصالون' : 'Salon campaign image area'}>
            <div className="hero-image-placeholder">
              <span className="image-kicker">CAMPAIGN IMAGE</span>
              <span className="image-title">The beauty<br />of being you.</span>
              <span className="image-caption">RAWAN HAIRSTYLE · LATAKIA</span>
            </div>
            <span className="hero-side-note">HAIR · BEAUTY · ARTISTRY</span>
          </div>
          <div className="hero-bottom">
            <span>{isAr ? 'اكتشفي التفاصيل' : 'SCROLL TO DISCOVER'}</span>
            <span>LATAKIA · SYRIA</span>
          </div>
        </section>

        <section className="intro section-pad" id="experience">
          <div className="section-label"><span>01</span><span>{t.introEyebrow}</span></div>
          <div className="intro-content">
            <h2>{t.introTitle.split('\n').map((line, index) => <span key={index}>{line}</span>)}</h2>
            <div className="intro-aside"><span className="ornament" aria-hidden="true">✳</span><p>{t.introText}</p></div>
          </div>
        </section>

        <section className="services section-pad" id="services" aria-labelledby="services-title">
          <div className="section-heading">
            <div>
              <span className="eyebrow">{t.servicesEyebrow}</span>
              <h2 id="services-title">{t.servicesTitle.split('\n').map((line, index) => <span key={index}>{line}</span>)}</h2>
            </div>
            <p>{t.servicesText}</p>
          </div>

          {servicesLoading ? (
            <div className="service-list" aria-label={isAr ? 'جارٍ تحميل الخدمات' : 'Loading services'} aria-busy="true">
              {[0, 1, 2, 3].map((index) => <ServiceSkeleton key={index} index={index} />)}
              <p className="loading-status" role="status">
                <span className="loading-dot" aria-hidden="true" />
                {isAr ? 'عم نجهّز قائمة الخدمات…' : 'Preparing the service menu…'}
              </p>
            </div>
          ) : services.length > 0 ? (
            <div className="service-list">
              {services.map((service, index) => (
                <article className="service-row" key={service.id}>
                  <span className="service-index">{String(index + 1).padStart(2, '0')}</span>
                  <div className="service-copy">
                    <h3>{isAr ? service.name_ar : service.name_en}</h3>
                    {(isAr ? service.description_ar : service.description_en) && (
                      <p>{isAr ? service.description_ar : service.description_en}</p>
                    )}
                  </div>
                  <span className="service-duration">{service.duration_minutes} {isAr ? 'دقيقة' : 'min'}</span>
                  <strong className="service-price">
                    {new Intl.NumberFormat('en-US').format(Number(service.price_syp))}
                    <small> ل.س</small>
                  </strong>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-editorial">
              <span aria-hidden="true">✳</span>
              <p>{t.servicesEmpty}</p>
              <Link href="/booking" className="text-link">{t.book}<ArrowUpRight size={15} aria-hidden="true" /></Link>
            </div>
          )}
        </section>

        <section className="portfolio section-pad" id="work">
          <div className="section-heading">
            <div>
              <span className="eyebrow">{t.workEyebrow}</span>
              <h2>{t.workTitle.split('\n').map((line, index) => <span key={index}>{line}</span>)}</h2>
            </div>
            <p>{t.workText}</p>
          </div>
          <div className="portfolio-placeholder">
            <span>YOUR WORK, BEAUTIFULLY TOLD.</span>
            <p>{t.workEmpty}</p>
          </div>
        </section>

        <section className="about section-pad" id="about">
          <div className="about-image"><span>RAWAN<br />HAIRSTYLE</span></div>
          <div className="about-copy">
            <span className="eyebrow">{t.aboutEyebrow}</span>
            <h2>{t.aboutTitle}</h2>
            <p>{t.aboutText}</p>
            <span className="signature">Rawan HairStyle</span>
          </div>
        </section>

        <section className="experience-band section-pad">
          <span className="eyebrow">{t.experienceEyebrow}</span>
          <h2>{t.experienceTitle.split('\n').map((line, index) => <span key={index}>{line}</span>)}</h2>
          <p>{t.experienceText}</p>
        </section>

        <section className="booking-cta section-pad">
          <div>
            <span className="eyebrow">{isAr ? 'لحظة من أجلكِ' : 'A MOMENT FOR YOURSELF'}</span>
            <h2>{t.ctaTitle.split('\n').map((line, index) => <span key={index}>{line}</span>)}</h2>
            <p>{t.ctaText}</p>
            <Link href="/booking" className="button button-light">{t.book}<ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
          <div className="cta-mark" aria-hidden="true">R<span>.</span></div>
        </section>
      </div>

      <footer className="site-footer">
        <Link href="/" className="wordmark">rawan <span>hair</span>style</Link>
        <span>{t.footerNote}</span>
        <span>{t.location}</span>
        <span>© {new Date().getFullYear()} {t.rights}</span>
        <span className="powered-by">
          <span>{isAr ? 'تصميم وتطوير' : 'Designed & developed by'}</span>
          <strong>NOVEX<span> STUDIO</span></strong>
        </span>
      </footer>

      <Link href="/booking" className="mobile-booking-bar">
        {t.book}<ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </main>
  );
}
