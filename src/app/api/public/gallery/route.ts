import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/supabase';
export const dynamic = 'force-dynamic';
export const revalidate = 0;
export async function GET() {
  try {
    const db = adminDb();
    const { data, error } = await db.from('gallery')
      .select('id,media_type,storage_path,poster_path,alt_ar,alt_en,title_ar,title_en,category,sort_order,file_size_bytes')
      .eq('is_published', true).order('sort_order').order('created_at', { ascending: false }).limit(60);
    if (error) throw error;
    const items = await Promise.all((data || []).map(async item => {
      const [{ data: media }, { data: poster }] = await Promise.all([
        item.storage_path ? db.storage.from('salon-gallery').createSignedUrl(item.storage_path, 1800) : Promise.resolve({ data: null }),
        item.poster_path ? db.storage.from('salon-gallery').createSignedUrl(item.poster_path, 1800) : Promise.resolve({ data: null }),
      ]);
      return { id: item.id, type: item.media_type, url: media?.signedUrl || '', poster: poster?.signedUrl || '',
        alt: item.alt_ar || item.title_ar || 'من أعمال صالون روان', title: item.title_ar, category: item.category };
    })).then(list => list.filter(x => x.url));
    return NextResponse.json({ items }, { headers: { 'Cache-Control': 'public, max-age=60, stale-while-revalidate=300' } });
  } catch (error) {
    console.error('public_gallery_error', error);
    return NextResponse.json({ items: [] }, { status: 200, headers: { 'Cache-Control': 'no-store' } });
  }
}
