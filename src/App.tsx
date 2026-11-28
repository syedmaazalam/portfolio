import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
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
import { Testimonials } from '@/components/Testimonials';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { SEOHead } from '@/components/SEOHead';
import { PAGE_META } from '@/lib/seoConfig';
import { buildProfessionalServiceSchema, buildWebSiteSchema } from '@/lib/structuredData';

// Static-friendly direct imports for SSG public pages (lazy-loaded in client bundle where helpful)
import AboutPage from '@/pages/AboutPage';
import ServicesPage from '@/pages/ServicesPage';
import ProjectsPage from '@/pages/ProjectsPage';
import CaseStudyPage from '@/pages/CaseStudyPage';
import BlogPage from '@/pages/BlogPage';
import BlogPostPage from '@/pages/BlogPostPage';
import ContactPage from '@/pages/ContactPage';
import NotFoundPage from '@/pages/NotFoundPage';

// Lazy-load Admin Portal & Views so public visitors never download Admin/Auth JS
const AdminLogin = lazy(() =>
  import('@/components/admin/AdminLogin').then((m) => ({ default: m.AdminLogin }))
);
const AdminLayout = lazy(() =>
  import('@/components/admin/AdminLayout').then((m) => ({ default: m.AdminLayout }))
);
const DashboardView = lazy(() =>
  import('@/components/admin/views/DashboardView').then((m) => ({ default: m.DashboardView }))
);
const ProjectsView = lazy(() =>
  import('@/components/admin/views/ProjectsView').then((m) => ({ default: m.ProjectsView }))
);
const ServicesView = lazy(() =>
  import('@/components/admin/views/ServicesView').then((m) => ({ default: m.ServicesView }))
);
const AboutView = lazy(() =>
  import('@/components/admin/views/AboutView').then((m) => ({ default: m.AboutView }))
);
const InboxView = lazy(() =>
  import('@/components/admin/views/InboxView').then((m) => ({ default: m.InboxView }))
);
const SettingsView = lazy(() =>
  import('@/components/admin/views/SettingsView').then((m) => ({ default: m.SettingsView }))
);
const SocialView = lazy(() =>
  import('@/components/admin/views/SocialView').then((m) => ({ default: m.SocialView }))
);
const PricingView = lazy(() =>
  import('@/components/admin/views/PricingView').then((m) => ({ default: m.PricingView }))
);

function PortfolioHome() {
  const meta = PAGE_META.home;

  return (
    <SmoothScroll>
      <SEOHead
        title={meta.title}
        description={meta.description}
        path={meta.path}
        schemas={[buildWebSiteSchema(), buildProfessionalServiceSchema(true)]}
      />

      <PageIntro />
      <CustomCursor />
      <ScrollProgressBar />
      <Navbar />

      <main className="min-h-screen bg-[#F0F7FF] dark:bg-[#0B1F3B] text-[#0B1F3B] dark:text-[#F0F7FF] antialiased selection:bg-[#DBEAFE] selection:text-[#2563EB] transition-colors duration-200">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </SmoothScroll>
  );
}

function AdminLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#F0F7FF] dark:bg-[#0B1F3B] text-[#0B1F3B] dark:text-[#F0F7FF] font-mono text-xs">
      Loading Admin Portal...
    </div>
  );
}

export function AppRoutes() {
  return (
    <Suspense fallback={<AdminLoader />}>
      <Routes>
        {/* Public SEO Routes */}
        <Route path="/" element={<PortfolioHome />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:slug" element={<CaseStudyPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:slug" element={<BlogPostPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Admin Login & Protected Control Center */}
        <Route path="/admin/login" element={<AdminLogin />} />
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

        {/* Custom 404 Page */}
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
