import { NextResponse } from 'next/server';
import { adminDb } from '@/lib/supabase';
export const dynamic = 'force-dynamic';
export const revalidate = 0;
export async function GET() {
  try {
    const { data, error } = await adminDb().from('staff')
      .select('id,display_name,bio_ar,bio_en,photo_url,title_ar,title_en,sort_order')
      .eq('is_active', true).order('sort_order').order('display_name');
    if (error) throw error;
    return NextResponse.json({ staff: data || [] }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('public_staff_error', error);
    return NextResponse.json({ staff: [], error: 'Team is not configured.' }, { status: 503 });
  }
}
