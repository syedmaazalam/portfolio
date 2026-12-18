import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Award, Briefcase, Code, CheckCircle2, Download, Smartphone } from 'lucide-react'
import { MagneticButton } from './MagneticButton'
import { subscribeAbout } from '../lib/firestoreService'

interface CounterProps {
  value: number
  suffix?: string
  duration?: number
}

function Counter({ value, suffix = '', duration = 2 }: CounterProps) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  useEffect(() => {
    if (!isInView) return

    let startTime: number | null = null
    const startValue = 0

    const updateCounter = (currentTime: number) => {
      if (!startTime) startTime = currentTime
      const progress = Math.min((currentTime - startTime) / (duration * 1000), 1)
      const easeProgress = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(startValue + (value - startValue) * easeProgress))

      if (progress < 1) {
        requestAnimationFrame(updateCounter)
      } else {
        setCount(value)
      }
    }

    const frameId = requestAnimationFrame(updateCounter)
    return () => cancelAnimationFrame(frameId)
  }, [isInView, value, duration])

  return (
    <span ref={ref} className="font-bold tracking-tight">
      {count}
      {suffix}
    </span>
  )
}

export function About() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-80px' })

  const [aboutData, setAboutData] = useState({
    imageUrl: '/syed-maaz-alam.jpg',
    bio: '',
    philosophy: '',
    experienceYears: 5,
    projectsCount: 12,
  })

  useEffect(() => {
    const unsub = subscribeAbout((data) => {
      setAboutData({
        imageUrl: data.imageUrl || '/syed-maaz-alam.jpg',
        bio: data.bio || '',
        philosophy: data.philosophy || '',
        experienceYears: data.experienceYears ?? 5,
        projectsCount: data.projectsCount ?? 12,
      })
    })
    return () => unsub()
  }, [])

  const dynamicStats = [
    {
      icon: Briefcase,
      value: aboutData.experienceYears,
      suffix: '+',
      label: 'Years of Engineering',
      description: 'Specializing in offline-first POS & web applications',
    },
    {
      icon: Code,
      value: aboutData.projectsCount,
      suffix: '+',
      label: 'Production Systems',
      description: 'POS suites, Android APKs, web portals & tools',
    },
    {
      icon: Smartphone,
      value: 100,
      suffix: '%',
      label: 'Offline Reliability',
      description: 'Embedded storage, IndexedDB, zero data loss',
    },
    {
      icon: Award,
      value: 100,
      suffix: '%',
      label: 'Client Satisfaction',
      description: 'Production-tested in commercial brick & pharmacy operations',
    },
  ]

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F0F7FF] dark:bg-[#0B1F3B] relative transition-colors duration-200">
      <div ref={containerRef} className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/25 border border-[#60A5FA]/40 text-[#2563EB] dark:text-[#60A5FA] text-xs font-semibold uppercase tracking-wider mb-3"
          >
            About Syed Maaz Alam
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF]"
          >
            Engineering Systems That Work Flawlessly Anywhere
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70"
          >
            React, Next.js &amp; TypeScript developer in Lahore building offline POS software, Android mobile apps, and technical SEO web systems.
          </motion.p>
        </div>

        {/* Bio & Highlights Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-16">
          {/* Bio Story Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-7 p-8 sm:p-10 rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 shadow-sm relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-[#DBEAFE]/80 dark:from-[#2563EB]/20 to-transparent rounded-bl-full pointer-events-none" />

            <h3 className="text-xl sm:text-2xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-4">
              Hello! I&apos;m Syed Maaz Alam (Maaz Alam).
            </h3>
            <p className="text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 text-sm sm:text-base leading-relaxed mb-4">
              I am a <strong>React, TypeScript &amp; Firebase developer in Lahore, Pakistan</strong> and a Computer Science student at the <strong>University of Engineering and Technology (UET) Lahore</strong>. I build custom business websites in Lahore, high-ranking <strong>real estate websites</strong> for DHA Lahore &amp; Bahria Town property portals, and offline billing software.
            </p>
            <p className="text-[#0B1F3B]/80 dark:text-[#F0F7FF]/80 text-sm sm:text-base leading-relaxed mb-6">
              Working as a <strong>Next.js and technical SEO developer</strong> for local and remote teams, I also engineer pharmacy POS software in Lahore, brick kiln ERP (bhatta software) like BrickPOS, and Flutter &amp; Capacitor mobile apps—built for sub-second speed and Core Web Vitals.
            </p>

            {/* Core Values checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {[
                'Offline billing software (IndexedDB / SQLite)',
                'Flutter & Capacitor Android app development',
                'Thermal printing & barcode scanner integration',
                'Technical SEO & sub-second React/Next.js speed',
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#0B1F3B]/85 dark:text-[#F0F7FF]/85">
                  <CheckCircle2 className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            {/* Resume / Action */}
            <div className="pt-2 flex flex-wrap gap-4">
              <MagneticButton
                onClick={() => {
                  const el = document.getElementById('contact')
                  if (el) el.scrollIntoView({ behavior: 'smooth' })
                }}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0B1F3B] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#1d4ed8] text-white text-xs font-semibold transition-colors shadow-sm"
              >
                <Download className="w-4 h-4" />
                Contact Syed Maaz Alam
              </MagneticButton>
            </div>
          </motion.div>

          {/* Quick Snapshot Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="lg:col-span-5 flex flex-col gap-4"
          >
            {/* Real Portrait Photo Card - High Prominence */}
            <div className="relative rounded-3xl overflow-hidden p-3 bg-gradient-to-tr from-[#2563EB]/40 via-[#60A5FA]/20 to-white dark:to-[#0B1F3B] shadow-2xl shadow-[#2563EB]/20 border border-[#60A5FA]/40 group hover:shadow-[#2563EB]/30 transition-all duration-500">
              <div className="relative h-96 sm:h-[450px] w-full rounded-2xl overflow-hidden bg-[#0B1F3B] shadow-inner">
                {aboutData.imageUrl === '/syed-maaz-alam.jpg' ? (
                  <picture>
                    <source srcSet="/syed-maaz-alam.avif" type="image/avif" />
                    <source srcSet="/syed-maaz-alam.webp" type="image/webp" />
                    <img
                      src="/syed-maaz-alam.jpg"
                      alt="Syed Maaz Alam - Full-Stack Web Developer in Lahore, Pakistan"
                      width={400}
                      height={450}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </picture>
                ) : (
                  <img
                    src={aboutData.imageUrl}
                    alt="Syed Maaz Alam - Full-Stack Web Developer in Lahore, Pakistan"
                    width={400}
                    height={450}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3B] via-[#0B1F3B]/30 to-transparent opacity-95" />

                {/* Top Badge Overlay */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B1F3B]/80 backdrop-blur-md border border-[#60A5FA]/40 text-white text-xs font-semibold shadow-md">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>Lead Architect</span>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-[#2563EB] text-white text-xs font-mono font-bold shadow-md">
                    UET Lahore · CS
                  </span>
                </div>

                {/* Bottom Profile Details Overlay */}
                <div className="absolute bottom-5 left-5 right-5 text-white flex items-end justify-between">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight drop-shadow-md">
                      Syed Maaz Alam
                    </h3>
                    <p className="text-xs sm:text-sm text-[#DBEAFE] font-mono mt-1 drop-shadow">
                      Web Developer · Lahore, Pakistan
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/20 backdrop-blur-md border border-emerald-400/40 text-emerald-300 text-xs font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Verified</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-3xl bg-gradient-to-br from-[#0B1F3B] to-[#1E3A8A] text-white shadow-xl relative overflow-hidden">
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-[#60A5FA]/20 rounded-full blur-xl" />
              <div className="text-xs uppercase font-mono tracking-widest text-[#93C5FD] mb-2 font-semibold">
                Engineering Mantra
              </div>
              <p className="text-lg font-medium leading-snug">
                &ldquo;Real-world software must never fail when connectivity drops. Speed, local data sovereignty, and intuitive ergonomics are non-negotiable.&rdquo;
              </p>
              <div className="mt-4 flex items-center gap-2 pt-3 border-t border-white/10 text-xs text-white/80 font-mono flex-wrap">
                <span>React 19</span> • <span>Capacitor</span> • <span>Vite</span> • <span>Firebase</span> • <span>Flutter</span>
              </div>
            </div>

            <div className="p-6 rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#DBEAFE] dark:bg-[#2563EB]/25 flex items-center justify-center text-[#1D4ED8] dark:text-[#60A5FA] shrink-0">
                <Code className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">Cross-Platform Mastery</h3>
                <p className="text-xs text-[#0B1F3B]/75 dark:text-[#F0F7FF]/75 mt-0.5">
                  Seamlessly transitioning between responsive web applications, standalone Android APKs, and desktop utilities.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Animated Counter Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {dynamicStats.map((stat, idx) => {
            const Icon = stat.icon
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 25 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + idx * 0.1 }}
                className="p-6 rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 hover:border-[#60A5FA]/50 hover:shadow-md transition-all group"
              >
                <div className="w-10 h-10 rounded-2xl bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-[#0B1F3B] dark:text-[#F0F7FF] mb-1">
                  <Counter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm font-semibold text-[#0B1F3B] dark:text-[#F0F7FF]">{stat.label}</div>
                <div className="text-xs text-[#0B1F3B]/60 dark:text-[#F0F7FF]/60 mt-1">{stat.description}</div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
