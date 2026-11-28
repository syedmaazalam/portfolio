# Portfolio Website Development Plan
# Syed Maaz Alam — syedmaaz-portfolio.web.app

---

## ✅ Completed Chunks (1–16)

- [x] **Chunk 1: Project Setup & Foundation**
  - Files: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `src/index.css`, `src/lib/utils.ts`, `tailwind.config.js`
  - Install dependencies: Tailwind CSS, `framer-motion`, `lenis`, `lucide-react`, `clsx`, `tailwind-merge`
  - Setup color palette CSS variables and Tailwind colors (`#0B1F3B`, `#2563EB`, `#60A5FA`, `#DBEAFE`, `#F0F7FF`), glassmorphism utilities, and font configuration
  - Setup path aliases (`@/*`) in Vite and TypeScript configs
  - Verification: `npm run build` ✓

- [x] **Chunk 2: Motion Core & Global Interactive Experience**
  - Files: `src/components/SmoothScroll.tsx`, `src/components/ScrollProgressBar.tsx`, `src/components/CustomCursor.tsx`, `src/components/PageIntro.tsx`, `src/components/MagneticButton.tsx`
  - Implement Lenis smooth scrolling with reduced-motion support
  - Implement top scroll progress bar in Accent color (`#2563EB`)
  - Implement custom glowing cursor that expands on hover
  - Implement page load intro animation
  - Implement magnetic button wrapper with spring physics
  - Verification: `npm run build` ✓

- [x] **Chunk 3: Navigation & Hero Sections**
  - Files: `src/components/Navbar.tsx`, `src/components/Hero.tsx`
  - Implement floating pill blurred navbar with scroll-spy active state highlighting
  - Implement Hero section: word-by-word reveal headline, subtitle, dual shimmer CTA buttons, animated blue gradient & floating tech icons with parallax micro-motion
  - Verification: `npm run build` ✓

- [x] **Chunk 4: About & Skills Sections**
  - Files: `src/components/About.tsx`, `src/components/Skills.tsx`
  - Implement About section: developer bio, stats cards with animated counters (projects, clients, years of experience)
  - Implement Skills section: dual-row infinite marquee of tech stacks & logos with gradient mask fade
  - Verification: `npm run build` ✓

- [x] **Chunk 5: Projects & Services Sections**
  - Files: `src/components/Projects.tsx`, `src/components/Services.tsx`
  - Implement Projects section: 4 featured project cards with realistic 3D tilt hover physics, image zoom, tech badges, and live demo/repo links
  - Implement Services section: interactive Bento Grid layout with soft radial blue hover glow, glassy card styling
  - Verification: `npm run build` ✓

- [x] **Chunk 6: Testimonials, Contact, Footer & Final Integration**
  - Files: `src/components/Testimonials.tsx`, `src/components/Contact.tsx`, `src/components/Footer.tsx`, `src/App.tsx`
  - Implement Contact: clean glassmorphic form with animated focus states, interactive validation, and social links row
  - Implement Footer: minimal branding, quick navigation links, copyright
  - Assemble all sections in `App.tsx` with scroll fade-up staggers
  - Verification: `npm run build` ✓

- [x] **Chunk 7: Remove Mock Testimonials & Correct Email**
  - Remove fake reviews / testimonials section and navbar reviews anchor
  - Update email address to `imaazaalam@gmail.com` (corrected Nov 28)
  - Verification: `npm run build` ✓

- [x] **Chunk 8: Firebase SDK & Configuration Setup**
  - Install `firebase` and `react-router-dom`
  - Create `src/lib/firebase.ts` with credentials, Firestore (`db`), and Auth (`auth`)
  - Create `src/lib/firestoreService.ts` for real-time reads, updates, and auto-seeding
  - Verification: `npm run build` ✓

- [x] **Chunk 9: Client-Side Routing & Admin Shell**
  - Setup `BrowserRouter` handling `/` (Public Portfolio) and `/admin/*` (Protected Admin Dashboard)
  - Create `src/components/admin/AdminLogin.tsx` with master key authentication
  - Create `src/components/admin/AdminLayout.tsx` with collapsible sidebar, theme toggle, and sign out
  - Verification: `npm run build` ✓

- [x] **Chunk 10: Admin Modules Integration**
  - Dashboard view, Projects CRUD, Services CRUD, About & Portrait manager
  - Unified Email Inbox with real-time Firestore message feeds
  - Testimonials, Pricing, Social links & Settings CRUD
  - Verification: `npm run build` ✓

- [x] **Chunk 11: Public Site Dynamic Sync with Firestore**
  - Connect public portfolio components to Firestore real-time subscriptions
  - Verification: `npm run build` ✓

- [x] **Chunk 12: Production Build & Firebase Hosting Deployment**
  - Deploy to Firebase Hosting `syedmaaz-portfolio`
  - Live: `https://syedmaaz-portfolio.web.app` ✓

- [x] **Chunk 13: Theme Switching (Light/Dark)**
  - Tailwind v4 `@custom-variant dark` class-based dark mode across all components
  - Verification: `npm run build` ✓

- [x] **Chunk 14: Contact Message Persistence & Inbox Delivery**
  - Resilient multi-tier message storage (`localStorage` + `BroadcastChannel` + Firestore)
  - Verification: `npm run build` ✓

- [x] **Chunk 15: Production Deployment & Live Verification**
  - Theme switching and contact form flow verified live ✓

- [x] **Chunk 16: Fix "Missing or insufficient permissions" across Admin CRUD**
  - Dual-tier resilient persistence for About, Projects, Services, Settings
  - Verified: 0 permission errors on `https://syedmaaz-portfolio.web.app/admin/about` ✓

- [x] **Chunk 16b: Auth Error Fix & GitHub Push**
  - Removed `admin123` from master password list
  - Fixed `auth/configuration-not-found` console error (master key checked first, Firebase Auth as optional fallback)
  - Pushed to `https://github.com/syedmaazalam/portfolio` ✓

- [x] **Chunk 16c: Email Correction**
  - Corrected email from `imaazalam@gmail.com` → `imaazaalam@gmail.com` across all files
  - Files updated: `AdminLayout.tsx`, `AdminLogin.tsx`, `Contact.tsx`, `PLAN.md`, `README.md`
  - Verification: `npm run build` ✓, deployed & pushed ✓

---

## 🔴 SEO Phase — Canonical Identity (Reference at all times)

```
Full Name:    Syed Maaz Alam (also: Maaz Alam)
Email:        imaazaalam@gmail.com
Role:         Web Developer | Full-Stack Developer
Location:     Lahore, Punjab, Pakistan
Education:    Computer Science student, UET Lahore
Website:      https://syedmaaz-portfolio.web.app  (until custom domain)
Target domain: syedmaazalam.com or maazalam.dev

Canonical NAP (use identically everywhere):
  Name:    Syed Maaz Alam
  Address: Lahore, Punjab, Pakistan
  Phone:   [Add WhatsApp number here]
  Email:   imaazaalam@gmail.com
  Web:     https://syedmaaz-portfolio.web.app

Primary Keywords:
  "Syed Maaz Alam"
  "Maaz Alam web developer"
  "web developer in Lahore"
  "freelance web developer Pakistan"
  "real estate website developer Pakistan"
  "hire web developer Lahore"
  "how much does a website cost in Pakistan"
```

---

## 🔴 TIER 1 — BLOCKING (Must complete before anything else works for SEO)

> These are technical prerequisites. Without them, all content and schema work is invisible to Google.

- [ ] **Chunk 17: Google Search Console Setup (Pre-work — Day 1)**
  - Add property `https://syedmaaz-portfolio.web.app` in Google Search Console
  - Verify ownership via DNS TXT record or Firebase Hosting auto-verify
  - Note current index coverage (baseline: 0 or 1 pages)
  - Deliverable: GSC property confirmed active

- [ ] **Chunk 18: Static Pre-Rendering / SSG (Critical — Google sees empty HTML otherwise)**
  - Install `vite-ssg` or implement custom pre-render script using `vite-plugin-ssr`
  - Pre-render all public routes: `/`, `/about`, `/services`, `/projects`, `/projects/:slug`, `/blog`, `/blog/:slug`, `/contact`
  - Verify: `dist/index.html` and `dist/about/index.html` etc. contain full semantic HTML text visible without JS
  - Also verify crawlers receive content: `curl https://syedmaaz-portfolio.web.app | Select-String "Syed Maaz Alam"`
  - Verification: `npm run build` → check HTML files contain real text ✓

- [ ] **Chunk 19: URL Architecture & Routing Migration (Hash anchors → real routes)**
  - Current state: single `/` route with `#about`, `#projects`, `#services`, `#contact` anchors — these are NOT indexed as separate pages
  - Create dedicated routes: `/about`, `/services`, `/projects`, `/contact`
  - Migrate Navbar links from `href="#about"` → `href="/about"` etc.
  - Migrate Footer links identically
  - Add canonical `<link rel="canonical">` on every page
  - Add `robots.txt` blocking `/admin/` and `/admin/*`
  - Add 301 redirects: `/#about` → `/about`, `/#services` → `/services` in firebase.json
  - Verification: All 6 public routes return 200, `/admin/` returns 200 but is blocked in robots.txt

- [ ] **Chunk 20: robots.txt & sitemap.xml**
  - Create `public/robots.txt`:
    ```
    User-agent: *
    Allow: /
    Disallow: /admin/
    Disallow: /admin/*
    Sitemap: https://syedmaaz-portfolio.web.app/sitemap.xml
    ```
  - Create `scripts/generate-sitemap.js` that outputs `public/sitemap.xml` with all public routes, `lastmod`, `changefreq`, and `priority`
  - Add sitemap generation to `npm run build` script in `package.json`
  - Submit sitemap in Google Search Console after deployment
  - Verification: `https://syedmaaz-portfolio.web.app/robots.txt` and `/sitemap.xml` return valid content

---

## 🟡 TIER 2 — HIGH IMPACT (Core ranking signals — target these for top-10 placement)

- [ ] **Chunk 21: Meta Tags, Open Graph, Twitter Cards & Semantic HTML (Phase 2 & 3)**
  - Create `src/components/SEOHead.tsx` — renders into `<head>` via `react-helmet-async` or Vite SSG head injection
  - Per-page tags:
    | Page | Title (≤60 chars) | Meta Description (150–160 chars) |
    |------|-------------------|----------------------------------|
    | Home | `Syed Maaz Alam \| Web Developer in Lahore` | `Syed Maaz Alam is a full-stack web developer in Lahore, Pakistan. Building real estate websites, offline POS systems, and mobile apps. Hire Maaz Alam.` |
    | About | `About Syed Maaz Alam \| CS Student UET Lahore` | `Learn about Syed Maaz Alam — Computer Science student at UET Lahore and freelance web developer in Pakistan specializing in React, Firebase, and mobile apps.` |
    | Services | `Web Development Services — Syed Maaz Alam` | `Syed Maaz Alam offers freelance web development in Lahore: real estate websites, POS systems, Android apps, and full-stack platforms. Get a free quote.` |
    | Projects | `Projects by Syed Maaz Alam \| Portfolio` | `Browse production projects by Syed Maaz Alam: SmartPOS, SmartCricket, real estate platforms, and mobile APKs built in React, TypeScript & Firebase.` |
    | Contact | `Contact Syed Maaz Alam \| Hire a Web Developer` | `Hire Syed Maaz Alam — web developer in Lahore, Pakistan. Contact via email, WhatsApp, or the form. Available for freelance and full-time projects.` |
    | Blog | `Blog \| Syed Maaz Alam — Web Developer` | `Web development articles by Syed Maaz Alam: real estate websites, POS systems, React, Tailwind, and freelance development in Lahore, Pakistan.` |
  - Open Graph tags: `og:title`, `og:description`, `og:image` (1200×630), `og:url`, `og:type`, `og:site_name`
  - Twitter Card tags: `twitter:card=summary_large_image`, `twitter:title`, `twitter:description`, `twitter:image`
  - OG Image spec: `public/og-image.jpg` — portrait photo left side, name + "Web Developer · Lahore, Pakistan" right side, `#0B1F3B` background, white text, `syedmaaz-portfolio.web.app` URL bottom-right
  - Favicon set: `favicon.ico`, `favicon-32x32.png`, `favicon-16x16.png`, `apple-touch-icon.png` (180×180)
  - `site.webmanifest` with `name: "Syed Maaz Alam"`, `theme_color: "#0B1F3B"`, `background_color: "#F0F7FF"`
  - Semantic HTML: ensure `<header>`, `<nav>`, `<main>`, `<section aria-label="...">`, `<article>`, `<footer>` wrap each major section
  - Exactly one `<h1>` per page; `<h1>` on Home = "Syed Maaz Alam — Web Developer in Lahore, Pakistan"
  - Verification: `npm run build` ✓ · Validate OG tags at `https://www.opengraph.xyz`

- [ ] **Chunk 22: JSON-LD Structured Data (Phase 4)**
  - Create `src/lib/structuredData.ts` with typed schema generators
  - **Person schema** (inject on every page):
    ```json
    {
      "@type": "Person",
      "name": "Syed Maaz Alam",
      "alternateName": "Maaz Alam",
      "jobTitle": "Web Developer",
      "url": "https://syedmaaz-portfolio.web.app",
      "image": "https://syedmaaz-portfolio.web.app/syed-maaz-alam.jpg",
      "email": "imaazaalam@gmail.com",
      "address": { "@type": "PostalAddress", "addressLocality": "Lahore", "addressRegion": "Punjab", "addressCountry": "PK" },
      "alumniOf": { "@type": "CollegeOrUniversity", "name": "University of Engineering and Technology Lahore", "url": "https://www.uet.edu.pk" },
      "knowsAbout": ["React", "TypeScript", "Firebase", "Full-Stack Web Development", "Real Estate Websites", "POS Systems", "Android Development"],
      "sameAs": ["https://github.com/syedmaazalam", "https://www.linkedin.com/in/syed-maaz-alam-3aa0173a3"]
    }
    ```
  - **WebSite schema** with `SearchAction` (Home page only)
  - **ProfessionalService schema** (Services page): `areaServed: Lahore, Pakistan`, `serviceType: "Web Development"`
  - **SoftwareApplication schema** per project page (SmartPOS, SmartCricket, BrickPOS, real estate platform)
  - **BreadcrumbList schema** on all inner pages (`/about`, `/services`, `/projects`, `/blog`, `/contact`)
  - **FAQPage schema** on the Services page with 5 real questions about pricing and services
  - **Article schema** on each blog post (author, datePublished, dateModified, headline, image)
  - Verification: Validate all schemas at `https://validator.schema.org`

- [ ] **Chunk 23: Keyword-Rich About Page (300+ words, Phase 2)**
  - Create dedicated `/about` page (not just the scroll section)
  - Required content blocks:
    - **H1:** "About Syed Maaz Alam — Web Developer in Lahore, Pakistan"
    - **H2:** "Who I Am" — 80+ word intro: name, location (Lahore, Punjab, Pakistan), role, UET Lahore CS student
    - **H2:** "What I Build" — real estate websites, offline POS, Android APKs, full-stack dashboards; call out specific cities and clients where possible
    - **H2:** "My Skills & Tech Stack" — React 19, TypeScript, Tailwind CSS, Firebase, Capacitor, Node.js, SQL
    - **H2:** "Education" — CS student at UET Lahore (University of Engineering and Technology), Pakistan's top engineering university
    - **H2:** "Why Hire Maaz Alam" — 5-year track record, 15+ POS deployments, 99.9% uptime, offline-first specialist
    - **CTA:** Link to `/contact` and `/services`
  - Use keywords naturally: "Syed Maaz Alam", "web developer in Lahore", "freelance developer Pakistan", "real estate website", "UET Lahore"
  - All images: explicit `width` + `height`, descriptive `alt` text mentioning name where natural, `loading="lazy"`, `decoding="async"`
  - Portrait image: convert to WebP (`syed-maaz-alam.webp`) with JPG fallback
  - Verification: `npm run build` ✓

- [ ] **Chunk 24: Services Page with FAQ Accordion (Phase 2 & 6)**
  - Create dedicated `/services` page (replaces current services section)
  - **H1:** "Web Development Services by Syed Maaz Alam — Lahore, Pakistan"
  - Service cards (H2s): Real Estate Websites, Offline POS Systems, Android Mobile Apps, Full-Stack Web Platforms
  - Each card: 100+ word description, pricing range, deliverables list, tech stack used, turnaround time
  - FAQ accordion (also generates FAQPage schema):
    1. How much does a website cost in Pakistan?
    2. Do you build real estate websites in Lahore?
    3. Can you build a website that works offline?
    4. How long does it take to build a full-stack web app?
    5. Do you provide ongoing maintenance and support?
  - Add "Get a Free Quote" CTA linking to `/contact`
  - Internal links: Home → Services → Contact → Projects
  - Verification: `npm run build` ✓

- [ ] **Chunk 25: Contact Page with WhatsApp CTA (Phase 6)**
  - Create dedicated `/contact` page
  - **H1:** "Contact Syed Maaz Alam — Hire a Web Developer in Lahore"
  - Direct WhatsApp link: `https://wa.me/92XXXXXXXXXX?text=Hi%20Maaz%2C%20I%27d%20like%20to%20discuss%20a%20project`
  - Direct email link: `mailto:imaazaalam@gmail.com`
  - Contact form (re-use existing Firestore-backed form from `Contact.tsx`)
  - Lahore location card with text address: "Lahore, Punjab, Pakistan"
  - Response time badge: "Usually responds within 24 hours"
  - Canonical NAP: Name, Email, WhatsApp, City clearly displayed (matches all off-site profiles)
  - Verification: `npm run build` ✓

- [ ] **Chunk 26: Image Optimization — WebP/AVIF Conversion (Phase 5 Technical)**
  - Install `vite-plugin-imagemin` or `sharp` as a build-time image processor
  - Convert all JPG/PNG assets to WebP with AVIF fallback: `syed-maaz-alam.jpg` → `.webp` + `.avif`
  - Use `<picture>` element with `<source type="image/avif">`, `<source type="image/webp">`, `<img>` fallback
  - Set explicit `width` and `height` on every `<img>` to prevent CLS
  - Add `preload` link for LCP image (portrait photo) in `<head>`
  - Verify: LCP image is preloaded, no layout shift on paint
  - Verification: `npm run build` ✓

- [ ] **Chunk 27: Core Web Vitals — Code Splitting & Performance (Phase 5)**
  - Code-split all routes with `React.lazy()` and `<Suspense>`:
    - Admin bundle (all `/admin/*` routes) → separate chunk never loaded on public pages
    - Blog bundle → loaded only on `/blog/*`
    - Each heavy component (Projects 3D tilt, Skills marquee) → dynamic import
  - Add `<link rel="preconnect">` for Firebase, Google Fonts
  - Defer non-critical JS: `framer-motion` only imported in components that use it
  - Target CWV metrics: LCP < 2.5 s · CLS < 0.1 · INP < 200 ms
  - Run Lighthouse CLI baseline audit before changes:
    ```bash
    npx lighthouse https://syedmaaz-portfolio.web.app --output=json --output-path=./lighthouse-baseline.json --preset=perf --emulated-form-factor=mobile
    ```
  - Run post-optimization audit and compare
  - Verification: Lighthouse mobile Performance ≥ 90, SEO = 100, Accessibility ≥ 90, Best Practices ≥ 95

- [ ] **Chunk 28: Custom 404 Page (Phase 5 Technical)**
  - Create `src/pages/NotFound.tsx` with friendly design, logo, "Page not found", links back to Home, About, Contact
  - Configure Firebase Hosting to serve this for all 404s in `firebase.json`
  - Verify: navigating to `/nonexistent-page` returns 404 status and renders the custom page
  - Verification: `npm run build` ✓

---

## 🟢 TIER 3 — AUTHORITY BUILDERS (Rank #1 from here — ongoing content & off-site signals)

- [ ] **Chunk 29: Keyword Validation (do before writing any blog posts)**
  - For each planned blog topic, verify search volume using at least 2 of:
    - Google Trends (trends.google.com) → compare relative search interest Pakistan
    - Ubersuggest free tier → keyword volume, CPC, difficulty
    - Google autocomplete → note related suggestions (these are real queries)
    - Google Search Console (after setup) → actual impressions for your domain
  - Revise article titles based on actual demand. Priority order for Pakistan:
    1. "hire web developer in Lahore" / "web developer Lahore price"
    2. "real estate website Pakistan" / "property website developer"
    3. "how much does a website cost in Pakistan"
    4. "best web developers in Lahore"
    5. "freelance web developer Karachi / Islamabad / Pakistan"
  - Deliverable: Keyword research doc (`docs/keyword-research.md`) with final validated titles

- [ ] **Chunk 30: Blog Engine & 5 Keyword-Targeted Articles (Phase 6 Content)**
  - Create `/blog` listing page with article cards (title, date, reading time, excerpt, tag)
  - Create `/blog/:slug` article viewer with:
    - Article schema (JSON-LD)
    - `<time datetime="...">` with ISO date
    - Estimated reading time
    - Internal links to `/services`, `/projects`, `/contact` within body text
    - Author byline: "By **Syed Maaz Alam** | Web Developer, Lahore"
    - Social sharing buttons (Twitter, LinkedIn, WhatsApp)
  - Write 5 articles (titles confirmed after Chunk 29 keyword validation):
    1. **[Confirmed after validation]** — targets "real estate website developer"
    2. **[Confirmed after validation]** — targets "web developer in Lahore"
    3. **[Confirmed after validation]** — targets "how much does a website cost in Pakistan"
    4. **[Confirmed after validation]** — targets "freelance web developer Pakistan"
    5. **[Confirmed after validation]** — targets "Syed Maaz Alam" (personal brand, long-form profile post)
  - Each article: 800–1500 words, 1 internal link to `/contact`, 1 to `/services`, 1 to a relevant project case study
  - Verification: `npm run build` ✓

- [ ] **Chunk 31: Project Case Study Pages (Phase 6)**
  - Create individual case study pages under `/projects/:slug`:
    - `/projects/smartpos` — SmartPOS Enterprise POS (retail/supermarket)
    - `/projects/smartcricket` — SmartCricket Live Platform
    - `/projects/brickpos` — BrickPOS / Bhatta ERP
    - `/projects/real-estate-platform` — Real Estate Website (most SEO-valuable)
  - Each case study structure:
    - **H1:** "[Project Name] — Case Study by Syed Maaz Alam"
    - Problem statement (100 words)
    - Solution & architecture (150 words)
    - Tech stack badges
    - Key results / metrics (bullet list)
    - Screenshots or demo video embed
    - **CTA:** "Need a similar solution? → Contact Syed Maaz Alam"
    - SoftwareApplication JSON-LD schema
    - Internal link back to `/projects` and `/services`
  - Verification: `npm run build` ✓

- [ ] **Chunk 32: Client Testimonials Section (Phase 6)**
  - Re-add Testimonials section (removed in Chunk 7) with REAL testimonials only
  - Each testimonial: client name, company/project type, photo (optional), star rating, quote mentioning specific result
  - Add `Review` / `AggregateRating` JSON-LD schema to ProfessionalService schema
  - Display on Home page and `/services` page
  - Verification: `npm run build` ✓

- [ ] **Chunk 33: Final Lighthouse Audit & Score Verification (Phase 1 After)**
  - Run Lighthouse CLI on mobile and desktop for all 6 key pages
  - Target: Performance ≥ 90, SEO = 100, Accessibility ≥ 90, Best Practices ≥ 95
  - Document before vs. after scores table in `seo-checklist.md`
  - Fix any remaining issues before final deploy

- [ ] **Chunk 34: Final Production Build, GitHub Push & Deliverables**
  - `npm run build` (0 errors, 0 TS errors)
  - Deploy to Firebase Hosting (`syedmaaz-portfolio`)
  - Push to GitHub `syedmaazalam/portfolio` (main branch)
  - Generate final `seo-checklist.md` (see below)

---

## 📋 Chunk 34 Deliverable: seo-checklist.md Contents

The final `seo-checklist.md` file will document:

### Implemented Code
- [ ] SSG pre-rendering: all public routes pre-rendered as static HTML
- [ ] robots.txt: `/admin/` blocked, sitemap linked
- [ ] sitemap.xml: all public routes with lastmod + priority
- [ ] Canonical tags on every page
- [ ] SEOHead component: unique title + meta description per page
- [ ] Open Graph + Twitter Card tags with 1200×630 OG image
- [ ] site.webmanifest + apple-touch-icon + favicon set
- [ ] Person JSON-LD schema (every page)
- [ ] WebSite JSON-LD schema (Home)
- [ ] ProfessionalService JSON-LD schema (Services page)
- [ ] SoftwareApplication JSON-LD schemas (project pages)
- [ ] BreadcrumbList JSON-LD schemas (inner pages)
- [ ] FAQPage JSON-LD schema (Services page)
- [ ] Article JSON-LD schemas (blog posts)
- [ ] H1 on every page contains "Syed Maaz Alam"
- [ ] Semantic HTML: header, nav, main, section, article, footer
- [ ] All images: width, height, alt text, loading=lazy, WebP format
- [ ] Portrait image preloaded as LCP asset
- [ ] React.lazy code splitting: admin, blog, heavy components
- [ ] Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms
- [ ] Custom 404 page
- [ ] 6 public routes: `/`, `/about`, `/services`, `/projects`, `/contact`, `/blog`
- [ ] 5 blog articles with keyword-validated titles
- [ ] 4 project case study pages with schema
- [ ] Client testimonials section with AggregateRating schema
- [ ] WhatsApp CTA on Contact page
- [ ] Canonical NAP displayed on Contact page

### Before vs. After Lighthouse Scores
| Page | Before Performance | After | Before SEO | After | Before A11y | After |
|------|--------------------|-------|------------|-------|-------------|-------|
| Home | TBD | TBD | TBD | TBD | TBD | TBD |
| About | — | TBD | — | TBD | — | TBD |

### Manual Steps (Phase 7 — You Do These)

#### Week 1 — Verification & Local SEO
1. **Google Search Console** — go to [search.google.com/search-console](https://search.google.com/search-console), add `https://syedmaaz-portfolio.web.app`, verify via DNS TXT or HTML file, submit `sitemap.xml`, request indexing for `/`, `/about`, `/services`, `/projects`, `/contact`
2. **Google Business Profile** — go to [business.google.com](https://business.google.com), create a Service-Area Business (not storefront), category: "Web Designer", area: Lahore, Punjab, Pakistan. Use exact NAP. Add portfolio website link. Upload 5+ photos.
3. **Bing Webmaster Tools** — go to [bing.com/webmasters](https://bing.com/webmasters), import from Google Search Console, submit sitemap

#### Week 2 — Profile NAP Consistency (use the exact same bio & name on all)
> **Bio to use everywhere:** "Syed Maaz Alam is a web developer and CS student at UET Lahore, Pakistan, specializing in real estate websites, offline-first POS systems, and full-stack React applications. Available for freelance projects."
- [ ] **LinkedIn** — update headline: "Web Developer | React · Firebase · Full-Stack | Lahore, Pakistan", add portfolio URL, update About section with bio
- [ ] **GitHub** — update profile README with bio + link, add `website:` field in profile settings
- [ ] **GitLab** — update bio and website link
- [ ] **Instagram** — update bio: "Web Developer 🇵🇰 | Lahore | Real estate & POS systems | Link 👇", update website link
- [ ] **X (Twitter)** — update bio and website link
- [ ] **Upwork** — create profile: title "Full-Stack Web Developer | React, Firebase, POS Systems | Lahore, Pakistan", add portfolio link
- [ ] **Fiverr** — create gig: "Real Estate Website Developer in Pakistan", add portfolio link
- [ ] **Dev.to** — create account, publish the 5 blog articles there too (canonical back to your site), add bio
- [ ] **Medium** — create account, republish articles with canonical back to your site
- [ ] **Stack Overflow** — update profile bio and website link
- [ ] **Behance / Dribbble** — add portfolio screenshots, link to your site

#### Week 3 — Backlink Building
- [ ] **GitHub README** — update `syedmaazalam/portfolio` README with badges and "Built by Syed Maaz Alam" + live site link
- [ ] **GitHub profile README** — create `syedmaazalam/syedmaazalam` repo, add pinned profile README with bio and portfolio link
- [ ] **Client sites** — add "Website designed & developed by [Syed Maaz Alam](https://syedmaaz-portfolio.web.app)" to footer of sites you've built for clients
- [ ] **UET Lahore** — if the university has a student directory or project gallery, add your profile/project there
- [ ] **Local directories** — submit to PakWheels Business, Rozee.pk profile, LinkedIn jobs (shows up in Google)
- [ ] **Answer questions on Stack Overflow / Reddit** — answer web dev questions and link to relevant blog posts (not spam, only when genuinely helpful)

#### Week 4 — Custom Domain
- [ ] Purchase `syedmaazalam.com` from Namecheap/Cloudflare Registrar (~$12/year)
  - Alternative: `maazalam.dev` (developer-specific TLD, strong signal)
- [ ] Add custom domain to Firebase Hosting (Settings → Custom Domain → verify DNS)
- [ ] Set up 301 redirects: `syedmaaz-portfolio.web.app` → `syedmaazalam.com` (Firebase can do this)
- [ ] Update all social profiles to new domain
- [ ] Update sitemap, canonical tags, and schema `url` fields to new domain
- [ ] Submit new URL to Google Search Console as a separate property
- [ ] Request re-indexing of all pages under new domain

#### Ongoing (Monthly)
- [ ] Publish 1 new blog article per month targeting a keyword from the validated list
- [ ] Check Google Search Console for new impressions — which queries is Google associating with your site?
- [ ] Monitor Core Web Vitals report in GSC → fix any issues flagged
- [ ] Update portfolio with new projects and case studies
- [ ] Ask satisfied clients for a Google Review on your Business Profile
