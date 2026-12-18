import { NextRequest, NextResponse } from 'next/server';
import { adminDb } from '@/lib/supabase';
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET(req: NextRequest) {
  try {
    const serviceId = req.nextUrl.searchParams.get('serviceId');
    const date = req.nextUrl.searchParams.get('date');
    const staffId = req.nextUrl.searchParams.get('staffId');
    if (!serviceId || !/^[0-9a-f-]{36}$/i.test(serviceId) || !date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return NextResponse.json({ error: 'Invalid service or date' }, { status: 400 });
    }
    const db = adminDb();
    const [{ data: service }, { data: settings }] = await Promise.all([
      db.from('services').select('duration_minutes,buffer_minutes').eq('id', serviceId).eq('is_active', true).single(),
      db.from('business_settings').select('timezone,booking_horizon_days,minimum_notice_minutes').eq('id', 1).single(),
    ]);
    if (!service) return NextResponse.json({ error: 'Service unavailable' }, { status: 404 });
    const timezone = settings?.timezone || 'Asia/Damascus';
    const dayStart = new Date(`${date}T00:00:00+03:00`);
    const dayEnd = new Date(dayStart.getTime() + 24 * 60 * 60 * 1000);
    const now = Date.now();
    const earliest = now + (settings?.minimum_notice_minutes ?? 120) * 60_000;
    const latest = now + (settings?.booking_horizon_days ?? 45) * 24 * 60 * 60_000;
    if (dayStart.getTime() > latest || dayEnd.getTime() < earliest) {
      return NextResponse.json({ results: [] }, { headers: { 'Cache-Control': 'no-store' } });
    }
    const weekday = new Date(`${date}T12:00:00+03:00`).getUTCDay();
    let staffQuery = db.from('staff').select('id,display_name').eq('is_active', true);
    if (staffId) staffQuery = staffQuery.eq('id', staffId);
    const { data: staff, error: staffError } = await staffQuery;
    if (staffError) throw staffError;
    const results = [];
    for (const person of staff || []) {
      const [{ data: eligible }, { data: hours }, { data: appointments }, { data: breaks }, { data: blocks }, { data: holidays }] = await Promise.all([
        db.from('staff_services').select('staff_id').eq('staff_id', person.id).eq('service_id', serviceId).maybeSingle(),
        db.from('working_hours').select('opens_at,closes_at,is_closed').eq('staff_id', person.id).eq('weekday', weekday).maybeSingle(),
        db.from('appointments').select('starts_at,ends_at').eq('staff_id', person.id).in('status', ['confirmed', 'pending_deposit']).lt('starts_at', dayEnd.toISOString()).gt('ends_at', dayStart.toISOString()),
        db.from('staff_breaks').select('starts_at,ends_at').eq('staff_id', person.id).lt('starts_at', dayEnd.toISOString()).gt('ends_at', dayStart.toISOString()),
        db.from('blocked_slots').select('starts_at,ends_at').or(`staff_id.eq.${person.id},staff_id.is.null`).lt('starts_at', dayEnd.toISOString()).gt('ends_at', dayStart.toISOString()),
        db.from('staff_holidays').select('starts_at,ends_at').eq('staff_id', person.id).lt('starts_at', dayEnd.toISOString()).gt('ends_at', dayStart.toISOString()),
      ]);
      if (!eligible || !hours || hours.is_closed) continue;
      const [openHour, openMinute] = hours.opens_at.split(':').map(Number);
      const [closeHour, closeMinute] = hours.closes_at.split(':').map(Number);
      const busy = [...(appointments || []), ...(breaks || []), ...(blocks || []), ...(holidays || [])]
        .map(item => [Date.parse(item.starts_at), Date.parse(item.ends_at)] as const);
      const slots: string[] = [];
      for (let minute = openHour * 60 + openMinute; minute + service.duration_minutes + service.buffer_minutes <= closeHour * 60 + closeMinute; minute += 15) {
        const hh = String(Math.floor(minute / 60)).padStart(2, '0');
        const mm = String(minute % 60).padStart(2, '0');
        // Latakia uses Asia/Damascus (UTC+03:00). The configured timezone is retained for database-side validation.
        const startsAt = new Date(`${date}T${hh}:${mm}:00+03:00`);
        const endsAt = startsAt.getTime() + (service.duration_minutes + service.buffer_minutes) * 60_000;
        if (startsAt.getTime() >= earliest && startsAt.getTime() <= latest && !busy.some(([start, end]) => startsAt.getTime() < end && endsAt > start)) {
          slots.push(startsAt.toISOString());
        }
      }
      results.push({ staffId: person.id, staffName: person.display_name, slots });
    }
    return NextResponse.json({ results, timezone }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    console.error('availability_error', error);
    return NextResponse.json({ error: 'Availability could not be calculated' }, { status: 500 });
  }
}
