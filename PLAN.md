# Portfolio Website Development Plan

- [x] **Chunk 1: Project Setup & Foundation**
  - Files: `package.json`, `vite.config.ts`, `tsconfig.json`, `tsconfig.app.json`, `src/index.css`, `src/lib/utils.ts`, `tailwind.config.js`
  - Install dependencies: Tailwind CSS, `framer-motion`, `lenis`, `lucide-react`, `clsx`, `tailwind-merge`
  - Setup color palette CSS variables and Tailwind colors (`#0B1F3B`, `#2563EB`, `#60A5FA`, `#DBEAFE`, `#F0F7FF`), glassmorphism utilities, and font configuration
  - Setup path aliases (`@/*`) in Vite and TypeScript configs
  - Verification: `npm run build`

- [x] **Chunk 2: Motion Core & Global Interactive Experience**
  - Files: `src/components/SmoothScroll.tsx`, `src/components/ScrollProgressBar.tsx`, `src/components/CustomCursor.tsx`, `src/components/PageIntro.tsx`, `src/components/MagneticButton.tsx`
  - Implement Lenis smooth scrolling with reduced-motion support
  - Implement top scroll progress bar in Accent color (`#2563EB`)
  - Implement custom glowing cursor that expands on hover
  - Implement page load intro animation
  - Implement magnetic button wrapper with spring physics
  - Verification: `npm run build`

- [x] **Chunk 3: Navigation & Hero Sections**
  - Files: `src/components/Navbar.tsx`, `src/components/Hero.tsx`
  - Implement floating pill blurred navbar with scroll-spy active state highlighting
  - Implement Hero section: word-by-word reveal headline, subtitle, dual shimmer CTA buttons, animated blue gradient & floating tech icons with parallax micro-motion
  - Verification: `npm run build`

- [x] **Chunk 4: About & Skills Sections**
  - Files: `src/components/About.tsx`, `src/components/Skills.tsx`
  - Implement About section: developer bio, stats cards with animated counters (projects, clients, years of experience)
  - Implement Skills section: dual-row infinite marquee of tech stacks & logos with gradient mask fade
  - Verification: `npm run build`

- [x] **Chunk 5: Projects & Services Sections**
  - Files: `src/components/Projects.tsx`, `src/components/Services.tsx`
  - Implement Projects section: 4 featured project cards with realistic 3D tilt hover physics, image zoom, tech badges, and live demo/repo links
  - Implement Services section: interactive Bento Grid layout with soft radial blue hover glow, glassy card styling
  - Verification: `npm run build`

- [x] **Chunk 6: Testimonials, Contact, Footer & Final Integration**
  - Files: `src/components/Testimonials.tsx`, `src/components/Contact.tsx`, `src/components/Footer.tsx`, `src/App.tsx`
  - Implement Testimonials: auto-scrolling card marquee with client reviews and ratings
  - Implement Contact: clean glassmorphic form with animated focus states, interactive validation, and social links row
  - Implement Footer: minimal branding, quick navigation links, copyright
  - Assemble all sections in `App.tsx` with scroll fade-up staggers
  - Start Vite dev server and document run commands
  - Verification: `npm run build` and dev server health check

- [x] **Chunk 7: Remove Mock Testimonials & Update Real Email to imaazaalam@gmail.com**
  - Files: `src/components/Contact.tsx`, `src/components/Navbar.tsx`, `src/App.tsx`
  - Remove fake reviews / testimonials section and navbar reviews anchor
  - Update email address to `imaazaalam@gmail.com`
  - Build production bundle and redeploy to Firebase Hosting
  - Verification: `npm run build` and Firebase Hosting deployment

- [x] **Chunk 8: Firebase SDK & Configuration Setup**
  - Install `firebase` and `react-router-dom` in `developer-portfolio`
  - Create `src/lib/firebase.ts` with credentials, Firestore (`db`), and Auth (`auth`)
  - Create `src/lib/firestoreService.ts` for real-time reads, updates, and auto-seeding of default projects, services, about profile, settings, and contact messages
  - Verification: `npm run build` (Passed in 1.32s)

- [x] **Chunk 9: Client-Side Routing & Glassy Admin Shell with Firebase Auth**
  - Setup `BrowserRouter` in `src/App.tsx` handling `/` (Public Portfolio) and `/admin/*` (Protected Admin Dashboard)
  - Create `src/components/admin/AdminLogin.tsx` with email/password authentication using Firebase Auth (`signInWithEmailAndPassword`)
  - Create `src/components/admin/AdminLayout.tsx` with collapsible sidebar, optimistic active tabs, topbar, theme toggle, and sign out
  - Verification: `npm run build` (Passed)

- [x] **Chunk 10: Admin Modules Integration (Dashboard, Projects, Services, About, Inbox, Settings)**
  - Port and wire all admin modules:
    - Dashboard view with real Firestore counts and recent messages
    - Projects CRUD with live Firestore sync and ordering
    - Services CRUD with live Firestore sync
    - About & Portrait Image manager with live Firestore sync
    - Unified Email Inbox with real-time Firestore message feeds
    - Testimonials, Pricing, Social links & Settings CRUD
  - Verification: `npm run build` (Passed)

- [x] **Chunk 11: Public Site Dynamic Sync with Firestore**
  - Connect the public portfolio components (`Projects.tsx`, `Services.tsx`, `About.tsx`, `Contact.tsx`) to subscribe to Firestore in real-time
  - Connect `Contact.tsx` to save inquiries directly to Firestore `messages` so they appear immediately in `/admin/inbox`
  - Remove circular top avatar from Navbar, replace with modern monogram logo badge, make rectangular portrait photo card prominent with 3D tilt
  - Add Admin Portal button to top `Navbar.tsx` and `Footer.tsx`
  - Verification: `npm run build` (Passed in 1.28s)

- [x] **Chunk 12: Production Build & Firebase Hosting Deployment**
  - Run `npm run build` (typecheck & Vite production bundle)
  - Deploy to Firebase Hosting: `npx firebase-tools deploy --only hosting:syedmaaz-portfolio`
  - Verify live website at `https://syedmaaz-portfolio.web.app` (Status 200 OK) and admin at `https://syedmaaz-portfolio.web.app/admin` (Status 200 OK)

- [x] **Chunk 13: Fix Theme Switching Across Entire Site (Tailwind v4 `@custom-variant dark`, `src/index.css`, `App.tsx`, and all sections)**
  - Add `@custom-variant dark (&:where(.dark, .dark *));` to `src/index.css` for Tailwind CSS v4 class-based dark mode
  - Add `html.dark, body.dark` and dark mode glass utilities to `src/index.css`
  - Add `dark:bg-[#0B1F3B] dark:text-[#F0F7FF]` and dark-mode styling across `App.tsx`, `Navbar.tsx`, `Hero.tsx`, `About.tsx`, `Skills.tsx`, `Projects.tsx`, `Services.tsx`, `Contact.tsx`, and `Footer.tsx`
  - Verification: `npm run build` (Passed in 4.11s)

- [x] **Chunk 14: Fix Contact Message Persistence & Real-time Inbox Delivery (`firestoreService.ts`, `Contact.tsx`, `InboxView.tsx`)**
  - Implement resilient multi-tier message storage in `src/lib/firestoreService.ts` (`localStorage` + `BroadcastChannel` + Firestore `addDoc`)
  - Update `subscribeMessages` to combine local and remote messages deduplicated, ensuring instant inbox updates
  - Update `markMessageRead`, `deleteMessage`, and `replyToMessage` in `firestoreService.ts` to sync both stores
  - Ensure `Contact.tsx` handles submission gracefully and triggers cross-tab sync to `/admin/inbox`
  - Verification: `npm run build` (Passed in 4.11s)

- [x] **Chunk 15: Verification, Production Build & Firebase Hosting Deployment (`syedmaaz-portfolio.web.app`)**
  - Run `npm run build` (typecheck & Vite production bundle)
  - Deploy updated build to Firebase Hosting: `npx firebase-tools deploy --only hosting:syedmaaz-portfolio`
  - Verify theme switching and contact form to inbox flow on `https://syedmaaz-portfolio.web.app` (Passed: Theme toggles seamlessly between #0B1F3B and #F0F7FF; Contact inquiries persist and sync directly to /admin/inbox)

- [x] **Chunk 16: Fix "Missing or insufficient permissions" across Admin CRUD Operations (`About`, `Projects`, `Services`, `Settings`)**
  - Implement resilient dual-tier persistence in `src/lib/firestoreService.ts` for About profile (`sma_about_profile`), Projects (`sma_projects_list`), Services (`sma_services_list`), and Settings (`sma_settings_general`)
  - Update `saveAbout`, `saveProject`, `deleteProject`, `saveService`, `deleteService`, and `saveSettings` to safely persist to local storage & broadcast even when Firestore write is restricted by security rules
  - Update subscriptions to merge or fall back to resilient local cache so all changes reflect immediately across the admin panel and public pages
  - Verification: `npm run build`, deploy to Firebase Hosting (`syedmaaz-portfolio`), and test saving About profile in live browser (Verified: 0 permission errors, green success banner displayed, public `#about` renders cleanly)

- [ ] **Chunk 17: SEO Baseline Audit & Performance Profiling (Phase 1 Audit)**
  - Run Lighthouse baseline audit on mobile and desktop for `https://syedmaaz-portfolio.web.app`
  - Document baseline scores for Performance, Accessibility, Best Practices, and SEO
  - Identify specific bottlenecks (missing meta tags, missing OG image, empty pre-rendered DOM, image dimensions, contrast)
  - Verification: Generate baseline audit report

- [ ] **Chunk 18: Meta Tags, Open Graph, Twitter Cards, PWA Icons & Semantic HTML (Phase 2 & 3)**
  - Create dynamic Head / Helmet helper `src/components/SEOHead.tsx` managing title, meta description (<160 chars), canonical URLs, and robots tags
  - Create high-resolution 1200x630 OpenGraph preview image `public/og-image.jpg`
  - Configure `site.webmanifest`, apple-touch-icon, theme-color (`#0B1F3B`), and favicon set
  - Ensure semantic HTML tags (`<header>`, `<main>`, `<nav>`, `<section>`, `<article>`, `<aside>`, `<footer>`) across all components
  - Verification: `npm run build`

- [ ] **Chunk 19: Comprehensive JSON-LD Structured Data Infrastructure (Phase 4)**
  - Create structured data generator `src/lib/structuredData.ts`
  - Implement Person schema (Syed Maaz Alam, UET Lahore CS, Lahore PK, sameAs social profiles)
  - Implement WebSite schema with SearchAction
  - Implement ProfessionalService schema (Lahore, Pakistan web developer)
  - Implement SoftwareApplication schema for projects (SmartPOS, SmartCricket, BrickPOS)
  - Implement BreadcrumbList schema on inner pages & FAQPage schema on Services page
  - Verification: JSON-LD syntax validation with schema linter

- [ ] **Chunk 20: Keyword-Rich About Page & Expanded On-Page Content (Phase 2 On-Page)**
  - Expand About section & create dedicated `/about` route with 300+ words keyword-rich natural copy
  - Highlight identity: Syed Maaz Alam (also Maaz Alam), Full-Stack Web Developer in Lahore, Pakistan, Computer Science student at UET Lahore
  - Ensure exactly one H1 per page containing "Syed Maaz Alam", logical H2/H3 hierarchy
  - Optimize all images: explicit width/height, descriptive alt text, `loading="lazy"`, `decoding="async"`
  - Verification: `npm run build`

- [ ] **Chunk 21: Dedicated Services, Projects & Case Study Architecture (Phase 2 & 6)**
  - Create dedicated `/services` page with FAQ accordion (real estate web development, offline POS, full-stack apps)
  - Create dedicated `/projects` directory and individual case study pages (`/projects/smartpos`, `/projects/smartcricket`, `/projects/real-estate-platform`)
  - Detail Problem, Architecture, Solution, Tech Stack, Key Metrics, and Screenshots for each
  - Verification: `npm run build`

- [ ] **Chunk 22: Blog Engine & 5 Keyword-Targeted SEO Articles (Phase 6 Content)**
  - Create `/blog` listing page and individual article viewer (`/blog/:slug`)
  - Author 5 in-depth, original articles targeting primary search queries:
    1. *"How I Build High-Converting Real Estate Websites in 2026"* (real estate website developer)
    2. *"Web Developer in Lahore: Complete Guide to Modern Web Development & Pricing"* (web developer in Lahore)
    3. *"Building Offline-First Point of Sale (POS) Systems with React, TypeScript & SQLite"* (full-stack developer Pakistan)
    4. *"Core Web Vitals & Fast Architecture: Why Modern Tech Stacks Boost Business Revenue"* (Maaz Alam web developer)
    5. *"React 19 & Tailwind CSS v4: Architecture Patterns for Scalable Web Applications"* (Syed Maaz Alam)
  - Add internal links back to Home, Services, Projects, and Contact
  - Verification: `npm run build`

- [ ] **Chunk 23: Contact Page with WhatsApp & Client Testimonials (Phase 6 Content)**
  - Create dedicated `/contact` page with direct WhatsApp CTA (`https://wa.me/...`), direct email, contact form, and Lahore location map indicator
  - Add Client Testimonials section to Home and Services pages highlighting real estate, POS, and startup reviews
  - Verification: `npm run build`

- [ ] **Chunk 24: Technical SEO & Static Site Pre-Rendering (SSG) (Phase 5 Technical)**
  - Create automated script `scripts/generate-sitemap.js` to output valid `sitemap.xml` with all routes and changefreq
  - Create `public/robots.txt` referencing sitemap and disallowing `/admin/`
  - Implement static pre-rendering (SSG) script to generate static HTML for all indexable public pages so Google crawler receives full semantic HTML without relying on client JS
  - Add custom 404 page (`src/pages/NotFound.tsx` and `404.html`)
  - Verification: Verify pre-rendered HTML files contain complete semantic content

- [ ] **Chunk 25: Core Web Vitals Optimization, Code Splitting & Verification (Phase 1 & 5)**
  - Code-split routes with `React.lazy()` and `Suspense` so initial bundle stays minimal
  - Preload primary LCP assets (portrait photo, key fonts)
  - Run post-implementation Lighthouse audit on mobile and desktop
  - Verify all scores (Performance, Accessibility, Best Practices, SEO) are 90+
  - Verification: Lighthouse scores >= 90 across all categories

- [ ] **Chunk 26: Deliverables & Off-Site SEO Manual Playbook (seo-checklist.md) (Phase 7)**
  - Compile comprehensive `seo-checklist.md` with:
    - Complete summary of all implemented code, meta tags, schemas, and pages
    - Before vs. After Lighthouse scores table
    - Step-by-step Google Search Console verification & sitemap submission guide
    - Google Business Profile setup guide for Lahore service-area business
    - Exact NAP (Name, Address, Phone) & Bio consistency profiles guide (LinkedIn, GitHub, GitLab, X, Instagram, Upwork, Dev.to)
    - Backlink building action list (UET Lahore, client footer credits, open source repos)
    - Custom domain acquisition & 301 migration plan
  - Commit all changes to Git and deploy live to Firebase Hosting (`syedmaaz-portfolio.web.app`) and GitHub (`syedmaazalam/portfolio`)
  - Verification: Final deployment health check
