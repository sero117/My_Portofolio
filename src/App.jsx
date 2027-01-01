import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { About } from './components/About'
import { MobileSection } from './components/MobileSection'
import { WebSection } from './components/WebSection'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Hero3D } from './components/Hero3D'
import { ArrowDown, Download, Eye, MapPin } from 'lucide-react'

export default function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [language, setLanguage] = useState(() => window.localStorage.getItem('language') || 'en')

  useEffect(() => {
    const saved = window.localStorage.getItem('theme')
    if (saved === 'light') setDarkMode(false)
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
    window.localStorage.setItem('theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr'
    window.localStorage.setItem('language', language)
  }, [language])

  const ar = language === 'ar'
  const stats = [
    { value: '5+', label: ar ? 'مشروعاً منجزاً' : 'Projects Delivered' },
    { value: '2', label: ar ? 'تخصصان' : 'Specializations' },
    { value: '2+', label: ar ? 'سنوات خبرة' : 'Years Experience' },
  ]

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} language={language} setLanguage={setLanguage} />

      <main>
        {/* ─── HERO SECTION ─── */}
        <section
          id="hero"
          className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-24 pb-12"
        >
          {/* Light mode background */}
          <div className="absolute inset-0 bg-[#f4f3ef] dark:bg-[#11100d]" />
          <div className="absolute inset-0 bg-grid-pattern opacity-60" />
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-[15%] left-[10%] w-72 h-72 bg-[#b49356]/5 rounded-full blur-[100px]" />
            <div className="absolute top-[35%] right-[8%] w-96 h-96 bg-[#b49356]/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-[10%] left-[30%] w-60 h-60 bg-[#71501f]/5 rounded-full blur-[80px]" />
          </div>

          <div className="relative z-10 w-full max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">

              {/* Left: text + CTA */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className={`w-full ${ar ? 'rtl-hero text-right lg:text-right' : 'text-center lg:text-left'}`}
              >
                {/* Name */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                  className={`rtl-hero-name w-full text-5xl sm:text-6xl md:text-7xl font-black leading-[1.05] mb-3 ${ar ? 'text-right' : 'text-center lg:text-left'}`}
                >
                  <span className="text-[#171710] dark:text-[#f5f2ea]">
                    {ar ? 'ساره سالم' : 'Sarah Salem'}
                  </span>
                </motion.h1>

                {/* Title */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.7 }}
                  className={`rtl-hero-title w-full text-base sm:text-lg font-mono text-[#7c5a22] dark:text-[#d8b66f] mb-5 ${ar ? 'text-right' : 'text-center lg:text-left'}`}
                >
                  {ar ? 'مطورة واجهات أمامية وتطبيقات موبايل' : 'Frontend Developer & Mobile Developer'}
                </motion.div>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.7 }}
                  className={`rtl-hero-description text-base sm:text-lg max-w-xl leading-relaxed mb-4 ${ar ? 'w-full ml-auto text-right' : 'mx-auto lg:mx-0 lg:text-left text-center'}`}
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {ar
                    ? 'أبني واجهات ويب متجاوبة وتطبيقات موبايل عالية الأداء بتصميمات واضحة وتجربة سلسة وكود قابل للصيانة.'
                    : 'I build responsive web experiences and high-performance mobile apps with clean interfaces, smooth interactions, and maintainable code.'}
                </motion.p>

                {/* Location */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.6 }}
                  className={`rtl-hero-location flex items-center gap-2 text-sm mb-8 ${ar ? 'w-full justify-end text-right' : 'justify-center lg:justify-start text-center lg:text-left'}`}
                  style={{ color: 'var(--text-muted)' }}
                >
                  <MapPin className="w-4 h-4 text-[#8a6529] flex-shrink-0" />
                  <span>{ar ? 'متاحة للعمل ' : 'Open to '}<span className="text-[#7c5a22] dark:text-[#d8b66f] font-semibold">{ar ? 'عن بعد أو حضوري' : 'Remote & On-site'}</span></span>
                </motion.div>

                {/* CTA Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.55, duration: 0.6 }}
                  className={`rtl-hero-actions flex flex-col sm:flex-row gap-4 mb-10 ${ar ? 'w-full justify-end' : 'justify-center lg:justify-start'}`}
                >
                  <a href="#mobile" className="btn-primary text-center justify-center">
                    <Eye className="w-4 h-4" />
                    {ar ? 'شاهد أعمالي' : 'View My Work'}
                  </a>
                  <a
                    href="https://drive.google.com/file/d/17czEIi5UfDrAyGaSThtYQttc1gmWDFfc/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline text-center justify-center"
                  >
                    <Download className="w-4 h-4" />
                    {ar ? 'تحميل السيرة' : 'Download CV'}
                  </a>
                </motion.div>

                {/* Stats */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.65, duration: 0.7 }}
                  className={`rtl-hero-stats flex gap-6 sm:gap-8 ${ar ? 'w-full justify-end text-right' : 'justify-center lg:justify-start text-center lg:text-left'}`}
                >
                  {stats.map((stat, i) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.7 + i * 0.1 }}
                      className={ar ? 'text-right' : 'text-center lg:text-left'}
                    >
                      <div className="text-2xl sm:text-3xl font-black text-gradient-violet leading-none mb-1">
                        {stat.value}
                      </div>
                      <div className="text-xs font-medium" style={{ color: 'var(--text-muted)' }}>{stat.label}</div>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>

              {/* Right: laptop — sm and up */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3, duration: 0.9, ease: 'easeOut' }}
                className="hidden sm:flex items-center justify-center"
              >
                <Hero3D language={language} />
              </motion.div>

              {/* Right: mobile profile card — xs only */}
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.7 }}
                className="sm:hidden w-full"
              >
                <div className="card-glow rounded-2xl p-5 text-center max-w-xs mx-auto">
                  {/* Photo */}
                  <div className="relative inline-block mb-3">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden ring-4 ring-[#b49356]/20 shadow-xl shadow-[#b49356]/10 mx-auto">
                      <img
                        src={`${import.meta.env.BASE_URL}images/my_picture.jpg`}
                        alt="Sarah Salem"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="absolute -bottom-1.5 -right-1.5 w-7 h-7 rounded-full bg-[#8a6529] flex items-center justify-center shadow-md">
                      <span className="text-white font-black text-[10px]">S</span>
                    </div>
                  </div>

                  {/* Open to work */}
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold mb-3"
                    style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.25)', color: '#34d399' }}>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    {ar ? 'متاح للعمل' : 'Open to Work'}
                  </div>

                  {/* Skill tags */}
                  <div className="flex flex-wrap gap-1.5 justify-center mb-4">
                    {[
                      { label: '⚡ Flutter', color: '#67e8f9' },
                      { label: 'A Angular',  color: '#d2b66f' },
                      { label: '🟦 Dart',    color: '#93c5fd' },
                      { label: '◻️ TypeScript', color: '#67e8f9' },
                      { label: '🟢 Node.js', color: '#86efac' },
                    ].map(sk => (
                      <span key={sk.label} className="text-[11px] px-2.5 py-1 rounded-lg font-semibold"
                        style={{ background: 'rgba(255,255,255,0.05)', color: sk.color, border: '1px solid rgba(255,255,255,0.1)' }}>
                        {sk.label}
                      </span>
                    ))}
                  </div>

                  {/* Quick nav */}
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { icon: '📱', label: ar ? 'الموبايل' : 'Mobile', sub: ar ? 'تطبيقان' : '2 Apps',  href: '#mobile', bg: 'rgba(52,211,153,0.12)',  border: 'rgba(52,211,153,0.25)'  },
                      { icon: '🌐', label: ar ? 'الويب' : 'Web',    sub: ar ? 'مشروعان' : '2 Sites', href: '#web',    bg: 'rgba(205,170,102,0.12)', border: 'rgba(205,170,102,0.25)'  },
                    ].map(s => (
                      <a key={s.label} href={s.href}
                        className="flex flex-col items-center gap-0.5 py-2.5 rounded-xl text-center transition-opacity hover:opacity-80"
                        style={{ background: s.bg, border: `1px solid ${s.border}` }}>
                        <span className="text-xl">{s.icon}</span>
                        <span className="text-[11px] font-bold" style={{ color: 'var(--text-primary)' }}>{s.label}</span>
                        <span className="text-[9px]" style={{ color: 'var(--text-muted)' }}>{s.sub}</span>
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          >
            <span className="text-xs tracking-widest uppercase" style={{ color: 'var(--text-muted)' }}>{ar ? 'مرر للأسفل' : 'Scroll Down'}</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.6, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-4 h-4 text-[#8a6529]" />
            </motion.div>
          </motion.div>
        </section>

        <About language={language} />
        <MobileSection language={language} />
        <WebSection language={language} />
        <Contact language={language} />
      </main>

      <Footer language={language} />
    </div>
  )
}
