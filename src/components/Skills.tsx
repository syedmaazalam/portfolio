import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Code,
  Flame,
  Layers,
  Zap,
  Globe,
  Database,
  Cpu,
  Terminal,
  Server,
  Workflow,
  Sparkles,
  GitBranch,
} from 'lucide-react'

const primarySkills = [
  { name: 'React 19', icon: Code, level: 'Advanced' },
  { name: 'TypeScript', icon: Terminal, level: 'Advanced' },
  { name: 'Tailwind CSS', icon: Flame, level: 'Master' },
  { name: 'Next.js', icon: Globe, level: 'Advanced' },
  { name: 'Framer Motion', icon: Sparkles, level: 'Master' },
  { name: 'Vite', icon: Zap, level: 'Advanced' },
  { name: 'Redux / Zustand', icon: Layers, level: 'Advanced' },
  { name: 'JavaScript ESNext', icon: Code, level: 'Master' },
]

const secondarySkills = [
  { name: 'Node.js', icon: Server, level: 'Intermediate' },
  { name: 'PostgreSQL', icon: Database, level: 'Intermediate' },
  { name: 'REST & GraphQL', icon: Workflow, level: 'Advanced' },
  { name: 'Git & GitHub', icon: GitBranch, level: 'Advanced' },
  { name: 'Docker', icon: Cpu, level: 'Intermediate' },
  { name: 'shadcn/ui', icon: Layers, level: 'Master' },
  { name: 'UI / UX Design', icon: Sparkles, level: 'Advanced' },
  { name: 'Vitest / Jest', icon: Terminal, level: 'Advanced' },
]

export function Skills() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: '-80px' })

  // Duplicate items for seamless continuous marquee loop
  const row1 = [...primarySkills, ...primarySkills, ...primarySkills]
  const row2 = [...secondarySkills, ...secondarySkills, ...secondarySkills]

  return (
    <section id="skills" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F0F7FF] dark:bg-[#0B1F3B] relative overflow-hidden transition-colors duration-200">
      <div ref={containerRef} className="max-w-6xl mx-auto mb-14 text-center">
        {/* Section Pill Badge */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/25 border border-[#60A5FA]/40 text-[#2563EB] dark:text-[#60A5FA] text-xs font-semibold uppercase tracking-wider mb-3"
        >
          Tech Stack &amp; Skills
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF]"
        >
          Modern Technologies I Work With
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-4 text-base sm:text-lg text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 max-w-2xl mx-auto"
        >
          A battle-tested stack optimized for maximum developer velocity, smooth rendering, and bulletproof production stability.
        </motion.p>
      </div>

      {/* Infinite Marquee Rows with Edge Fade Masks */}
      <div className="relative w-full max-w-7xl mx-auto overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        {/* Row 1: Forward Marquee */}
        <div className="flex overflow-hidden py-3">
          <div className="animate-marquee flex gap-4 hover:[animation-play-state:paused]">
            {row1.map((skill, index) => {
              const Icon = skill.icon
              return (
                <div
                  key={`r1-${skill.name}-${index}`}
                  className="flex items-center gap-3 px-5 py-3 rounded-full glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 shadow-sm hover:border-[#2563EB] dark:hover:border-[#60A5FA] hover:shadow-md transition-all shrink-0 cursor-default group"
                >
                  <div className="w-8 h-8 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/25 flex items-center justify-center text-[#2563EB] dark:text-[#60A5FA] group-hover:scale-110 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-[#0B1F3B] dark:text-[#F0F7FF] block leading-tight">
                      {skill.name}
                    </span>
                    <span className="text-[10px] font-mono font-medium text-[#2563EB] dark:text-[#60A5FA]">
                      {skill.level}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Row 2: Reverse Marquee */}
        <div className="flex overflow-hidden py-3">
          <div className="animate-marquee-reverse flex gap-4 hover:[animation-play-state:paused]">
            {row2.map((skill, index) => {
              const Icon = skill.icon
              return (
                <div
                  key={`r2-${skill.name}-${index}`}
                  className="flex items-center gap-3 px-5 py-3 rounded-full glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 shadow-sm hover:border-[#60A5FA] hover:shadow-md transition-all shrink-0 cursor-default group"
                >
                  <div className="w-8 h-8 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/25 flex items-center justify-center text-[#0B1F3B] dark:text-[#F0F7FF] group-hover:scale-110 transition-transform">
                    <Icon className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" />
                  </div>
                  <div>
                    <span className="text-sm font-bold text-[#0B1F3B] dark:text-[#F0F7FF] block leading-tight">
                      {skill.name}
                    </span>
                    <span className="text-[10px] font-mono font-medium text-[#1D4ED8] dark:text-[#60A5FA]">
                      {skill.level}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
