'use client';
import { useEffect, useRef, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { ImagePlus, Video, Trash2, Eye, EyeOff, LoaderCircle, UploadCloud } from 'lucide-react';

type Item = {id:string;media_type:'image'|'video';signed_url:string;signed_poster:string;title_ar:string;alt_ar:string;is_published:boolean;file_size_bytes:number;sort_order:number};
const supabase = () => createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
function blobFile(blob:Blob,name:string){return new File([blob],name,{type:blob.type});}
async function compressImage(file:File){
  const bitmap=await createImageBitmap(file); const scale=Math.min(1,1800/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement('canvas');canvas.width=Math.round(bitmap.width*scale);canvas.height=Math.round(bitmap.height*scale);
  const ctx=canvas.getContext('2d');if(!ctx)throw new Error('تعذر تجهيز الصورة.');ctx.drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close();
  const blob=await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('فشل ضغط الصورة.')),'image/webp',.82));
  return blobFile(blob,`${file.name.replace(/\.[^.]+$/,'')}.webp`);
}
async function compressVideo(file:File,onProgress:(v:number)=>void){
  if(typeof MediaRecorder==='undefined')return {file,poster:null as File|null};
  const url=URL.createObjectURL(file);const video=document.createElement('video');video.muted=true;video.playsInline=true;video.preload='auto';video.src=url;
  try{
    await new Promise<void>((resolve,reject)=>{video.onloadedmetadata=()=>resolve();video.onerror=()=>reject(new Error('تعذر قراءة الفيديو.'));});
    const scale=Math.min(1,1280/Math.max(video.videoWidth,video.videoHeight));const canvas=document.createElement('canvas');canvas.width=Math.max(2,Math.round(video.videoWidth*scale/2)*2);canvas.height=Math.max(2,Math.round(video.videoHeight*scale/2)*2);
    const ctx=canvas.getContext('2d');if(!ctx)throw new Error('تعذر ضغط الفيديو.');ctx.drawImage(video,0,0,canvas.width,canvas.height);
    const posterBlob=await new Promise<Blob|null>(r=>canvas.toBlob(r,'image/webp',.78));const poster=posterBlob?blobFile(posterBlob,'video-poster.webp'):null;
    const stream=canvas.captureStream(24);const mime=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
    if(!mime)return {file,poster};
    const chunks:BlobPart[]=[];const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:1_400_000,audioBitsPerSecond:96_000});
    const source=(video as HTMLVideoElement & {captureStream?:()=>MediaStream}).captureStream?.();source?.getAudioTracks().forEach(t=>stream.addTrack(t));
    const finished=new Promise<Blob>(resolve=>{recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onstop=()=>resolve(new Blob(chunks,{type:mime}));});
    video.currentTime=0;await new Promise<void>(r=>{video.onseeked=()=>r()});recorder.start(500);
    const tick=()=>{if(video.ended||video.paused)return;ctx.drawImage(video,0,0,canvas.width,canvas.height);onProgress(Math.min(95,Math.round(video.currentTime/Math.max(1,video.duration)*100)));requestAnimationFrame(tick)};
    await video.play();tick();await new Promise<void>(resolve=>{video.onended=()=>resolve()});recorder.stop();const blob=await finished;stream.getTracks().forEach(t=>t.stop());
    if(!blob.size||blob.size>=file.size)return {file,poster};
    return {file:blobFile(blob,`${file.name.replace(/\.[^.]+$/,'')}.webm`),poster};
  } finally {video.pause();URL.revokeObjectURL(url);}
}
export default function GalleryAdmin(){
 const [items,setItems]=useState<Item[]>([]),[busy,setBusy]=useState(false),[progress,setProgress]=useState(0),[message,setMessage]=useState(''),[title,setTitle]=useState(''),[file,setFile]=useState<File|null>(null),[published,setPublished]=useState(true);const input=useRef<HTMLInputElement>(null);
 async function token(){const {data}=await supabase().auth.getSession();if(!data.session?.access_token)throw new Error('انتهت الجلسة. سجّلي الدخول مجدداً.');return data.session.access_token;}
 async function load(){try{const t=await token();const r=await fetch('/api/admin/gallery',{headers:{Authorization:`Bearer ${t}`},cache:'no-store'});const d=await r.json();if(!r.ok)throw new Error(d.error);setItems(d.items||[])}catch(e){setMessage(e instanceof Error?e.message:'تعذر تحميل المعرض.')}}
 useEffect(()=>{load()},[]);
 async function upload(){if(!file){setMessage('اختاري صورة أو فيديو.');return}setBusy(true);setMessage('');setProgress(0);try{
   const t=await token();let prepared=file,poster:File|null=null;const isVideo=file.type.startsWith('video/');
   if(isVideo){setMessage('جارٍ ضغط الفيديو وتجهيز صورة المعاينة…');const result=await compressVideo(file,setProgress);prepared=result.file;poster=result.poster;}
   else {setMessage('جارٍ ضغط الصورة وتحويلها إلى WebP…');prepared=await compressImage(file);}
   const body=new FormData();body.set('file',prepared);body.set('media_type',isVideo?'video':'image');body.set('title_ar',title);body.set('alt_ar',title||'من أعمال صالون روان');body.set('is_published',String(published));if(poster)body.set('poster',poster);
   const r=await fetch('/api/admin/gallery',{method:'POST',headers:{Authorization:`Bearer ${t}`},body});const d=await r.json();if(!r.ok)throw new Error(d.error||'فشل الرفع.');setFile(null);setTitle('');if(input.current)input.current.value='';setMessage(`تم رفع العمل بنجاح. الحجم النهائي: ${(prepared.size/1024/1024).toFixed(2)} MB`);await load();
  }catch(e){setMessage(e instanceof Error?e.message:'تعذر رفع الملف.')}finally{setBusy(false);setProgress(0)}}
 async function update(item:Item,patch:Record<string,unknown>){try{const t=await token();const r=await fetch('/api/admin/gallery',{method:'PATCH',headers:{Authorization:`Bearer ${t}`,'Content-Type':'application/json'},body:JSON.stringify({id:item.id,...patch})});const d=await r.json();if(!r.ok)throw new Error(d.error);await load()}catch(e){setMessage(e instanceof Error?e.message:'تعذر التحديث.')}}
 async function remove(item:Item){if(!confirm('هل تريدين حذف هذا العمل نهائياً؟'))return;try{const t=await token();const r=await fetch('/api/admin/gallery',{method:'DELETE',headers:{Authorization:`Bearer ${t}`,'Content-Type':'application/json'},body:JSON.stringify({id:item.id})});const d=await r.json();if(!r.ok)throw new Error(d.error);setItems(old=>old.filter(x=>x.id!==item.id))}catch(e){setMessage(e instanceof Error?e.message:'تعذر الحذف.')}}
 return <section className="v-gallery-admin" dir="rtl"><div className="v-gallery-upload"><div><span className="eyebrow">SALON PORTFOLIO</span><h2>إضافة نتيجة جديدة</h2><p>ارفعي صور التحولات والنتائج أو فيديوهات الأعمال. الصور تُضغط تلقائياً، والفيديو يحاول المتصفح تقليل حجمه قبل الرفع.</p></div>
  <label className="v-gallery-file"><input ref={input} type="file" accept="image/jpeg,image/png,image/webp,video/mp4,video/webm" onChange={e=>setFile(e.target.files?.[0]||null)}/><UploadCloud size={22}/><b>{file?file.name:'اختاري صورة أو فيديو'}</b><small>صور حتى 12MB · فيديو حتى 40MB بعد الضغط</small></label>
  <label className="v-gallery-title">عنوان العمل<input value={title} onChange={e=>setTitle(e.target.value)} placeholder="مثلاً: صبغة بالياج وقصة شعر" maxLength={120}/></label>
  <label className="v-gallery-publish"><input type="checkbox" checked={published} onChange={e=>setPublished(e.target.checked)}/> نشر مباشرة على الموقع</label>
  {busy&&<div className="v-gallery-progress"><span style={{width:`${progress}%`}}/></div>}
  <button className="v-save" disabled={busy||!file} onClick={upload}>{busy?<><LoaderCircle className="spin" size={16}/> جارٍ التجهيز والرفع…</>:<><ImagePlus size={16}/> رفع إلى المعرض</>}</button>
  {message&&<p className="v-gallery-message" role="status">{message}</p>}
 </div><div className="v-gallery-admin-head"><h2>الأعمال المضافة</h2><button onClick={load}>تحديث القائمة</button></div><div className="v-gallery-admin-grid">{items.map(item=><article key={item.id}><div className="v-gallery-admin-thumb">{item.media_type==='video'?<><video src={item.signed_url} poster={item.signed_poster||undefined} muted preload="none"/><span>فيديو</span></>:<img src={item.signed_url} alt={item.alt_ar||''}/>}</div><div className="v-gallery-admin-info"><b>{item.title_ar||'عمل بدون عنوان'}</b><small>{(item.file_size_bytes/1024/1024).toFixed(1)} MB</small></div><div className="v-gallery-admin-actions"><button onClick={()=>update(item,{is_published:!item.is_published})}>{item.is_published?<><EyeOff size={14}/> إخفاء</>:<><Eye size={14}/> نشر</>}</button><button className="danger" onClick={()=>remove(item)}><Trash2 size={14}/> حذف</button></div></article>)}{!items.length&&<p className="v-empty">لا توجد أعمال مضافة بعد.</p>}</div></section>
}
