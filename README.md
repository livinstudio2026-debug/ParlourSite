# LushGlow Beauty Studio (concept demo)

React + Vite + Tailwind + Framer Motion.

## Before sending to a salon
1. Open `src/config/siteConfig.ts` and set:
   - `whatsappNumber` (digits only, e.g. `"919876543210"`). While empty, WhatsApp buttons open WhatsApp with the message pre-filled and let the person pick a contact.
   - phone, email, address and hours for the salon you are pitching.
   - `socials` URLs (empty ones are hidden, so there are no dead links).
   - `showDemoTag: false` once it becomes the client's live site.
2. On Vercel, set `VITE_SITE_URL=https://your-domain` (Settings → Environment Variables) so the WhatsApp share preview gets the right canonical, `og:url` and `og:image`. If you skip this, Vercel's production URL is used automatically.
3. Test the link in WhatsApp on your phone (WhatsApp caches previews, so use a fresh link or add `?v=2`).

## Run
```
npm install
npm run dev      # local
npm run build    # production build → dist/
```

## Services slider
`src/components/Services/` — `ServicesSlider.tsx` (swipe, arrows, dots, keyboard), `ServiceCard.tsx`, `ServicesSection.tsx` (service data, prices, copy).
