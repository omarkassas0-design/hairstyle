import { NextResponse } from 'next/server';
import { publicReadDb } from '@/lib/supabase';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    const db = publicReadDb();
    const { data, error } = await db
      .from('services')
      .select('id,name_ar,name_en,description_ar,description_en,price_syp,duration_minutes')
      .eq('is_active', true)
      .order('sort_order', { ascending: true });

    if (error) {
      console.error('public_services_query_failed', { code: error.code, message: error.message });
      return NextResponse.json(
        { services: [], error: 'تعذر قراءة الخدمات من قاعدة البيانات. تأكدي من تطبيق migrations وسياسات القراءة العامة.' },
        { status: 503, headers: { 'Cache-Control': 'no-store' } },
      );
    }

    return NextResponse.json(
      { services: data ?? [] },
      { headers: { 'Cache-Control': 'no-store, max-age=0' } },
    );
  } catch (error) {
    console.error('public_services_unavailable', error);
    const message = error instanceof Error ? error.message : 'Unknown configuration error';
    return NextResponse.json(
      { services: [], error: message },
      { status: 503, headers: { 'Cache-Control': 'no-store' } },
    );
  }
}
