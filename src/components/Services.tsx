import React, { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Code,
  Sparkles,
  Zap,
  Layers,
  ArrowRight,
  ShieldCheck,
  CheckCircle,
} from 'lucide-react'
import { subscribeServices, type ServiceItem } from '../lib/firestoreService'

interface BentoCardProps {
  title: string
  subtitle: string
  description: string
  icon: React.ElementType
  className?: string
  badge?: string
  highlights?: string[]
}

function BentoCard({
  title,
  subtitle,
  description,
  icon: Icon,
  className = '',
  badge,
  highlights,
}: BentoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovered, setIsHovered] = useState(false)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className={`group relative rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 p-8 overflow-hidden transition-all duration-300 hover:border-[#60A5FA] hover:shadow-xl ${className}`}
    >
      {/* Interactive Radial Hover Glow */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: isHovered
            ? `radial-gradient(400px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(37, 99, 235, 0.15), transparent 75%)`
            : '',
        }}
      />

      <div className="relative z-10 flex flex-col justify-between h-full">
        <div>
          {/* Top Row: Icon & Badge */}
          <div className="flex items-center justify-between mb-6">
            <div className="w-12 h-12 rounded-2xl bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#2563EB] group-hover:text-white transition-all shadow-sm">
              <Icon className="w-6 h-6" />
            </div>
            {badge && (
              <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#DBEAFE]/80 dark:bg-[#2563EB]/30 text-[#2563EB] dark:text-[#60A5FA] border border-[#60A5FA]/30">
                {badge}
              </span>
            )}
          </div>

          <div className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] uppercase tracking-wider mb-1">
            {subtitle}
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-3">
            {title}
          </h3>
          <p className="text-sm text-[#0B1F3B]/75 dark:text-[#F0F7FF]/75 leading-relaxed mb-6">
            {description}
          </p>
        </div>

        {/* Optional Highlights / Bullet pills */}
        {highlights && (
          <div className="mt-4 pt-4 border-t border-[#DBEAFE]/80 dark:border-[#60A5FA]/20 flex flex-wrap gap-2">
            {highlights.map((h, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-white/80 dark:bg-white/10 text-[#0B1F3B] dark:text-[#F0F7FF] border border-[#DBEAFE] dark:border-[#60A5FA]/20"
              >
                <CheckCircle className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                {h}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  )
}

export function Services() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [customServices, setCustomServices] = useState<ServiceItem[]>([])

  useEffect(() => {
    const unsub = subscribeServices((items) => {
      setCustomServices(items)
    })
    return () => unsub()
  }, [])

  return (
    <section id="services" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F0F7FF] dark:bg-[#0B1F3B] relative transition-colors duration-200">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/25 border border-[#60A5FA]/40 text-[#2563EB] dark:text-[#60A5FA] text-xs font-semibold uppercase tracking-wider mb-3"
          >
            What I Deliver
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF]"
          >
            Comprehensive Engineering Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70"
          >
            From high-converting landing pages to complex enterprise web platforms, engineered with performance and aesthetic fidelity.
          </motion.p>
        </div>

        {/* Bento Grid Layout (Bento structure) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {customServices.length > 0 ? (
            customServices.map((srv, idx) => (
              <BentoCard
                key={srv.id || idx}
                title={srv.title}
                subtitle={srv.subtitle || 'Specialized Service'}
                description={srv.description}
                icon={idx % 3 === 0 ? Code : idx % 3 === 1 ? Sparkles : Zap}
                badge={srv.badge || 'Core'}
                className={idx === 0 || idx === 3 ? 'lg:col-span-2' : ''}
                highlights={srv.highlights ? srv.highlights.split(',').map((h) => h.trim()) : undefined}
              />
            ))
          ) : (
            <>
              {/* Card 1: Wide Card (col-span 2) */}
              <BentoCard
                title="Full-Stack Web Application Development"
                subtitle="End-to-End Architecture"
                description="Developing dynamic, performant web applications using modern React, TypeScript, scalable backends, database schema modeling, and robust API endpoints."
                icon={Code}
                badge="Flagship"
                className="lg:col-span-2"
                highlights={[
                  'React 19 & Next.js',
                  'Strict TypeScript types',
                  'Serverless & Edge deployment',
                  'State management (Zustand/Redux)',
                ]}
              />

              {/* Card 2: 1 Col */}
              <BentoCard
                title="Interactive Motion & Micro-UX"
                subtitle="Fluid Experiences"
                description="Elevating user engagement with 60fps spring animations, scroll-triggered reveals, and tactile feedback using Framer Motion and Lenis."
                icon={Sparkles}
                badge="Visual Fidelity"
                highlights={['Smooth scroll', 'Spring physics', 'Zero layout shifts']}
              />

              {/* Card 3: 1 Col */}
              <BentoCard
                title="Performance & Core Web Vitals"
                subtitle="Blazing Fast Speed"
                description="Auditing, refactoring, and optimizing websites to achieve 95+ Google Lighthouse scores, instant First Contentful Paint, and minimal bundle sizes."
                icon={Zap}
                badge="Speed Guarantee"
                highlights={['Asset optimization', 'Code splitting', '<1s load time']}
              />

              {/* Card 4: Wide Card (col-span 2) */}
              <BentoCard
                title="Design Systems & Modular Component Libraries"
                subtitle="Scalable Architecture"
                description="Building unified component libraries from Figma design specs using Tailwind CSS and accessible primitives like shadcn/ui and Radix, making your team 3x faster."
                icon={Layers}
                badge="Enterprise Ready"
                className="lg:col-span-2"
                highlights={[
                  'WCAG 2.1 AA accessibility',
                  'Complete tokenization',
                  'Pixel-perfect Figma parity',
                  'Reusable UI primitives',
                ]}
              />
            </>
          )}
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 p-8 rounded-3xl bg-gradient-to-r from-[#0B1F3B] to-[#1E3A8A] text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-[#60A5FA] shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-bold">Have a custom project requirement?</h3>
              <p className="text-xs sm:text-sm text-white/80 mt-0.5">
                I also assist with code audits, migrations, and technical team mentoring.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById('contact')
              if (el) el.scrollIntoView({ behavior: 'smooth' })
            }}
            className="px-6 py-2.5 rounded-full bg-white text-[#0B1F3B] font-semibold text-xs hover:bg-[#DBEAFE] transition-colors shrink-0 flex items-center gap-2"
          >
            <span>Start a Conversation</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
