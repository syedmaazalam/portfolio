import React, { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Mail,
  Send,
  MessageSquare,
  User,
  CheckCircle2,
  Sparkles,
  MapPin,
  Clock,
} from 'lucide-react'
import { MagneticButton } from './MagneticButton'
import { submitContactMessage } from '../lib/firestoreService'

function LinkedInIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.62 1.62 0 1 0 0-3.24 1.62 1.62 0 0 0 0 3.24m1.4 9.74v-8.37H5.06v8.37h2.8z" />
    </svg>
  )
}

const socialLinks = [
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/syed-maaz-alam-3aa0173a3?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    icon: LinkedInIcon,
  },
  { name: 'Email', href: 'mailto:imaazaalam@gmail.com', icon: Mail },
]

export function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await submitContactMessage({
        name: formState.name,
        email: formState.email,
        subject: formState.subject || 'Website Inquiry',
        message: formState.message,
      })

      setLoading(false)
      setSubmitted(true)

      // Fire celebratory confetti (lazy-loaded on submit)
      const { default: confetti } = await import('canvas-confetti')
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.65 },
        colors: ['#2563EB', '#60A5FA', '#DBEAFE', '#0B1F3B'],
      })
    } catch (err) {
      console.error('Error submitting inquiry:', err)
      setLoading(false)
      setSubmitted(true)
    }
  }

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 lg:px-8 bg-[#F0F7FF] dark:bg-[#0B1F3B] relative transition-colors duration-200">
      <div ref={ref} className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/25 border border-[#60A5FA]/40 text-[#2563EB] dark:text-[#60A5FA] text-xs font-semibold uppercase tracking-wider mb-3"
          >
            Get In Touch
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B1F3B] dark:text-[#F0F7FF]"
          >
            Contact Syed Maaz Alam
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70"
          >
            Looking to build an offline POS, mobile application, or high-performance web platform? Let&apos;s connect.
          </motion.p>
        </div>

        {/* Contact Layout: Info Column + Form Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Direct Info & Social Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            <div className="p-8 rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 shadow-sm">
              <h3 className="text-xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-2">
                Available for Contract &amp; Custom Software
              </h3>
              <p className="text-sm text-[#0B1F3B]/75 dark:text-[#F0F7FF]/75 leading-relaxed mb-6">
                Direct inquiry line for project consultations, software demos, and technical architecture questions.
              </p>

              {/* Contact meta bullets */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-3.5 text-sm text-[#0B1F3B] dark:text-[#F0F7FF]">
                  <div className="w-9 h-9 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-[#0B1F3B]/60 dark:text-[#F0F7FF]/60 block font-medium">Direct Email</span>
                    <a
                      href="mailto:imaazaalam@gmail.com"
                      className="font-semibold text-[#0B1F3B] dark:text-[#F0F7FF] hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors break-all"
                    >
                      imaazaalam@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-sm text-[#0B1F3B] dark:text-[#F0F7FF]">
                  <div className="w-9 h-9 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-[#0B1F3B]/60 dark:text-[#F0F7FF]/60 block font-medium">Location</span>
                    <span className="font-semibold text-[#0B1F3B] dark:text-[#F0F7FF]">Pakistan • Remote Worldwide</span>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 text-sm text-[#0B1F3B] dark:text-[#F0F7FF]">
                  <div className="w-9 h-9 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-xs text-[#0B1F3B]/60 dark:text-[#F0F7FF]/60 block font-medium">Response Time</span>
                    <span className="font-semibold text-[#0B1F3B] dark:text-[#F0F7FF]">Within 24 Hours</span>
                  </div>
                </div>
              </div>

              {/* Social Links Row */}
              <div className="mt-8 pt-6 border-t border-[#DBEAFE] dark:border-[#60A5FA]/20">
                <div className="text-xs font-semibold text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 uppercase tracking-wider mb-4">
                  Connect on LinkedIn &amp; Email
                </div>
                <div className="flex items-center gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon
                    return (
                      <MagneticButton
                        key={social.name}
                        onClick={() => window.open(social.href, '_blank')}
                        className="h-10 px-4 rounded-full glass-panel border border-[#DBEAFE] dark:border-[#60A5FA]/20 text-[#0B1F3B] dark:text-[#F0F7FF] hover:text-[#2563EB] dark:hover:text-[#60A5FA] hover:border-[#60A5FA] flex items-center gap-2 shadow-sm hover:scale-105 transition-all text-xs font-semibold"
                      >
                        <Icon className="w-4 h-4" />
                        <span>{social.name}</span>
                      </MagneticButton>
                    )
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Form with Focus Animations */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 rounded-3xl glass-card border border-[#DBEAFE] dark:border-[#60A5FA]/20 shadow-lg relative overflow-hidden bg-white/90 dark:bg-[#0B1F3B]/80">
              {submitted ? (
                <div className="py-12 flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-[#DBEAFE] dark:bg-[#2563EB]/25 text-[#2563EB] dark:text-[#60A5FA] flex items-center justify-center mb-4 shadow-sm animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-[#0B1F3B] dark:text-[#F0F7FF] mb-2">Message Sent!</h3>
                  <p className="text-sm text-[#0B1F3B]/70 dark:text-[#F0F7FF]/70 max-w-sm mb-6 leading-relaxed">
                    Thank you for reaching out, Syed Maaz Alam will review your note and get back to you shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false)
                      setFormState({ name: '', email: '', subject: '', message: '' })
                    }}
                    className="px-6 py-2.5 rounded-full bg-[#0B1F3B] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#1d4ed8] text-white text-xs font-semibold transition-colors"
                  >
                    Send Another Note
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name Field */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#0B1F3B] dark:text-[#F0F7FF] flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-[#F0F7FF] dark:bg-white/5 border border-[#DBEAFE] dark:border-[#60A5FA]/20 text-sm text-[#0B1F3B] dark:text-[#F0F7FF] placeholder:text-[#0B1F3B]/40 dark:placeholder:text-[#F0F7FF]/40 transition-all duration-200 focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15 focus:bg-white dark:focus:bg-[#0B1F3B]"
                      />
                    </div>

                    {/* Email Field */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#0B1F3B] dark:text-[#F0F7FF] flex items-center gap-1.5">
                        <Mail className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="client@example.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-[#F0F7FF] dark:bg-white/5 border border-[#DBEAFE] dark:border-[#60A5FA]/20 text-sm text-[#0B1F3B] dark:text-[#F0F7FF] placeholder:text-[#0B1F3B]/40 dark:placeholder:text-[#F0F7FF]/40 transition-all duration-200 focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15 focus:bg-white dark:focus:bg-[#0B1F3B]"
                      />
                    </div>
                  </div>

                  {/* Subject Field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#0B1F3B] dark:text-[#F0F7FF] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                      Subject / Project Scope
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Point of Sale Customization / Android Mobile App"
                      value={formState.subject}
                      onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#F0F7FF] dark:bg-white/5 border border-[#DBEAFE] dark:border-[#60A5FA]/20 text-sm text-[#0B1F3B] dark:text-[#F0F7FF] placeholder:text-[#0B1F3B]/40 dark:placeholder:text-[#F0F7FF]/40 transition-all duration-200 focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15 focus:bg-white dark:focus:bg-[#0B1F3B]"
                    />
                  </div>

                  {/* Message Field */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-[#0B1F3B] dark:text-[#F0F7FF] flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                      Your Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Tell me about your business requirements, timeline, and features..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#F0F7FF] dark:bg-white/5 border border-[#DBEAFE] dark:border-[#60A5FA]/20 text-sm text-[#0B1F3B] dark:text-[#F0F7FF] placeholder:text-[#0B1F3B]/40 dark:placeholder:text-[#F0F7FF]/40 transition-all duration-200 focus:outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15 focus:bg-white dark:focus:bg-[#0B1F3B] resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <MagneticButton
                      type="submit"
                      disabled={loading}
                      className="w-full relative inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-[#0B1F3B] hover:bg-[#2563EB] dark:bg-[#2563EB] dark:hover:bg-[#1d4ed8] text-white font-semibold text-sm shadow-md transition-colors disabled:opacity-70 overflow-hidden group"
                    >
                      <span className="absolute inset-0 w-full h-full animate-shimmer opacity-25 group-hover:opacity-50" />
                      <Send className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      <span className="relative z-10">
                        {loading ? 'Sending message...' : 'Send Message to Syed Maaz Alam'}
                      </span>
                    </MagneticButton>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
