# KUDO

A studio website for KUDO, a digital design and development practice for Nigerian businesses. Starter websites begin at ₦80,000.

## Develop

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env.local` before you rely on WhatsApp or the enquiry form.

- `NEXT_PUBLIC_SITE_URL` — canonical site origin
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — digits only, international format, no plus
- `NEXT_PUBLIC_FORMSPREE_FORM_ID` — the id in your Formspree endpoint (`https://formspree.io/f/yourid`)

The enquiry form posts to Formspree only after the fields pass validation. It reports a sent enquiry when Formspree accepts it. Without a form id, the form says it is not accepting messages.

Content for services, concepts, pricing, and questions lives in `src/data`.
