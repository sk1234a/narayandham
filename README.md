# Narayan Dham website (React + Vite + Tailwind + Supabase)
1. Supabase project banao, SQL Editor me `supabase/schema.sql` paste karke Run karo.
2. Authentication > Users > Add user (admin email/password). Sign-ups OFF kar do.
3. `cp .env.example .env` aur Project Settings > API se URL + anon key daalo.
4. `npm install` then `npm run dev`. Admin: /admin
5. Deploy: `npm run build` (Vercel/Netlify; SPA rewrite files included).
Admin me: site settings (phone, WhatsApp, hero, live ON/OFF), hero slider, home video, properties, enquiries.

## Browser routing
The website uses hash routing for direct Chrome/Edge/Firefox compatibility. Pages open as `/#/properties`, `/#/about`, `/#/brochures`, `/#/contact`, `/#/admin/login`, and `/#/admin`; no server refresh or rewrite is required.
