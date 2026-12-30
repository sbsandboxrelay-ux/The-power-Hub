# The Power Hub Gym and Fitness Centre — Website

A clean, static, frontend-only website built with **React**, **Tailwind CSS**, **React Router DOM**, **Framer Motion**, and **Lucide React**.

## Quick Start

```bash
npm install
npm run dev
```

To build for production (e.g., Cloudflare Pages):

```bash
npm run build
```

Deploy settings for **Cloudflare Pages**:
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **SPA Routing:** Already configured via `public/_redirects` (`/* /index.html 200`).

## Where to Edit Gym Details & WhatsApp Number

Open `src/data/config.js`:
- Replace `WHATSAPP_NUMBER = "91XXXXXXXXXX"` with your real WhatsApp number (include country code `91`, no `+` or spaces).
- Update `openingHours` with your actual gym timings.
- Pre-filled WhatsApp messages are also stored in `WHATSAPP_MESSAGES`.

## How Images Work (`public/images/` + `src/data/images.js`)

All uploaded gym photos are already stored in `public/images/` and listed centrally inside `src/data/images.js`.

- **Using local images (default):** Simply replace any file in `public/images/` keeping the same filename, push to GitHub, and Cloudflare Pages serves it automatically.
- **Switching to Cloudinary later:** Upload your photo to Cloudinary and paste the URL in `src/data/images.js` in place of `/images/...`.

## Folder Structure

- `public/images/` — Local gym photos
- `src/data/config.js` — WhatsApp number, helper function, location, map URLs, opening hours
- `src/data/images.js` — Centralized image paths/URLs
- `src/components/` — Navbar, Footer, FloatingWhatsApp, FadeIn, PageWrapper
- `src/pages/` — Home, About, Health, Booking, Contact
