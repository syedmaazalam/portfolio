# Syed Maaz Alam — Modern Engineer Portfolio & Admin Portal

[![Live Demo](https://img.shields.io/badge/Live_Site-syedmaaz--portfolio.web.app-2563EB?style=for-the-badge&logo=firebase&logoColor=white)](https://syedmaazalam.firebaseapp.com)
[![React 19](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-Hosting_%26_Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)

A portfolio website and reactive administrative control center designed for **Syed Maaz Alam**, specializing in offline-first POS systems, cross-platform Android mobile APKs, desktop document workbenches, and modern full-stack web platforms.

---

## 🌟 Highlights & Key Features

- **Dynamic Public Showcase:**
  - **Hero Section:** Word-by-word headline reveal, dual interactive magnetic CTA buttons, and floating tech badges.
  - **About Section:** Prominent rectangular portrait photo card, live career metrics counter, and specialized engineering philosophy.
  - **Interactive Projects Bento:** 3D tilt hover physics, live demo links, repository badges, and tech category chips.
  - **Services Grid:** Detailed offerings across Offline POS architecture, Android APK builds, and full-stack web platforms.
  - **Live Contact Form:** Real-time inquiry submissions with instant validation and dual-tier resilient queuing.

- **Integrated Admin Control Center (`/admin`):**
  - **Secure Authentication:** Protected route guards with Firebase Auth and resilient offline-first master key support.
  - **Real-time Messages Inbox (`/admin/inbox`):** Unified communications dashboard with instant updates and status tracking.
  - **Project & Service Managers:** Live CRUD operations with drag/order priority and instant Firestore / local broadcast sync.
  - **About & Portrait Manager:** Immediate live updates to biography, career metrics, and rectangular portrait image URL.
  - **Settings & Socials:** Centralized management of social links, master credentials, and custom pricing tiers.

- **Resilient Dual-Tier Sync Architecture:**
  - Operates reliably even during intermittent network drops using `localStorage` caching, `BroadcastChannel` cross-tab events, and real-time Cloud Firestore synchronization.
  - Zero permission interruption: background sync ensures zero downtime.

- **Full Dark & Light Mode Theme Support:**
  - Class-based theme system with custom CSS tokens (`#0B1F3B`, `#2563EB`, `#60A5FA`, `#DBEAFE`, `#F0F7FF`).
  - Defaults to clean modern light mode on initial visit, seamlessly toggling to deep navy dark mode.

---

## 🛠️ Tech Stack

- **Frontend:** React 19, TypeScript, Vite
- **Styling & Motion:** Tailwind CSS v4, Framer Motion, Lenis Smooth Scroll, Lucide Icons
- **Backend & Realtime:** Google Cloud Firestore, Firebase Authentication, Firebase Hosting
- **State & Sync:** Custom Reactive Observers, BroadcastChannel API, LocalStorage persistence

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or pnpm

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/syedmaazalam/portfolio.git
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Production Build:**
   ```bash
   npm run build
   ```

5. **Deploy to Firebase Hosting:**
   ```bash
   npx firebase-tools deploy --only hosting:syedmaaz-portfolio
   ```

---

## 📁 Project Architecture

```
developer-portfolio/
├── public/                 # Static assets & portrait photo
├── src/
│   ├── components/         # Public portfolio components
│   │   ├── admin/          # Admin Portal shell, login, and modules
│   │   │   └── views/      # Dashboard, Inbox, Projects, Services, About, Settings
│   │   ├── About.tsx       # Bio & career statistics
│   │   ├── Contact.tsx     # Direct inquiry form
│   │   ├── Hero.tsx        # Hero banner & intro
│   │   ├── Navbar.tsx      # Floating nav with theme toggle & admin button
│   │   ├── Projects.tsx    # 3D interactive projects showcase
│   │   ├── Services.tsx    # Technical capabilities grid
│   │   ├── Skills.tsx      # Dual infinite logo marquees
│   │   └── ThemeToggle.tsx # Light/Dark mode switcher
│   ├── lib/
│   │   ├── firebase.ts     # Firebase app initialization & config
│   │   └── firestoreService.ts # Realtime subscriptions, CRUD, & dual-tier cache
│   ├── App.tsx             # Route management (/ and /admin/*)
│   └── main.tsx            # App bootstrap
└── firebase.json           # Firebase Hosting rewrites & configuration
```

---

## 👤 Author

**Syed Maaz Alam**
- 🌐 Portfolio: [syedmaazalam.firebaseapp.com](https://syedmaazalam.firebaseapp.com)
- 💼 LinkedIn: [syed-maaz-alam](https://www.linkedin.com/in/syed-maaz-alam-3aa0173a3)
- 🐙 GitHub: [@syedmaazalam](https://github.com/syedmaazalam)
- 📧 Email: `imaazaalam@gmail.com`
