'use client';
import Link from 'next/link';
import {useEffect,useState} from 'react';
import {ArrowLeft,CalendarDays,ChevronLeft,ChevronRight,Menu,Scissors,Sparkles,X} from 'lucide-react';
type Service={id:string;name_ar:string;name_en:string;description_ar:string;description_en:string;price_syp:number;duration_minutes:number};
type Staff={id:string;display_name:string;bio_ar:string;bio_en:string;photo_url:string;title_ar:string;title_en:string};
type GalleryItem={id:string;type:'image'|'video';url:string;poster:string;alt:string;title:string;category:string};
const portraits=[
'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=85',
'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85',
'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85'];
const serviceImages=[
'https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&w=900&q=85',
'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=85',
'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=85',
'https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=900&q=85'];
export default function Site(){
 const [services,setServices]=useState<Service[]>([]),[staff,setStaff]=useState<Staff[]>([]),[gallery,setGallery]=useState<GalleryItem[]>([]),[menu,setMenu]=useState(false),[review,setReview]=useState(0),[allReviewsOpen,setAllReviewsOpen]=useState(false);
 useEffect(()=>{fetch('/api/public/services',{cache:'no-store'}).then(r=>r.json()).then(d=>setServices(d.services||[])).catch(()=>{});fetch('/api/public/staff',{cache:'no-store'}).then(r=>r.json()).then(d=>setStaff(d.staff||[])).catch(()=>{});fetch('/api/public/gallery',{cache:'force-cache'}).then(r=>r.json()).then(d=>setGallery(d.items||[])).catch(()=>{})},[]);
 const reviews=[
 ['هبة العيد','الصالون رائع، الفريق محترف والخدمة مميزة. شعرت باهتمام كبير ونتيجة تفوق توقعاتي.'],
 ['نور م.','أحببت تسريحة الشعر كثيراً، والأجواء في الصالون مريحة جداً.'],
 ['رنا ك.','فريق محترف وتعامل راقٍ. أنصح به بكل ثقة.']
 ];
 return <main className="velora" dir="rtl">
  <header className="velora-header"><button className="v-menu" onClick={()=>setMenu(!menu)} aria-label="القائمة">{menu?<X/>:<Menu/>}</button><Link href="/" className="v-logo"><span className="v-logo-flower">❀</span><span><b>Rawan</b><small>BEAUTY SALON</small></span></Link><nav className={menu?'v-nav open':'v-nav'}>{[['الرئيسية','#home'],['الخدمات','#services'],['فريقنا','#team'],['المعرض','#salon-results'],['تواصل معنا','#contact']].map(([n,h])=><a href={h} key={h} onClick={()=>setMenu(false)}>{n}</a>)}</nav><Link href="/booking" className="v-header-book">احجزي موعدك <CalendarDays size={16}/></Link></header>
  <section className="v-hero" id="home"><div className="v-hero-copy"><span className="v-eyebrow"><Sparkles size={14}/> جمالك يستحق لحظته</span><h1>جمالك يبدأ<br/><em>من هنا</em></h1><div className="v-curve"/><p>تجربة تجميل متكاملة تجمع بين خبرة المختصات، وأحدث التقنيات لتمنحك إطلالة أكثر جاذبية وثقة.</p><div className="v-hero-actions"><Link href="/booking" className="v-btn">احجزي موعدك الآن <CalendarDays size={16}/></Link><a href="#services" className="v-text-link">تعرّفي على خدماتنا <ArrowLeft size={17}/></a></div><small className="v-hero-foot">BEAUTY · CARE · CONFIDENCE</small></div><div className="v-hero-art"><div className="v-photo-main"/><div className="v-photo-inset v-photo-one"/><div className="v-photo-inset v-photo-two"/><span className="v-art-flower">❀</span><span className="v-art-caption">YOUR BEAUTY, OUR PASSION</span></div></section>
  <section className="v-home-booking" aria-label="حجز موعد"><div className="v-home-booking-photo"/><div className="v-home-booking-copy"><small><Sparkles size={13}/> RAWAN BEAUTY SALON</small><h2>احجزي موعدكِ الآن</h2><p>اختاري الخدمة والوقت المناسبين، ودعينا نهتم بتفاصيل جمالكِ.</p><div className="v-home-booking-meta"><span><CalendarDays size={14}/> حجز سهل وسريع</span><span><Scissors size={14}/> خدمات متخصصة</span></div></div><Link href="/booking" className="v-btn">ابدئي الحجز <ArrowLeft size={16}/></Link></section>
  <section className="v-services" id="services"><div className="v-section-heading"><div><small>عناية مصممة لأجلك</small><h2>خدماتنا <i/></h2></div><p>اختاري من مجموعة خدماتنا المصممة لتبرزي جمالك بأسلوبك الخاص.</p></div><div className="v-service-grid">{services.map((s,i)=><Link href="/booking" className="v-service-card" key={s.id}><div className="v-service-img" style={{backgroundImage:`url("${serviceImages[i%serviceImages.length]}")`}}/><span className="v-service-symbol">{['✂','♧','✧','❀'][i%4]}</span><h3>{s.name_ar}</h3><p>{s.description_ar}</p><small>{s.duration_minutes} دقيقة <b>{Number(s.price_syp).toLocaleString('en-US')} ل.س</b></small></Link>)}{!services.length&&<div className="v-empty">أضيفي الخدمات من لوحة التحكم لتظهر هنا.</div>}</div></section>
  <section className="v-team" id="team"><div className="v-section-heading"><div><small>خبرة واهتمام بكل تفصيل</small><h2>فريقنا <i/></h2></div><p>مختصات يجمعهن الشغف بالجمال والاهتمام بكِ.</p></div><div className="v-team-grid">{staff.map((p,i)=><article className="v-person" key={p.id}><div className="v-person-photo" style={{backgroundImage:`url("${p.photo_url||portraits[i%portraits.length]}")`}}/><h3>{p.display_name}</h3><p>{p.title_ar||'أخصائية تجميل'}</p><Link href={`/booking?staffId=${p.id}`}>احجزي معها <ArrowLeft size={14}/></Link></article>)}{!staff.length&&<div className="v-empty">سيظهر فريقنا هنا قريباً.</div>}</div></section>


  <section className="v-reviews" onMouseEnter={()=>setAllReviewsOpen(true)} onMouseLeave={()=>setAllReviewsOpen(false)}>
   <div className="v-section-heading centered"><div><small>كلمات من القلب</small><h2>ماذا تقول عميلاتنا؟</h2><p className="v-reviews-hint">مرّري المؤشر هنا لاكتشاف كل الآراء</p></div></div>
   <div className="v-review-card" onFocus={()=>setAllReviewsOpen(true)} onBlur={(e)=>{if(!e.currentTarget.contains(e.relatedTarget as Node))setAllReviewsOpen(false)}}>
    <div className="v-stars">★★★★★</div><p>«{reviews[review][1]}»</p><b>{reviews[review][0]}</b>
    <div className="v-review-controls"><button onClick={()=>setReview((review+reviews.length-1)%reviews.length)} aria-label="السابق"><ChevronRight/></button><span>{reviews.map((_,i)=><i key={i} className={i===review?'active':''}/>)}</span><button onClick={()=>setReview((review+1)%reviews.length)} aria-label="التالي"><ChevronLeft/></button></div>
    <button className="v-all-reviews-trigger" onClick={()=>setAllReviewsOpen(v=>!v)} aria-expanded={allReviewsOpen}>عرض جميع الآراء <ChevronLeft size={15}/></button>
   </div>
   {allReviewsOpen&&<div className="v-all-reviews-panel"><div className="v-all-reviews-head"><div><small>CLIENT STORIES</small><h3>كل الآراء والتجارب</h3></div><button onClick={()=>setAllReviewsOpen(false)} aria-label="إغلاق">×</button></div><div className="v-all-reviews-grid">{reviews.map((r,i)=><article key={i}><div className="v-stars">★★★★★</div><p>«{r[1]}»</p><b>{r[0]}</b></article>)}</div></div>}
  </section>
  <section className="v-gallery" id="gallery"><div className="v-gallery-copy"><small>YOUR BEAUTY, OUR PASSION</small><h2>لحظتكِ<br/>الخاصة تبدأ هنا</h2><p>أجواء هادئة، تفاصيل أنيقة، واهتمام بكل لمسة.</p><Link href="/booking" className="v-btn">احجزي تجربتك <ArrowLeft size={16}/></Link></div><div className="v-gallery-photo"/></section>
  <section className="v-work-gallery" id="salon-results"><div className="v-work-gallery-heading"><div><small>RAWAN BEAUTY SALON · PORTFOLIO</small><h2>نتائج تحكي جمالكِ</h2><p>مختارات من أعمالنا ونتائج العناية والتصفيف داخل الصالون.</p></div><span>OUR WORK / {String(gallery.length).padStart(2,'0')}</span></div><div className="v-work-gallery-grid">{gallery.map(item=><article className="v-work-media" key={item.id}>{item.type==='video'?<video controls playsInline preload="none" poster={item.poster||undefined}><source src={item.url}/></video>:<img src={item.url} alt={item.alt} loading="lazy" decoding="async"/>}{item.title&&<div className="v-work-media-caption">{item.title}</div>}</article>)}{!gallery.length&&<div className="v-work-gallery-empty"><Sparkles size={20}/><p>ستظهر هنا صور النتائج والفيديوهات التي يضيفها الصالون.</p></div>}</div></section>
  <section className="v-contact" id="contact"><div><small>YOUR MOMENT STARTS HERE</small><h2>دلّلي نفسكِ،<br/>فأنتِ تستحقين.</h2><p>نحن بانتظارك لنمنحك تجربة جمال مميزة.</p><Link href="/booking" className="v-btn">احجزي موعدك <CalendarDays size={16}/></Link></div><span className="v-contact-mark">R<span>.</span></span></section>
  <footer className="v-footer"><Link href="/" className="v-logo"><span className="v-logo-flower">❀</span><span><b>Rawan</b><small>BEAUTY SALON</small></span></Link><span>© {new Date().getFullYear()} جميع الحقوق محفوظة</span><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram ↗</a><b>Powered by NOVEX STUDIO</b></footer><Link href="/booking" className="v-mobile-book">احجزي موعدك الآن <CalendarDays size={17}/></Link>
 </main>
}
