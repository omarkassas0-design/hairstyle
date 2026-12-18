import { NextRequest, NextResponse } from 'next/server';
import { randomUUID } from 'node:crypto';
import { requireSalonAdmin } from '@/lib/admin-auth';

const IMAGE_LIMIT = 12 * 1024 * 1024;
const VIDEO_LIMIT = 40 * 1024 * 1024;
function jsonError(message: string, status = 400) { return NextResponse.json({ error: message }, { status }); }
function safeText(value: FormDataEntryValue | null, max: number) { return typeof value === 'string' ? value.trim().slice(0, max) : ''; }
async function detectType(file: File) {
  const bytes = new Uint8Array(await file.slice(0, 16).arrayBuffer());
  const starts = (...v: number[]) => v.every((n, i) => bytes[i] === n);
  if (starts(0xff, 0xd8, 0xff)) return 'image/jpeg';
  if (starts(0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a)) return 'image/png';
  if (bytes[0]===0x52 && bytes[1]===0x49 && bytes[2]===0x46 && bytes[3]===0x46 && bytes[8]===0x57 && bytes[9]===0x45 && bytes[10]===0x42 && bytes[11]===0x50) return 'image/webp';
  if (bytes[4]===0x66 && bytes[5]===0x74 && bytes[6]===0x79 && bytes[7]===0x70) return 'video/mp4';
  if (starts(0x1a,0x45,0xdf,0xa3)) return 'video/webm';
  return '';
}
export async function GET(req: NextRequest) {
  const auth = await requireSalonAdmin(req); if (!auth) return jsonError('غير مصرح.', 401);
  const { data, error } = await auth.db.from('gallery').select('*').order('sort_order').order('created_at', { ascending: false }).limit(100);
  if (error) return jsonError('تعذر تحميل المعرض.', 500);
  const items = await Promise.all((data || []).map(async x => {
    const [{data:media},{data:poster}] = await Promise.all([
      x.storage_path ? auth.db.storage.from('salon-gallery').createSignedUrl(x.storage_path, 1800) : Promise.resolve({data:null}),
      x.poster_path ? auth.db.storage.from('salon-gallery').createSignedUrl(x.poster_path, 1800) : Promise.resolve({data:null}),
    ]);
    return {...x, signed_url:media?.signedUrl || '', signed_poster:poster?.signedUrl || ''};
  }));
  return NextResponse.json({items});
}
export async function POST(req: NextRequest) {
  const declaredLength = Number(req.headers.get('content-length') || 0);
  if (declaredLength > VIDEO_LIMIT + IMAGE_LIMIT + 2 * 1024 * 1024) return jsonError('حجم الطلب أكبر من الحد المسموح.', 413);
  const auth = await requireSalonAdmin(req); if (!auth) return jsonError('غير مصرح.', 401);
  const form = await req.formData().catch(() => null); if (!form) return jsonError('نموذج الرفع غير صالح.');
  const file = form.get('file'); if (!(file instanceof File) || file.size < 1) return jsonError('اختاري ملفاً أولاً.');
  const actual = await detectType(file); const declared = safeText(form.get('media_type'), 10);
  const isImage = actual.startsWith('image/'); const isVideo = actual.startsWith('video/');
  if ((!isImage && !isVideo) || (declared === 'image' && !isImage) || (declared === 'video' && !isVideo)) return jsonError('نوع الملف غير مدعوم أو لا يطابق محتواه.');
  if (file.size > (isImage ? IMAGE_LIMIT : VIDEO_LIMIT)) return jsonError(isImage ? 'حجم الصورة يتجاوز 12MB.' : 'حجم الفيديو يتجاوز 40MB.');
  const ext = actual === 'image/jpeg' ? 'jpg' : actual.split('/')[1];
  const path = `portfolio/${new Date().toISOString().slice(0,10)}/${randomUUID()}.${ext}`;
  const bytes = Buffer.from(await file.arrayBuffer());
  const { error: uploadError } = await auth.db.storage.from('salon-gallery').upload(path, bytes, { contentType: actual, upsert: false, cacheControl: '31536000' });
  if (uploadError) return jsonError('فشل رفع الملف إلى التخزين الآمن.', 500);
  let posterPath: string | null = null;
  const poster = form.get('poster');
  if (isVideo && poster instanceof File && poster.size > 0) {
    const posterType = await detectType(poster);
    if (!['image/jpeg','image/png','image/webp'].includes(posterType) || poster.size > IMAGE_LIMIT) {
      await auth.db.storage.from('salon-gallery').remove([path]); return jsonError('صورة معاينة الفيديو غير صالحة.');
    }
    posterPath = `posters/${randomUUID()}.${posterType.split('/')[1]}`;
    const { error } = await auth.db.storage.from('salon-gallery').upload(posterPath, Buffer.from(await poster.arrayBuffer()), { contentType: posterType, upsert: false, cacheControl: '31536000' });
    if (error) { await auth.db.storage.from('salon-gallery').remove([path]); return jsonError('تعذر حفظ صورة المعاينة.', 500); }
  }
  const payload = { image_url: path, storage_path: path, poster_path: posterPath, media_type: isVideo ? 'video' : 'image',
    mime_type: actual, file_size_bytes: file.size, title_ar: safeText(form.get('title_ar'), 120), title_en: safeText(form.get('title_en'), 120),
    alt_ar: safeText(form.get('alt_ar'), 180), alt_en: safeText(form.get('alt_en'), 180), category: safeText(form.get('category'), 40) || 'general',
    is_published: form.get('is_published') === 'true', sort_order: Math.max(0, Math.min(10000, Number(form.get('sort_order')) || 0)) };
  const { data, error } = await auth.db.from('gallery').insert(payload).select('id').single();
  if (error) { await auth.db.storage.from('salon-gallery').remove([path, ...(posterPath ? [posterPath] : [])]); return jsonError('تعذر حفظ بيانات العمل.', 500); }
  return NextResponse.json({ id: data.id }, { status: 201 });
}
export async function PATCH(req: NextRequest) {
  const auth = await requireSalonAdmin(req); if (!auth) return jsonError('غير مصرح.', 401);
  const body = await req.json().catch(() => null);
  if (!body || typeof body.id !== 'string' || !/^[0-9a-f-]{36}$/i.test(body.id)) return jsonError('معرّف غير صالح.');
  const patch: Record<string, unknown> = {};
  if (typeof body.is_published === 'boolean') patch.is_published = body.is_published;
  if (typeof body.title_ar === 'string') patch.title_ar = body.title_ar.trim().slice(0,120);
  if (typeof body.sort_order === 'number' && Number.isFinite(body.sort_order)) patch.sort_order = Math.max(0,Math.min(10000,Math.trunc(body.sort_order)));
  const { error } = await auth.db.from('gallery').update(patch).eq('id', body.id);
  if (error) return jsonError('تعذر تحديث العمل.',500);
  return NextResponse.json({ ok: true });
}
export async function DELETE(req: NextRequest) {
  const auth = await requireSalonAdmin(req); if (!auth) return jsonError('غير مصرح.', 401);
  const body = await req.json().catch(() => null);
  if (!body || typeof body.id !== 'string' || !/^[0-9a-f-]{36}$/i.test(body.id)) return jsonError('معرّف غير صالح.');
  const { data: item, error: readError } = await auth.db.from('gallery').select('storage_path,poster_path').eq('id',body.id).maybeSingle();
  if (readError || !item) return jsonError('العنصر غير موجود.',404);
  const { error } = await auth.db.from('gallery').delete().eq('id',body.id);
  if (error) return jsonError('تعذر حذف العنصر.',500);
  const paths = [item.storage_path,item.poster_path].filter(Boolean);
  if (paths.length) await auth.db.storage.from('salon-gallery').remove(paths);
  return NextResponse.json({ ok: true });
}
