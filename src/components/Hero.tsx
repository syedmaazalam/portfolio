import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Code2, Terminal, Layers, Database, Sparkles, Smartphone } from 'lucide-react'
import { MagneticButton } from './MagneticButton'

const headline = "Architecting Offline-First POS Systems, Mobile APKs & Web Platforms"

export function Hero() {
  const { scrollY } = useScroll()
  const yParallax1 = useTransform(scrollY, [0, 600], [0, -80])
  const yParallax2 = useTransform(scrollY, [0, 600], [0, -140])
  const yParallax3 = useTransform(scrollY, [0, 600], [0, -50])

  const words = headline.split(' ')

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#F0F7FF] dark:bg-[#0B1F3B] transition-colors duration-200"
    >
      {/* Dynamic Animated Gradient Mesh Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        {/* Soft blue primary radial orb */}
        <motion.div
          animate={{
            scale: [1, 1.25, 1],
            x: [0, 40, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -left-32 w-96 h-96 sm:w-[520px] sm:h-[520px] rounded-full bg-[#DBEAFE] dark:bg-[#1E3A8A]/30 opacity-70 blur-3xl"
        />

        {/* Secondary accent orb */}
        <motion.div
          animate={{
            scale: [1.1, 0.9, 1.1],
            x: [0, -50, 0],
            y: [0, 40, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-1/3 -right-40 w-96 h-96 sm:w-[600px] sm:h-[600px] rounded-full bg-[#60A5FA]/30 dark:bg-[#2563EB]/20 blur-3xl"
        />

        {/* Accent glow center orb */}
        <motion.div
          animate={{
            opacity: [0.25, 0.45, 0.25],
            scale: [0.95, 1.1, 0.95],
          }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-[#2563EB]/15 dark:bg-[#60A5FA]/15 blur-2xl"
        />

        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#DBEAFE_1px,transparent_1px),linear-gradient(to_bottom,#DBEAFE_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1E3A8A_1px,transparent_1px),linear-gradient(to_bottom,#1E3A8A_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-40" />
      </div>

      {/* Floating Tech Icons with Parallax */}
      <div className="absolute inset-0 pointer-events-none max-w-6xl mx-auto hidden lg:block" aria-hidden="true">
        {/* Icon 1: React / Frontend */}
        <motion.div
          style={{ y: yParallax1 }}
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-36 left-12 p-3.5 rounded-2xl glass-panel shadow-md border border-white dark:border-[#60A5FA]/20 text-[#2563EB] dark:text-[#60A5FA]"
        >
          <Code2 className="w-6 h-6" />
        </motion.div>

        {/* Icon 2: TypeScript / Terminal */}
        <motion.div
          style={{ y: yParallax2 }}
          animate={{ y: [0, 16, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute top-44 right-16 p-3.5 rounded-2xl glass-panel shadow-md border border-white dark:border-[#60A5FA]/20 text-[#0B1F3B] dark:text-[#F0F7FF]"
        >
          <Terminal className="w-6 h-6" />
        </motion.div>

        {/* Icon 3: Mobile Capacitor / Android */}
        <motion.div
          style={{ y: yParallax3 }}
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-36 left-20 p-3.5 rounded-2xl glass-panel shadow-md border border-white dark:border-[#60A5FA]/20 text-[#60A5FA]"
        >
          <Smartphone className="w-6 h-6" />
        </motion.div>

        {/* Icon 4: Database / Architecture */}
        <motion.div
          style={{ y: yParallax1 }}
          animate={{ y: [0, 14, 0] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute bottom-40 right-28 p-3.5 rounded-2xl glass-panel shadow-md border border-white dark:border-[#60A5FA]/20 text-[#2563EB] dark:text-[#60A5FA]"
        >
          <Database className="w-6 h-6" />
        </motion.div>
      </div>

      {/* Hero Content - Centered Elegance */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 dark:bg-white/10 border border-[#DBEAFE] dark:border-[#60A5FA]/20 shadow-sm mb-6"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#2563EB] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#2563EB]"></span>
          </span>
          <span className="text-xs font-semibold text-[#0B1F3B] dark:text-[#F0F7FF] tracking-tight">
            Available for Freelance, Full-Stack Roles &amp; Custom Software Engineering
          </span>
          <Sparkles className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
        </motion.div>

        {/* Word-by-Word Text Reveal Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF] leading-[1.1] max-w-4xl">
          {words.map((word, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{
                duration: 0.5,
                delay: 0.15 + index * 0.05,
                ease: [0.2, 0.65, 0.3, 0.9],
              }}
              className={`inline-block mr-2 sm:mr-3.5 ${
                word.toLowerCase().includes('pos') ||
                word.toLowerCase().includes('mobile') ||
                word.toLowerCase().includes('platforms')
                  ? 'bg-gradient-to-r from-[#2563EB] to-[#60A5FA] bg-clip-text text-transparent'
                  : ''
              }`}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-6 text-base sm:text-xl text-[#0B1F3B]/75 dark:text-[#F0F7FF]/75 max-w-3xl font-normal leading-relaxed"
        >
          Hi, I&apos;m <span className="font-bold text-[#0B1F3B] dark:text-[#F0F7FF]">Syed Maaz Alam</span>. A software engineer specializing in offline-first Point of Sale (POS) suites, Android mobile applications with Capacitor &amp; Flutter, desktop document workbenches, and modern React 19 web platforms.
        </motion.p>

        {/* Dual CTA Buttons with Shimmer Effect */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          {/* Primary CTA Button */}
          <MagneticButton
            onClick={() => scrollTo('projects')}
            className="relative px-7 py-3.5 rounded-full bg-[#0B1F3B] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#1d4ed8] text-white font-semibold text-sm shadow-lg shadow-[#0B1F3B]/15 overflow-hidden group hover:shadow-xl transition-all"
          >
            <span className="absolute inset-0 w-full h-full animate-shimmer opacity-25 group-hover:opacity-50" />
            <span className="relative z-10 flex items-center gap-2">
              Explore All Projects ({9})
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </MagneticButton>

          {/* Secondary CTA Button */}
          <MagneticButton
            onClick={() => scrollTo('contact')}
            className="relative px-7 py-3.5 rounded-full bg-white dark:bg-white/10 text-[#0B1F3B] dark:text-[#F0F7FF] font-semibold text-sm border border-[#DBEAFE] dark:border-[#60A5FA]/20 shadow-sm overflow-hidden group hover:bg-[#DBEAFE]/40 dark:hover:bg-white/15 hover:border-[#60A5FA] transition-all"
          >
            <span className="absolute inset-0 w-full h-full animate-shimmer opacity-20 group-hover:opacity-40" />
            <span className="relative z-10 flex items-center gap-2 text-[#0B1F3B] dark:text-[#F0F7FF]">
              <Layers className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA]" />
              Get In Touch
            </span>
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
