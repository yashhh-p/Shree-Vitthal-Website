# Shree Vitthal Chemicals — React Frontend

A React (Vite) rebuild of the original static HTML site, with the same
content and brand palette but a more polished, interactive UI:

- Client-side routing (`react-router-dom`) — Home, About, Product, Certificates, Contact
- Animated hero slider with autoplay, arrows and dots
- Scroll-reveal animations on every section (`useReveal` hook)
- Animated count-up stats in the hero
- Working tabbed Product page (Specifications / Packaging / Quality & Testing / Applications) driven by React state
- A single, reusable, controlled enquiry form (used both in the header's quick-enquiry modal and on the Contact page) — swap the `setTimeout` in `EnquiryForm.jsx` for a real API call when you're ready
- Sticky, glassy header that gains a shadow on scroll, plus a mobile slide-in nav
- Same assets (logo, hero photos, certificate PDFs/thumbnails, brochure) — copied into `public/images`

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview   # to preview the production build locally
```

The build output goes to `dist/` — deploy that folder to any static host
(Netlify, Vercel, GitHub Pages, your own server, etc.).

## Project structure

```
src/
  components/   Header, Footer, WhatsAppButton, EnquiryModal, EnquiryForm, Reveal
  context/      EnquiryContext (open/close state for the quick-enquiry modal)
  hooks/        useReveal (scroll animations), useCountUp (animated stats)
  pages/        Home, About, Products, Certificates, Contact
  index.css     the whole design system (one file, CSS variables at the top)
public/images/  logo, hero photos, certificate PDFs + thumbnails, brochure PDF
```

## Notes / next steps

- Enquiries are stored in the Supabase `enquiries` table. Configure row-level
  security policies for public submissions, customer-owned reads, and admin
  review/status updates.
- Swap the Google Maps embed URL in `src/pages/Contact.jsx` if the address ever changes.
- All copy is unchanged from the original site — edit directly in the page files under `src/pages/`.

## Product page — where to drop the old site's files

The Product page has five tabs (Specifications, Packaging, Testimony Reports, Applications, Laboratory).
Add the original website's files with these exact names and they appear automatically
(until then, drawn illustrations are shown instead of photos):

| File | Used in |
|------|---------|
| `public/images/reports/intertek-test-report.pdf` | Testimony Reports → "View Report" |
| `public/images/packaging/drums.jpg` | Packaging → Drums card |
| `public/images/packaging/carboys.jpg` | Packaging → Carboys card |
| `public/images/packaging/ibc.jpg` | Packaging → IBC Container card |
| `public/images/packaging/iso-tank.jpg` | Packaging → ISO Tanks card |
| `public/images/laboratory/lab.jpg` | Laboratory tab photo |

More reports? Add another object to the `reports` array in `src/pages/Products.jsx`.
Tabs can be linked directly, e.g. `/products#testimony`.

## Reviews (Home page)

Visitors click **Write a Review**, pick a star rating and submit. New reviews
are stored in the Supabase `reviews` table with `Pending` status. They appear
on the Home page only after an administrator approves them in the Admin Portal.

Static testimonials can still be maintained in `src/data/reviews.js`. Configure
Supabase row-level security so reviews can be submitted safely, users can read
their own submissions, and only administrators can approve, reject, or delete
reviews.
