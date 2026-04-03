# my-portfolio

Personal portfolio for **Abdelaziz Elrasheed** — full-stack developer (Laravel, React, Next.js, Node.js). Built with React and Vite, deployed as a static SPA.

## Stack

- React 19, Vite 8, React Router 7  
- Tailwind CSS 4, Framer Motion, GSAP + ScrollTrigger  
- Lenis smooth scrolling, Sonner toasts, react-helmet-async (SEO / Open Graph)  
- Zustand (theme), optional Formspree for contact & newsletter  

## Scripts

```bash
npm install
npm run dev      # local dev
npm run build    # production build → dist/
npm run preview  # preview production build
```

## Environment

Copy `.env.example` to `.env` and set:

- `VITE_SITE_URL` — public site URL (OG images, canonical links)  
- `VITE_FORMSPREE_CONTACT` / `VITE_FORMSPREE_NEWSLETTER` — optional Formspree endpoints  

## Deploy

Configure your host for SPA history fallback (e.g. Vercel rewrites to `index.html`). See `vercel.json` if you use Vercel.

## License

Private / personal portfolio — all rights reserved unless you add a separate license.
