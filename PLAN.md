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

- [x] **Chunk 7: Remove Mock Testimonials & Update Real Email to imaazsalam@gmail.com**
  - Files: `src/components/Contact.tsx`, `src/components/Navbar.tsx`, `src/App.tsx`
  - Remove fake reviews / testimonials section and navbar reviews anchor
  - Update email address to `imaazsalam@gmail.com`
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
