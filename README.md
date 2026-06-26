# Alumica PVC World — Website

WPC & UPVC Furniture business website for **Alumica PVC World**, Ahmedabad.

## Tech Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- next-themes (Dark / Light mode)
- lucide-react (icons)

## Brand Colors
- Primary: `#4D5F7F`
- Secondary: `#D6D8D5`
- Accent: `#787186`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for production

```bash
npm run build
npm run start
```

## Project Structure

```
app/                  → Routes (home, about, products, blogs, contact)
components/
  layout/             → Navbar, Footer
  home/                → Homepage sections
  about/               → About page sections
  products/            → Product card + filterable grid
  blogs/               → Blog card
  contact/             → Contact form + info/map
  ui/                  → Shared UI (ThemeToggle, ThemeProvider, SectionHeading)
data/                 → Company info, products, blogs, testimonials (single source of truth)
```

## Editing Content
- Company details (phone, address, links): `data/company.ts`
- Products: `data/products.ts`
- Blog posts: `data/blogs.ts`
- Testimonials & "Why Choose Us": `data/testimonials.ts`

## Notes
- Contact form is frontend-only (shows a success state on submit). Wire it to an API
  route or a service like Formspree/EmailJS to actually send messages.
- Product images are pulled from Unsplash — swap `image` URLs in `data/products.ts`
  with your own real product photography when ready.
