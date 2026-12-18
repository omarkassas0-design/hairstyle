# Rawan Salon Results Gallery

## Database / storage setup
1. Open the Supabase SQL Editor for the salon project.
2. Run `supabase/migrations/0003_secure_media_gallery.sql` after the existing migrations.
3. Confirm the `salon-gallery` bucket exists and is **private**.
4. Keep `SUPABASE_SERVICE_ROLE_KEY` only in the server-side Cloudflare Worker secret settings. Never add it to a `NEXT_PUBLIC_*` variable or browser code.
5. Deploy the application after setting the migration and server secret.

## Admin usage
- Sign in at `/admin` using an active `owner`, `admin`, or `manager` account.
- Open **معرض النتائج**.
- Choose an image or MP4/WebM video, enter a title, then upload.
- Images are resized to a maximum 1800px edge and encoded as WebP in the browser.
- Videos are re-encoded in the browser to 720p WebM at a capped bitrate when the browser supports MediaRecorder. If the browser cannot re-encode, the original is uploaded subject to the 40MB limit. The gallery lazy-loads media and videos do not preload their full content.
- Each media item can be published/hidden or deleted from the admin panel.

## Security model
- The storage bucket is private; there are no direct anonymous upload or read policies.
- Upload/list/edit/delete API routes validate the Supabase access token and check the user's active profile role server-side before using the service-role client.
- Uploads are limited by actual file signatures, allowed MIME types, file size, and generated server-side storage names.
- Public pages receive short-lived signed URLs only for published gallery rows.
- Never expose the service-role key to the browser.

## Important operational note
The migration must be applied to the live Supabase project before the new gallery can store or display files. The app code alone cannot create the production database schema or Cloudflare secrets.
