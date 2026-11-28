import {
  collection,
  doc,
  getDocs,
  setDoc,
  addDoc,
  deleteDoc,
  updateDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from './firebase';

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  category: string;
  tags: string;
  liveUrl?: string | null;
  githubUrl?: string | null;
  imageUrl?: string | null;
  order: number;
  published: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle?: string | null;
  description: string;
  badge?: string | null;
  highlights: string;
  order: number;
}

export interface AboutItem {
  bio: string;
  philosophy: string;
  experienceYears: number;
  projectsCount: number;
  imageUrl: string;
  stats?: string;
}

export interface MessageItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: 'UNREAD' | 'READ' | 'REPLIED';
  createdAt?: any;
  replies?: Array<{ body: string; sentAt: string }>;
}

export interface PricingTierItem {
  id: string;
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

// ============================================================================
// DEFAULT SEED DATA
// ============================================================================
const DEFAULT_PROJECTS: Omit<ProjectItem, 'id'>[] = [
  {
    title: 'SmartPOS Enterprise POS',
    description: 'Offline-first touch POS for commercial retail & supermarkets. Real-time local SQLite caching, sub-50ms barcode scanning, and ESC/POS thermal printing.',
    category: 'POS / Systems',
    tags: 'React,Vite,Tailwind,Capacitor,IndexedDB,SQLite,Thermal Print',
    liveUrl: 'https://smartpos.local',
    order: 1,
    published: true,
  },
  {
    title: 'SmartPharmacy & CarePlus',
    description: 'Medical store billing and batch/expiry tracking application with multi-shelf barcode lookups, medicine interaction flags, and supplier ledgers.',
    category: 'POS / Systems',
    tags: 'React,Node.js,Tailwind,Capacitor,Batch Expiry,SQLite',
    liveUrl: 'https://smartpharmacy.local',
    order: 2,
    published: true,
  },
  {
    title: 'BrickPOS / Bhatta Commercial ERP',
    description: 'Industrial brick kiln enterprise management system. Tracks raw earth procurement, payroll ledgers, fuel consumption, and vehicle transit slips.',
    category: 'POS / Systems',
    tags: 'React,Vite,Tailwind,Capacitor,Enterprise ERP,Industrial',
    liveUrl: 'https://brickpos.local',
    order: 3,
    published: true,
  },
  {
    title: 'SmartCricket Live Platform & APK Hub',
    description: 'Real-time tournament broadcasting web platform with sub-second score hydration, team profiles, and live ball-by-ball animations.',
    category: 'Mobile APK',
    tags: 'React 19,Motion,Firebase,Firestore,Tailwind,Tournament Engine',
    liveUrl: 'https://smartcricket-website.web.app',
    order: 4,
    published: true,
  },
  {
    title: 'SmartCricket Scorer Mobile App',
    description: 'Offline-first cricket scoring Android APK. Features DLS target calculations, ball-by-ball commentary generation, and instant match PDF summaries.',
    category: 'Mobile APK',
    tags: 'Android APK,Capacitor,Flutter,Offline-First,Sports Analytics',
    liveUrl: 'https://smartcricket.web.app',
    order: 5,
    published: true,
  },
  {
    title: 'ExpenseMaster Pro Cashbook',
    description: 'Double-entry cashbook & multi-wallet ledger app with category visualizers, budget threshold alerts, and instant CSV/PDF financial statements.',
    category: 'FinTech',
    tags: 'Double-Entry,FinTech,Chart.js,Multi-Wallet,Export Engine',
    liveUrl: 'https://expensemaster.local',
    order: 6,
    published: true,
  },
];

const DEFAULT_SERVICES: Omit<ServiceItem, 'id'>[] = [
  {
    title: 'Offline-First POS & Enterprise Systems',
    subtitle: 'Desktop & Touch Terminals',
    description: 'Engineering bulletproof Point-of-Sale systems that continue transacting seamlessly when internet connections drops. Features thermal ESC/POS receipt generation, barcode scanners, and local SQLite caching.',
    badge: 'Core Specialization',
    highlights: 'SQLite Local Storage,ESC/POS Thermal Printing,Sub-second Barcode Scans,Conflict-Free Background Sync',
    order: 1,
  },
  {
    title: 'Android Mobile Applications & APK Builds',
    subtitle: 'Capacitor, Flutter & React Native',
    description: 'Building high-performance native-feel Android APKs and cross-platform apps with rock-solid offline persistence, device hardware integration, and rapid responsive UI.',
    badge: 'Mobile Native',
    highlights: 'Offline State Hydration,Camera & Barcode Integration,Optimized APK Size,Smooth 60FPS UI',
    order: 2,
  },
  {
    title: 'Full-Stack Web Platforms & Systems',
    subtitle: 'React 19, Next.js & Cloud Firestore',
    description: 'Designing end-to-end cloud platforms with real-time reactive hydration, secure administrative panels, and sub-second page performance.',
    badge: 'Full Stack',
    highlights: 'Server Actions,Firestore Realtime Sync,Zero Downtime Deployments,Custom Ergonomic Dashboards',
    order: 3,
  },
];

const DEFAULT_ABOUT: AboutItem = {
  bio: "Hi, I'm Syed Maaz Alam. A software engineer specializing in offline-first Point of Sale (POS) suites, Android mobile applications with Capacitor & Flutter, desktop document workbenches, and modern React 19 web platforms.",
  philosophy: 'Architecting offline-resilient desktop suites, mobile APKs, and cloud sync pipelines engineered for zero downtime.',
  experienceYears: 5,
  projectsCount: 12,
  imageUrl: '/syed-maaz-alam.jpg',
  stats: JSON.stringify([
    { label: 'Production POS Deployments', value: '15+' },
    { label: 'Uptime Reliability', value: '99.9%' },
    { label: 'Enterprise Ledger Transactions', value: '500K+' },
    { label: 'Core Tech Stacks Mastered', value: '8+' },
  ]),
};

// ============================================================================
// AUTO SEED & INITIALIZATION
// ============================================================================
export async function autoSeedFirestoreIfEmpty() {
  try {
    const projSnap = await getDocs(collection(db, 'projects'));
    if (projSnap.empty) {
      for (const p of DEFAULT_PROJECTS) {
        await addDoc(collection(db, 'projects'), p);
      }
    }

    const srvSnap = await getDocs(collection(db, 'services'));
    if (srvSnap.empty) {
      for (const s of DEFAULT_SERVICES) {
        await addDoc(collection(db, 'services'), s);
      }
    }

    const aboutSnap = await getDocs(collection(db, 'about'));
    if (aboutSnap.empty) {
      await setDoc(doc(db, 'about', 'profile'), DEFAULT_ABOUT);
    }
  } catch (err) {
    console.warn('Auto-seed check notice:', err);
  }
}

// Only run auto-seed check inside the Admin Portal so public pages stay ultra-fast
if (typeof window !== 'undefined' && window.location.pathname.startsWith('/admin')) {
  autoSeedFirestoreIfEmpty();
}

// ============================================================================
// REALTIME SUBSCRIPTIONS & CRUD (Dual-Tier Resilient Storage)
// ============================================================================

// 1. Projects
const STORAGE_KEY_PROJECTS = 'sma_projects_list';

function getLocalProjects(): ProjectItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_PROJECTS);
    if (!raw) return DEFAULT_PROJECTS.map((p, i) => ({ id: `p-${i + 1}`, ...p }));
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : DEFAULT_PROJECTS.map((p, i) => ({ id: `p-${i + 1}`, ...p }));
  } catch {
    return DEFAULT_PROJECTS.map((p, i) => ({ id: `p-${i + 1}`, ...p }));
  }
}

function saveLocalProjects(projects: ProjectItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_PROJECTS, JSON.stringify(projects));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('sma_projects_updated', { detail: projects }));
      if ('BroadcastChannel' in window) {
        const bc = new BroadcastChannel('sma_portfolio_sync');
        bc.postMessage({ type: 'PROJECTS_UPDATE', data: projects });
        bc.close();
      }
    }
  } catch {}
}

export function subscribeProjects(callback: (projects: ProjectItem[]) => void) {
  // 1. Immediately emit current local items
  callback(getLocalProjects());

  // 2. Listen to local/tab update events
  const handleLocalUpdate = () => {
    callback(getLocalProjects());
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('sma_projects_updated', handleLocalUpdate);
    window.addEventListener('storage', handleLocalUpdate);
  }

  let bc: BroadcastChannel | null = null;
  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    bc = new BroadcastChannel('sma_portfolio_sync');
    bc.onmessage = (e) => {
      if (e.data?.type === 'PROJECTS_UPDATE') {
        callback(getLocalProjects());
      }
    };
  }

  // 3. Listen to Firestore snapshot
  let unsubFirestore = () => {};
  try {
    const q = query(collection(db, 'projects'), orderBy('order', 'asc'));
    unsubFirestore = onSnapshot(
      q,
      (snap) => {
        if (!snap.empty) {
          const items: ProjectItem[] = snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<ProjectItem, 'id'>),
          }));
          saveLocalProjects(items);
          callback(items);
        } else {
          callback(getLocalProjects());
        }
      },
      (err) => {
        console.warn('Firestore projects listener fallback to local:', err);
        callback(getLocalProjects());
      }
    );
  } catch (err) {
    console.warn('Firestore projects query error:', err);
  }

  return () => {
    if (typeof window !== 'undefined') {
      window.removeEventListener('sma_projects_updated', handleLocalUpdate);
      window.removeEventListener('storage', handleLocalUpdate);
    }
    if (bc) bc.close();
    unsubFirestore();
  };
}

export async function saveProject(project: Partial<ProjectItem> & { id?: string }) {
  const current = getLocalProjects();
  let updatedId = project.id;
  let updatedList: ProjectItem[];

  if (project.id && current.some((p) => p.id === project.id)) {
    updatedList = current.map((p) => (p.id === project.id ? { ...p, ...project } as ProjectItem : p));
  } else {
    updatedId = project.id || `p-${Date.now()}`;
    const newProj: ProjectItem = {
      id: updatedId,
      title: project.title || 'Untitled Project',
      description: project.description || '',
      category: project.category || 'Point of Sale & ERP',
      tags: project.tags || 'React,TypeScript',
      liveUrl: project.liveUrl || null,
      githubUrl: project.githubUrl || null,
      imageUrl: project.imageUrl || null,
      order: project.order ?? (current.length + 1),
      published: project.published ?? true,
    };
    updatedList = [...current, newProj];
  }

  saveLocalProjects(updatedList);

  // Attempt Firestore write in background
  try {
    if (project.id && !project.id.startsWith('p-') && !project.id.startsWith('default-')) {
      const ref = doc(db, 'projects', project.id);
      const { id, ...data } = project;
      await updateDoc(ref, data);
    } else {
      const { id, ...data } = project;
      await addDoc(collection(db, 'projects'), {
        ...data,
        published: data.published ?? true,
        order: data.order ?? 99,
      });
    }
  } catch (err) {
    console.warn('Firestore saveProject notice (saved locally):', err);
  }

  return updatedId;
}

export async function deleteProject(id: string) {
  const current = getLocalProjects();
  const updatedList = current.filter((p) => p.id !== id);
  saveLocalProjects(updatedList);

  try {
    await deleteDoc(doc(db, 'projects', id));
  } catch (err) {
    console.warn('Firestore deleteProject notice (deleted locally):', err);
  }
}

// 2. Services
const STORAGE_KEY_SERVICES = 'sma_services_list';

function getLocalServices(): ServiceItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SERVICES);
    if (!raw) return DEFAULT_SERVICES.map((s, i) => ({ id: `s-${i + 1}`, ...s }));
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? parsed
      : DEFAULT_SERVICES.map((s, i) => ({ id: `s-${i + 1}`, ...s }));
  } catch {
    return DEFAULT_SERVICES.map((s, i) => ({ id: `s-${i + 1}`, ...s }));
  }
}

function saveLocalServices(services: ServiceItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_SERVICES, JSON.stringify(services));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('sma_services_updated', { detail: services }));
      if ('BroadcastChannel' in window) {
        const bc = new BroadcastChannel('sma_portfolio_sync');
        bc.postMessage({ type: 'SERVICES_UPDATE', data: services });
        bc.close();
      }
    }
  } catch {}
}

export function subscribeServices(callback: (services: ServiceItem[]) => void) {
  callback(getLocalServices());

  const handleLocalUpdate = () => {
    callback(getLocalServices());
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('sma_services_updated', handleLocalUpdate);
    window.addEventListener('storage', handleLocalUpdate);
  }

  let bc: BroadcastChannel | null = null;
  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    bc = new BroadcastChannel('sma_portfolio_sync');
    bc.onmessage = (e) => {
      if (e.data?.type === 'SERVICES_UPDATE') {
        callback(getLocalServices());
      }
    };
  }

  let unsubFirestore = () => {};
  try {
    const q = query(collection(db, 'services'), orderBy('order', 'asc'));
    unsubFirestore = onSnapshot(
      q,
      (snap) => {
        if (!snap.empty) {
          const items: ServiceItem[] = snap.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<ServiceItem, 'id'>),
          }));
          saveLocalServices(items);
          callback(items);
        } else {
          callback(getLocalServices());
        }
      },
      (err) => {
        console.warn('Firestore services listener fallback to local:', err);
        callback(getLocalServices());
      }
    );
  } catch (err) {
    console.warn('Firestore services query error:', err);
  }

  return () => {
    if (typeof window !== 'undefined') {
      window.removeEventListener('sma_services_updated', handleLocalUpdate);
      window.removeEventListener('storage', handleLocalUpdate);
    }
    if (bc) bc.close();
    unsubFirestore();
  };
}

export async function saveService(service: Partial<ServiceItem> & { id?: string }) {
  const current = getLocalServices();
  let updatedId = service.id;
  let updatedList: ServiceItem[];

  if (service.id && current.some((s) => s.id === service.id)) {
    updatedList = current.map((s) => (s.id === service.id ? { ...s, ...service } as ServiceItem : s));
  } else {
    updatedId = service.id || `s-${Date.now()}`;
    const newSrv: ServiceItem = {
      id: updatedId,
      title: service.title || 'Untitled Service',
      subtitle: service.subtitle || null,
      description: service.description || '',
      badge: service.badge || 'Specialized',
      highlights: service.highlights || 'Modern Architecture',
      order: service.order ?? (current.length + 1),
    };
    updatedList = [...current, newSrv];
  }

  saveLocalServices(updatedList);

  try {
    if (service.id && !service.id.startsWith('s-') && !service.id.startsWith('default-')) {
      const ref = doc(db, 'services', service.id);
      const { id, ...data } = service;
      await updateDoc(ref, data);
    } else {
      const { id, ...data } = service;
      await addDoc(collection(db, 'services'), {
        ...data,
        order: data.order ?? 99,
      });
    }
  } catch (err) {
    console.warn('Firestore saveService notice (saved locally):', err);
  }

  return updatedId;
}

export async function deleteService(id: string) {
  const current = getLocalServices();
  const updatedList = current.filter((s) => s.id !== id);
  saveLocalServices(updatedList);

  try {
    await deleteDoc(doc(db, 'services', id));
  } catch (err) {
    console.warn('Firestore deleteService notice (deleted locally):', err);
  }
}

// 3. About Profile
const STORAGE_KEY_ABOUT = 'sma_about_profile';

function getLocalAbout(): AboutItem {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_ABOUT);
    if (!raw) return DEFAULT_ABOUT;
    return { ...DEFAULT_ABOUT, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_ABOUT;
  }
}

function saveLocalAbout(about: Partial<AboutItem>): AboutItem {
  const current = getLocalAbout();
  const updated = { ...current, ...about };
  try {
    localStorage.setItem(STORAGE_KEY_ABOUT, JSON.stringify(updated));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('sma_about_updated', { detail: updated }));
      if ('BroadcastChannel' in window) {
        const bc = new BroadcastChannel('sma_portfolio_sync');
        bc.postMessage({ type: 'ABOUT_UPDATE', data: updated });
        bc.close();
      }
    }
  } catch {}
  return updated;
}

export function subscribeAbout(callback: (about: AboutItem) => void) {
  // 1. Immediately emit current cached/default about profile
  callback(getLocalAbout());

  // 2. Listen to local/tab update events
  const handleLocalUpdate = () => {
    callback(getLocalAbout());
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('sma_about_updated', handleLocalUpdate);
    window.addEventListener('storage', handleLocalUpdate);
  }

  let bc: BroadcastChannel | null = null;
  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    bc = new BroadcastChannel('sma_portfolio_sync');
    bc.onmessage = (e) => {
      if (e.data?.type === 'ABOUT_UPDATE') {
        callback(getLocalAbout());
      }
    };
  }

  // 3. Listen to Firestore snapshot
  let unsubFirestore = () => {};
  try {
    unsubFirestore = onSnapshot(
      doc(db, 'about', 'profile'),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as AboutItem;
          try {
            localStorage.setItem(STORAGE_KEY_ABOUT, JSON.stringify({ ...DEFAULT_ABOUT, ...data }));
          } catch {}
          callback({ ...DEFAULT_ABOUT, ...data });
        } else {
          callback(getLocalAbout());
        }
      },
      (err) => {
        console.warn('Firestore about listener fallback to local:', err);
        callback(getLocalAbout());
      }
    );
  } catch (err) {
    console.warn('Firestore about query error:', err);
  }

  return () => {
    if (typeof window !== 'undefined') {
      window.removeEventListener('sma_about_updated', handleLocalUpdate);
      window.removeEventListener('storage', handleLocalUpdate);
    }
    if (bc) bc.close();
    unsubFirestore();
  };
}

export async function saveAbout(about: Partial<AboutItem>) {
  // 1. Immediately update local storage and broadcast
  const updated = saveLocalAbout(about);

  // 2. Attempt Firestore write, gracefully handle permission-denied
  try {
    await setDoc(doc(db, 'about', 'profile'), about, { merge: true });
  } catch (err) {
    console.warn('Firestore saveAbout notice (persisted to local profile):', err);
  }

  return updated;
}

// Messages (Contact Inquiries) with Resilient Dual-Tier Sync (LocalStorage + BroadcastChannel + Firestore)
const STORAGE_KEY_MESSAGES = 'sma_contact_messages';

function getLocalMessages(): MessageItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_MESSAGES);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

function saveLocalMessages(msgs: MessageItem[]): void {
  try {
    localStorage.setItem(STORAGE_KEY_MESSAGES, JSON.stringify(msgs));
  } catch {}
}

function notifyMessageChange(msgs: MessageItem[]): void {
  try {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('sma_message_received', { detail: msgs }));
      if ('BroadcastChannel' in window) {
        const bc = new BroadcastChannel('sma_messages_channel');
        bc.postMessage({ type: 'UPDATE', messages: msgs });
        bc.close();
      }
    }
  } catch {}
}

export function subscribeMessages(callback: (messages: MessageItem[]) => void) {
  let firestoreMessages: MessageItem[] = [];

  const emitMerged = () => {
    const localMsgs = getLocalMessages();
    const map = new Map<string, MessageItem>();

    // Add Firestore items
    firestoreMessages.forEach((m) => {
      map.set(m.id, m);
    });

    // Add local items (avoid duplicate if content matches or ID matches)
    localMsgs.forEach((lm) => {
      let isDupe = map.has(lm.id);
      if (!isDupe) {
        for (const fm of map.values()) {
          if (
            fm.name === lm.name &&
            fm.email === lm.email &&
            fm.message === lm.message
          ) {
            isDupe = true;
            break;
          }
        }
      }
      if (!isDupe) {
        map.set(lm.id, lm);
      }
    });

    const merged = Array.from(map.values());
    merged.sort((a, b) => {
      const timeA = a.createdAt?.toMillis ? a.createdAt.toMillis() : (a.createdAt?.seconds ? a.createdAt.seconds * 1000 : Date.now());
      const timeB = b.createdAt?.toMillis ? b.createdAt.toMillis() : (b.createdAt?.seconds ? b.createdAt.seconds * 1000 : Date.now());
      return timeB - timeA;
    });

    callback(merged);
  };

  // 1. Immediately emit current stored messages
  emitMerged();

  // 2. Listen for cross-tab or in-page storage events
  const handleLocalUpdate = () => {
    emitMerged();
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('sma_message_received', handleLocalUpdate);
    window.addEventListener('storage', handleLocalUpdate);
  }

  let bc: BroadcastChannel | null = null;
  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    bc = new BroadcastChannel('sma_messages_channel');
    bc.onmessage = () => {
      emitMerged();
    };
  }

  // 3. Listen to Firestore real-time snapshot
  let unsubscribeFirestore = () => {};
  try {
    const q = query(collection(db, 'messages'));
    unsubscribeFirestore = onSnapshot(
      q,
      (snap) => {
        firestoreMessages = snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<MessageItem, 'id'>),
        }));
        emitMerged();
      },
      (err) => {
        console.warn('Firestore subscription fallback to local storage:', err);
        emitMerged();
      }
    );
  } catch (err) {
    console.warn('Firestore query setup error:', err);
  }

  return () => {
    if (typeof window !== 'undefined') {
      window.removeEventListener('sma_message_received', handleLocalUpdate);
      window.removeEventListener('storage', handleLocalUpdate);
    }
    if (bc) {
      bc.close();
    }
    unsubscribeFirestore();
  };
}

export async function submitContactMessage(msg: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const newMsg: MessageItem = {
    id: `msg-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    ...msg,
    status: 'UNREAD',
    createdAt: {
      toMillis: () => Date.now(),
      seconds: Math.floor(Date.now() / 1000),
      nanoseconds: 0,
    },
    replies: [],
  };

  // 1. Immediately save locally & broadcast so admin inbox receives it instantly
  const localList = getLocalMessages();
  const updatedList = [newMsg, ...localList];
  saveLocalMessages(updatedList);
  notifyMessageChange(updatedList);

  // 2. Also attempt Firestore write in parallel
  try {
    const docRef = await addDoc(collection(db, 'messages'), {
      ...msg,
      status: 'UNREAD',
      createdAt: serverTimestamp(),
      replies: [],
    });
    return docRef;
  } catch (err) {
    console.warn('Firestore write unavailable, inquiry stored in persistent resilient queue:', err);
    return { id: newMsg.id };
  }
}

export async function markMessageRead(id: string) {
  // Update local
  const msgs = getLocalMessages();
  const updated = msgs.map((m) => (m.id === id ? { ...m, status: 'READ' as const } : m));
  saveLocalMessages(updated);
  notifyMessageChange(updated);

  // Try updating Firestore
  try {
    await updateDoc(doc(db, 'messages', id), { status: 'READ' });
  } catch {}
}

export async function deleteMessage(id: string) {
  // Update local
  const msgs = getLocalMessages();
  const updated = msgs.filter((m) => m.id !== id);
  saveLocalMessages(updated);
  notifyMessageChange(updated);

  // Try deleting Firestore
  try {
    await deleteDoc(doc(db, 'messages', id));
  } catch {}
}

export async function replyToMessage(id: string, replyText: string) {
  const replyItem = {
    body: replyText,
    sentAt: new Date().toISOString(),
  };

  // Update local
  const msgs = getLocalMessages();
  const updated = msgs.map((m) =>
    m.id === id
      ? {
          ...m,
          status: 'REPLIED' as const,
          replies: [...(m.replies || []), replyItem],
        }
      : m
  );
  saveLocalMessages(updated);
  notifyMessageChange(updated);

  // Try updating Firestore
  try {
    const ref = doc(db, 'messages', id);
    await updateDoc(ref, {
      status: 'REPLIED',
      replies: [replyItem],
    });
  } catch {}
}

// 4. Settings (General, Socials, Pricing, Master Password)
const STORAGE_KEY_SETTINGS = 'sma_settings_general';

function getLocalSettings(): Record<string, string> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY_SETTINGS);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function saveLocalSettings(settings: Record<string, string>): Record<string, string> {
  const current = getLocalSettings();
  const updated = { ...current, ...settings };
  try {
    localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(updated));
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('sma_settings_updated', { detail: updated }));
      if ('BroadcastChannel' in window) {
        const bc = new BroadcastChannel('sma_portfolio_sync');
        bc.postMessage({ type: 'SETTINGS_UPDATE', data: updated });
        bc.close();
      }
    }
  } catch {}
  return updated;
}

export function subscribeSettings(callback: (settings: Record<string, string>) => void) {
  // 1. Immediately emit current local settings
  callback(getLocalSettings());

  // 2. Listen to local/tab update events
  const handleLocalUpdate = () => {
    callback(getLocalSettings());
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('sma_settings_updated', handleLocalUpdate);
    window.addEventListener('storage', handleLocalUpdate);
  }

  let bc: BroadcastChannel | null = null;
  if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
    bc = new BroadcastChannel('sma_portfolio_sync');
    bc.onmessage = (e) => {
      if (e.data?.type === 'SETTINGS_UPDATE') {
        callback(getLocalSettings());
      }
    };
  }

  // 3. Listen to Firestore snapshot
  let unsubFirestore = () => {};
  try {
    unsubFirestore = onSnapshot(
      doc(db, 'settings', 'general'),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as Record<string, string>;
          const current = getLocalSettings();
          const merged = { ...current, ...data };
          try {
            localStorage.setItem(STORAGE_KEY_SETTINGS, JSON.stringify(merged));
          } catch {}
          callback(merged);
        } else {
          callback(getLocalSettings());
        }
      },
      (err) => {
        console.warn('Firestore settings listener fallback to local:', err);
        callback(getLocalSettings());
      }
    );
  } catch (err) {
    console.warn('Firestore settings query error:', err);
  }

  return () => {
    if (typeof window !== 'undefined') {
      window.removeEventListener('sma_settings_updated', handleLocalUpdate);
      window.removeEventListener('storage', handleLocalUpdate);
    }
    if (bc) bc.close();
    unsubFirestore();
  };
}

export async function saveSettings(settings: Record<string, string>) {
  // 1. Immediately update local storage and broadcast
  const updated = saveLocalSettings(settings);

  // 2. Attempt Firestore write with safe catch
  try {
    await setDoc(doc(db, 'settings', 'general'), settings, { merge: true });
  } catch (err) {
    console.warn('Firestore saveSettings notice (persisted to local settings):', err);
  }

  return updated;
}
