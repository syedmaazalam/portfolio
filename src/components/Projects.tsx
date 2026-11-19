import React, { useRef, useState, useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useInView } from 'framer-motion'
import { ExternalLink, Sparkles, Layers, ArrowUpRight, Smartphone, Download, HardDrive, MessageSquare } from 'lucide-react'
import { MagneticButton } from './MagneticButton'
import { subscribeProjects } from '../lib/firestoreService'

export interface Project {
  id: number | string
  title: string
  category: 'Point of Sale & ERP' | 'Mobile APKs' | 'Tools & Utilities' | string
  typeLabel: string
  description: string
  tags: string[]
  liveUrl?: string
  apkDownload?: string
  gradient: string
  statsBadge: string
}

const allProjects: Project[] = [
  {
    id: 1,
    title: 'SmartPOS — Offline Retail & Enterprise POS',
    category: 'Point of Sale & ERP',
    typeLabel: 'Retail & Multi-User Desktop/Mobile',
    description:
      'Production-tested offline-first Point of Sale application. Features 58mm/80mm thermal receipt printing, barcode scanning, shift logs, low stock alerts, customer credit ledgers, and zero-latency local IndexedDB persistence.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Capacitor', 'IndexedDB', 'ESC/POS'],
    apkDownload: 'SmartPOS-v2.1.apk',
    gradient: 'from-[#0B1F3B] via-[#1E3A8A] to-[#2563EB]',
    statsBadge: 'v2.1 Ready • Offline-First',
  },
  {
    id: 2,
    title: 'SmartPharmacy & CarePlus Dispensary',
    category: 'Point of Sale & ERP',
    typeLabel: 'Medical POS & Dispensary',
    description:
      'Comprehensive pharmaceutical management and dispensing system. Features medicine batch number tracking, expiry date monitors, prescription lookup, distributor balances, and instant drug search.',
    tags: ['React', 'Node.js', 'Tailwind', 'Capacitor', 'IndexedDB'],
    apkDownload: 'SmartPharmacy-v1.7.apk',
    gradient: 'from-[#1E3A8A] via-[#2563EB] to-[#60A5FA]',
    statsBadge: 'v1.7 Live • Medical Grade',
  },
  {
    id: 3,
    title: 'BrickPOS / Bhatta Commercial ERP',
    category: 'Point of Sale & ERP',
    typeLabel: 'Industrial ERP & Depot Management',
    description:
      'Dedicated logistics and sales manager for commercial brick kilns (Bhatta) and building depot operations. Tracks raw earth/coal supply, vehicle dispatch logs, driver slips, worker payroll, and client accounts.',
    tags: ['React', 'Vite', 'Tailwind', 'Capacitor', 'Embedded Storage'],
    apkDownload: 'BrickPOS-Classy.apk',
    gradient: 'from-[#0B1F3B] via-[#2563EB] to-[#93C5FD]',
    statsBadge: 'Classy Edition • Commercial',
  },
  {
    id: 4,
    title: 'SmartCricket Live Platform & APK Hub',
    category: 'Mobile APKs',
    typeLabel: 'Sports Web App & Distribution Hub',
    description:
      'High-performance live cricket scoring and distribution platform built with React 19, Motion, and Firebase. Features direct APK distribution, match summaries, and real-time cloud data synchronization.',
    tags: ['React 19', 'Vite', 'Tailwind CSS', 'Motion', 'Firebase Firestore'],
    liveUrl: 'https://smartcricket-website.web.app',
    apkDownload: 'SmartCricket.apk',
    gradient: 'from-[#0B1F3B] via-[#1E40AF] to-[#2563EB]',
    statsBadge: 'Deployed on Firebase',
  },
  {
    id: 5,
    title: 'Cricket Scorer Mobile Application',
    category: 'Mobile APKs',
    typeLabel: 'Android Mobile Application',
    description:
      'Ball-by-ball mobile cricket scorer with Capacitor Android integration. Calculates over-by-over run rates, bowler economy, fall-of-wickets history, player milestones, and generates exportable scorecard graphics.',
    tags: ['React 19', 'Capacitor Android', 'Firebase', 'html2canvas', 'Vitest'],
    apkDownload: 'SmartCricket-v1.3.apk',
    gradient: 'from-[#1E3A8A] via-[#3B82F6] to-[#93C5FD]',
    statsBadge: 'Android APK • 60fps',
  },
  {
    id: 6,
    title: 'ExpenseMaster & SmartExpenses',
    category: 'Mobile APKs',
    typeLabel: 'Cross-Platform Financial Suite',
    description:
      'Offline-first personal finance and expense manager engineered with Domain-Driven Clean Architecture in Flutter & React/Capacitor. Supports multi-currency wallets, category budgets, visual charts, and PDF statement exports.',
    tags: ['Flutter', 'Dart', 'React', 'Capacitor', 'SQLite', 'Charts'],
    apkDownload: 'SmartExpenses-v2.1.apk',
    gradient: 'from-[#0B1F3B] via-[#2563EB] to-[#60A5FA]',
    statsBadge: 'v2.1 Mobile Suite',
  },
  {
    id: 7,
    title: 'Offline PDF Workbench & Studio',
    category: 'Tools & Utilities',
    typeLabel: 'Privacy-First Document Workbench',
    description:
      'A 100% offline, client-side PDF document suite built with React 19, Mozilla PDF.js, and pdf-lib (along with a PyQt5 desktop studio). Allows instant merging, splitting, rotation, signing, and annotating without cloud upload.',
    tags: ['React 19', 'PDF.js', 'pdf-lib', 'Tailwind CSS', 'Python PyQt5'],
    gradient: 'from-[#1E3A8A] via-[#2563EB] to-[#93C5FD]',
    statsBadge: '100% Local & Offline',
  },
  {
    id: 8,
    title: 'OpenReview — Local Chess Game Reviewer',
    category: 'Tools & Utilities',
    typeLabel: 'Browser Extension & Engine',
    description:
      'Private, unlimited local chess game review extension for Chrome and Firefox. Leverages local Stockfish engine evaluation to spot blunders, best moves, and graph position swings without paid subscriptions.',
    tags: ['JavaScript', 'Stockfish AI', 'WebExtensions', 'PGN Engine'],
    gradient: 'from-[#0B1F3B] via-[#1E3A8A] to-[#60A5FA]',
    statsBadge: 'Local Stockfish AI',
  },
  {
    id: 9,
    title: 'Automated Cold Email Engine (Mail Sender)',
    category: 'Tools & Utilities',
    typeLabel: 'Outreach & Delivery System',
    description:
      'Personalized cold email outreach engine and web application. Supports CSV lead ingestion, human-in-the-loop review, automated placeholder replacement, Gmail OAuth2 REST API / SMTP dispatch, and SQLite delivery tracking.',
    tags: ['Python', 'Flask', 'Gmail API', 'OAuth2', 'SQLite'],
    gradient: 'from-[#0B1F3B] via-[#2563EB] to-[#93C5FD]',
    statsBadge: 'Gmail OAuth2 REST API',
  },
]

const categories = ['All', 'Point of Sale & ERP', 'Mobile APKs', 'Tools & Utilities'] as const

function TiltProjectCard({ project, index }: { project: Project; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 200, damping: 20 })
  const mouseYSpring = useSpring(y, { stiffness: 200, damping: 20 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['8deg', '-8deg'])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-8deg', '8deg'])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
      style={{ perspective: 1000 }}
      className="w-full flex"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="group relative rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 overflow-hidden shadow-md hover:shadow-2xl transition-shadow duration-500 flex flex-col w-full bg-white/85 dark:bg-[#0B1F3B]/85"
      >
        {/* Project Visual Header Banner */}
        <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#0B1F3B] flex items-center justify-center">
          <div
            className={`absolute inset-0 bg-gradient-to-tr ${project.gradient} opacity-90 transition-transform duration-700 ease-out group-hover:scale-110`}
          />

          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-black/40 pointer-events-none" />

          {/* Mockup UI Window preview */}
          <div className="relative z-10 w-5/6 h-5/6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/25 p-3.5 shadow-2xl flex flex-col justify-between transition-transform duration-500 ease-out group-hover:scale-105 group-hover:-translate-y-1">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="text-[10px] font-mono text-white/90 px-2 py-0.5 rounded-full bg-black/25 border border-white/15">
                {project.typeLabel}
              </span>
            </div>

            <div className="my-auto text-center px-2">
              <h4 className="text-white font-extrabold text-base sm:text-lg tracking-tight drop-shadow-sm line-clamp-1">
                {project.title}
              </h4>
              <p className="text-white/80 text-[11px] font-mono mt-0.5">Syed Maaz Alam Engineering</p>
            </div>

            <div className="flex items-center justify-between text-[10px] text-white/80 font-mono pt-1.5 border-t border-white/15">
              <span className="flex items-center gap-1">
                <Layers className="w-3 h-3 text-[#93C5FD]" /> Production
              </span>
              <span className="text-[#93C5FD] font-semibold">{project.statsBadge}</span>
            </div>
          </div>

          <div className="absolute top-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="w-8 h-8 rounded-full bg-white/95 dark:bg-[#0B1F3B] backdrop-blur-md text-[#0B1F3B] dark:text-[#F0F7FF] flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
              <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </div>

        {/* Card Content & Meta */}
        <div className="p-6 flex flex-col flex-grow justify-between bg-white/60 dark:bg-transparent">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-[#2563EB] dark:text-[#60A5FA] mb-1.5 flex items-center gap-1.5">
              <Sparkles className="w-3 h-3" />
              {project.category}
            </div>

            <h3 className="text-lg font-bold text-[#0B1F3B] dark:text-[#F0F7FF] group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors mb-2 leading-snug">
              {project.title}
            </h3>

            <p className="text-xs sm:text-sm text-[#0B1F3B]/75 dark:text-[#F0F7FF]/75 leading-relaxed mb-4 line-clamp-3">
              {project.description}
            </p>

            {/* Tech Stack Tags */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#0B1F3B] dark:text-[#F0F7FF] border border-[#60A5FA]/30"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Action Links */}
          <div className="flex items-center gap-2 pt-3 border-t border-[#DBEAFE] dark:border-[#60A5FA]/20">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#0B1F3B] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#1d4ed8] text-white text-xs font-semibold transition-colors shadow-sm group/btn"
              >
                <span>Live Portal</span>
                <ExternalLink className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-0.5" />
              </a>
            ) : project.apkDownload ? (
              <div className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#0B1F3B] dark:bg-[#2563EB] text-white text-xs font-semibold shadow-sm">
                <Smartphone className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span>APK Available</span>
              </div>
            ) : (
              <div className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#0B1F3B] dark:bg-[#2563EB] text-white text-xs font-semibold shadow-sm">
                <HardDrive className="w-3.5 h-3.5 text-[#60A5FA]" />
                <span>Offline Suite</span>
              </div>
            )}

            <button
              onClick={() => {
                const el = document.getElementById('contact')
                if (el) el.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-full bg-white dark:bg-white/10 text-[#0B1F3B] dark:text-[#F0F7FF] border border-[#DBEAFE] dark:border-[#60A5FA]/20 text-xs font-semibold hover:bg-[#DBEAFE]/40 dark:hover:bg-white/15 hover:border-[#60A5FA] transition-all"
            >
              <Download className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
              <span>Inquire</span>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export function Projects() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [projectList, setProjectList] = useState<Project[]>(allProjects)

  useEffect(() => {
    const unsub = subscribeProjects((items) => {
      if (items && items.length > 0) {
        const mapped: Project[] = items.map((p, idx) => ({
          id: p.id || idx,
          title: p.title,
          category: p.category || 'Point of Sale & ERP',
          typeLabel: p.category || 'Production System',
          description: p.description,
          tags: p.tags ? p.tags.split(',').map((t) => t.trim()) : ['React', 'Full-Stack'],
          liveUrl: p.liveUrl || undefined,
          apkDownload: p.githubUrl || undefined,
          gradient: 'from-[#0B1F3B] via-[#1E3A8A] to-[#2563EB]',
          statsBadge: p.published ? 'Production Ready' : 'Featured',
        }))
        setProjectList(mapped)
      } else {
        setProjectList(allProjects)
      }
    })
    return () => unsub()
  }, [])

  const filteredProjects =
    selectedCategory === 'All'
      ? projectList
      : projectList.filter((p) => p.category === selectedCategory)

  return (
    <section id="projects" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F0F7FF] dark:bg-[#0B1F3B] relative transition-colors duration-200">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/25 border border-[#60A5FA]/40 text-[#2563EB] dark:text-[#60A5FA] text-xs font-semibold uppercase tracking-wider mb-3"
          >
            Syed Maaz Alam Portfolio
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF]"
          >
            All Software Systems &amp; Mobile Applications
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70"
          >
            Explore my full suite of offline-first commercial Point of Sale systems, Android APK builds, live web portals, and local privacy tools.
          </motion.p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`relative px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#0B1F3B] dark:bg-[#2563EB] text-white shadow-md'
                    : 'bg-white dark:bg-white/10 text-[#0B1F3B] dark:text-[#F0F7FF] border border-[#DBEAFE] dark:border-[#60A5FA]/20 hover:border-[#60A5FA] hover:bg-[#DBEAFE]/30 dark:hover:bg-white/15'
                }`}
              >
                {cat} {cat === 'All' ? `(${allProjects.length})` : `(${allProjects.filter((p) => p.category === cat).length})`}
              </button>
            )
          })}
        </div>

        {/* Projects Grid (3 cols on desktop, responsive) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project, index) => (
            <TiltProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 text-center">
          <MagneticButton
            onClick={() => {
              const el = document.getElementById('contact')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}
            className="inline-flex items-center gap-2 px-8 py-3 rounded-full bg-white dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/20 text-[#0B1F3B] dark:text-[#F0F7FF] font-semibold text-xs shadow-sm hover:border-[#2563EB] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" />
            <span>Need custom software or an Android APK developed? Let&apos;s talk!</span>
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}
