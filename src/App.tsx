import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { SmoothScroll } from '@/components/SmoothScroll';
import { ScrollProgressBar } from '@/components/ScrollProgressBar';
import { CustomCursor } from '@/components/CustomCursor';
import { PageIntro } from '@/components/PageIntro';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Projects } from '@/components/Projects';
import { Services } from '@/components/Services';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

// Admin Views
import { AdminLogin } from '@/components/admin/AdminLogin';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { DashboardView } from '@/components/admin/views/DashboardView';
import { ProjectsView } from '@/components/admin/views/ProjectsView';
import { ServicesView } from '@/components/admin/views/ServicesView';
import { AboutView } from '@/components/admin/views/AboutView';
import { InboxView } from '@/components/admin/views/InboxView';
import { SettingsView } from '@/components/admin/views/SettingsView';
import { SocialView } from '@/components/admin/views/SocialView';
import { PricingView } from '@/components/admin/views/PricingView';

function PortfolioHome() {
  return (
    <SmoothScroll>
      {/* Page Load Intro Reveal */}
      <PageIntro />

      {/* Interactive Soft Blue Custom Glow Cursor */}
      <CustomCursor />

      {/* Top Accent Color Scroll Progress Bar */}
      <ScrollProgressBar />

      {/* 1. Floating Pill Blurred Navbar */}
      <Navbar />

      <main className="min-h-screen bg-[#F0F7FF] dark:bg-[#0B1F3B] text-[#0B1F3B] dark:text-[#F0F7FF] antialiased selection:bg-[#DBEAFE] selection:text-[#2563EB] transition-colors duration-200">
        {/* 2. Hero Section */}
        <Hero />

        {/* 3. About Section with Animated Counters */}
        <About />

        {/* 4. Skills Infinite Tech Marquee */}
        <Skills />

        {/* 5. Projects Section with 3D Tilt Cards */}
        <Projects />

        {/* 6. Services Bento Grid with Hover Glow */}
        <Services />

        {/* 7. Contact Form with Focus Animations & Socials */}
        <Contact />
      </main>

      {/* 8. Minimal Footer */}
      <Footer />
    </SmoothScroll>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Visitor Portfolio */}
        <Route path="/" element={<PortfolioHome />} />

        {/* Admin Login */}
        <Route path="/admin/login" element={<AdminLogin />} />

        {/* Protected Admin Control Center */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<DashboardView />} />
          <Route path="projects" element={<ProjectsView />} />
          <Route path="services" element={<ServicesView />} />
          <Route path="about" element={<AboutView />} />
          <Route path="inbox" element={<InboxView />} />
          <Route path="testimonials" element={<ProjectsView />} />
          <Route path="pricing" element={<PricingView />} />
          <Route path="social" element={<SocialView />} />
          <Route path="settings" element={<SettingsView />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
