import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import { Globe, Github, ExternalLink, Server, ShoppingCart, Gamepad2, Home, Layout, Database, Code, Palette, Shield, ChevronLeft, ChevronRight, Users } from 'lucide-react'

const BASE = import.meta.env.BASE_URL

// ── Browser image slider ───────────────────────────────────────────────────────
function BrowserSlider({ images, accentClass, url }) {
  const [current,   setCurrent]   = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused,    setPaused]    = useState(false)
  const total = images.length

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setDirection(1)
      setCurrent(c => (c + 1) % total)
    }, 2800)
    return () => clearInterval(id)
  }, [paused, total])

  const go = (dir) => {
    setPaused(true)
    setDirection(dir)
    setCurrent(c => (c + dir + total) % total)
    setTimeout(() => setPaused(false), 4000)
  }

  const slideVariants = {
    enter:  (d) => ({ x: d > 0 ? '100%' : '-100%', opacity: 0 }),
    center:       ({ x: 0,                           opacity: 1 }),
    exit:   (d) => ({ x: d > 0 ? '-100%' : '100%', opacity: 0 }),
  }

  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-xl">
      {/* Browser chrome */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-slate-200 dark:bg-[#131c2e] border-b border-slate-300 dark:border-white/[0.07]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="flex-1 mx-3">
          <div className={`h-5 rounded-md ${accentClass} flex items-center px-2.5 gap-1.5 opacity-70`}>
            <div className="w-1.5 h-1.5 rounded-full bg-white/50 flex-shrink-0" />
            <span className="text-[10px] text-white/70 font-mono truncate">{url}</span>
          </div>
        </div>
        <span className="text-[10px] text-slate-400 tabular-nums hidden sm:block">{current + 1}/{total}</span>
      </div>

      {/* Image area */}
      <div className="relative h-[220px] overflow-hidden bg-white dark:bg-[#0d1321]">
        <AnimatePresence mode="popLayout" custom={direction}>
          <motion.img
            key={current}
            src={images[current]}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover object-top"
            draggable={false}
          />
        </AnimatePresence>

        {/* Arrows */}
        <button
          onClick={() => go(-1)}
          className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-opacity hover:opacity-100 opacity-70"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
        >
          <ChevronLeft className="w-4 h-4 text-white" />
        </button>
        <button
          onClick={() => go(1)}
          className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-opacity hover:opacity-100 opacity-70"
          style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
        >
          <ChevronRight className="w-4 h-4 text-white" />
        </button>

        {/* Dot indicators */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-10">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => { setPaused(true); setDirection(i > current ? 1 : -1); setCurrent(i); setTimeout(() => setPaused(false), 4000) }}
              className="rounded-full transition-all duration-300"
              style={{
                width:      i === current ? 16 : 6,
                height:     6,
                background: i === current ? 'white' : 'rgba(255,255,255,0.4)',
              }}
            />
          ))}
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-[2px] bg-slate-200 dark:bg-white/5">
        <motion.div
          className={`h-full ${accentClass.replace('bg-', 'bg-').replace('/20', '').replace('dark:', '')}`}
          style={{ background: 'linear-gradient(to right, #7c3aed, #a855f7)' }}
          animate={{ width: `${((current + 1) / total) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  )
}

// ── Placeholder browser (no images) ───────────────────────────────────────────
function BrowserMockup({ accentClass, children }) {
  return (
    <div className="relative w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-white/10 shadow-xl bg-slate-100 dark:bg-[#0d1321]">
      <div className="flex items-center gap-2 px-4 py-3 bg-slate-200 dark:bg-[#131c2e] border-b border-slate-300 dark:border-white/[0.07]">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
        </div>
        <div className="flex-1 mx-3">
          <div className={`h-5 rounded-md ${accentClass} flex items-center justify-center opacity-60`}>
            <div className="h-1.5 bg-white/40 rounded-full w-20" />
          </div>
        </div>
      </div>
      <div className="p-6 min-h-[220px] flex items-center justify-center bg-white dark:bg-[#0d1321]">
        {children}
      </div>
    </div>
  )
}

// ── Project data ───────────────────────────────────────────────────────────────
const SCHOOL_IMAGES = Array.from(
  { length: 12 },
  (_, i) => `${BASE}images/school-${i + 1}.jpg`,
)

const WASELNI_IMAGES = Array.from(
  { length: 12 },
  (_, i) => `${BASE}images/Waselni-${i + 1}.jpg`,
)

const projects = [
  {
    id: 'kawader',
    title: 'Kawader',
    titleAr: 'كوادر',
    subtitle: 'Human Resources Management',
    subtitleAr: 'نظام إدارة الموارد البشرية',
    website: 'https://axiora-website.wesam-khateeb98.workers.dev/en/projects/kawader',
    github: 'https://github.com/sero117',
    accentColor: 'gold',
    browserClass: 'bg-[#9a742e]/70 dark:bg-[#9a742e]/40',
    browserUrl: 'kawader',
    images: SCHOOL_IMAGES,
    icon: '👥',
    features: [
      { icon: Globe,        label: 'Angular',             desc: 'Web management interface' },
      { icon: Server,       label: '.NET',                desc: 'Secure backend APIs'       },
      { icon: Users,        label: 'HR Management',       desc: 'Employees and attendance'  },
      { icon: Shield,       label: 'Fingerprint',          desc: 'Protected device integration' },
    ],
    tech: ['Angular', '.NET', 'SQL Server', 'REST API'],
    description: 'A human resources platform connected to fingerprint devices for secure employee attendance and workforce management.',
    descriptionAr: 'منصة موارد بشرية متصلة بأجهزة البصمة لإدارة حضور الموظفين وسجلات الموارد البشرية بأمان.',
  },
  {
    id: 'school',
    title: 'School & Parents Platform',
    titleAr: 'منصة المدرسة وأولياء الأمور',
    subtitle: 'School Management Platform',
    subtitleAr: 'منصة إدارة مدرسية',
    website: 'https://axiora-website.wesam-khateeb98.workers.dev/en/projects/school',
    github: 'https://github.com/sero117',
    accentColor: 'gold',
    browserClass: 'bg-[#9a742e]/70 dark:bg-[#9a742e]/40',
    browserUrl: 'school-parents-platform',
    images: SCHOOL_IMAGES,
    icon: '🎓',
    features: [
      { icon: Code,     label: 'Angular',          desc: 'Web management interface' },
      { icon: Server,   label: '.NET',             desc: 'Secure backend APIs'      },
      { icon: Layout,   label: 'Responsive UI',    desc: 'Modern parent experience' },
      { icon: Database, label: 'SQL Server',        desc: 'Student and grade data'   },
    ],
    tech: ['Angular', '.NET', 'SQL Server', 'Flutter', 'Firebase'],
    description: 'A school platform that keeps parents informed and manages student entry, grades, promotion decisions, and publication safely.',
    descriptionAr: 'منصة مدرسية تتيح لأولياء الأمور متابعة أبنائهم وتدير تسجيل الطلاب والدرجات وقرارات الترقية والنشر بشكل آمن.',
  },
  {
    id: 'wassilni',
    title: 'Wassilni',
    titleAr: 'وصلني',
    subtitle: 'Public Transport Application',
    subtitleAr: 'تطبيق النقل العام',
    website: 'https://axiora-website.wesam-khateeb98.workers.dev/en/projects/wassilni',
    github: 'https://github.com/sero117',
    accentColor: 'gold',
    browserClass: 'bg-[#9a742e]/70 dark:bg-[#9a742e]/40',
    browserUrl: 'wassilni',
    images: WASELNI_IMAGES,
    icon: '🚌',
    features: [
      { icon: Home,     label: 'Angular',        desc: 'Web admin interface'   },
      { icon: Layout,   label: '.NET',           desc: 'Secure backend APIs'   },
      { icon: Database, label: 'SQL Server',     desc: 'Trips and route data'  },
      { icon: Palette,  label: 'Flutter',        desc: 'Cross-platform mobile' },
    ],
    tech: ['Flutter', 'Angular', '.NET', 'SQL Server', 'Real-time'],
    description: 'A public transport app that helps citizens track buses, view routes and locations, and receive accurate trip updates.',
    descriptionAr: 'تطبيق نقل عام يساعد المستخدمين على تتبع الحافلات وعرض المسارات والمواقع والحصول على تحديثات الرحلات بدقة.',
  },
]

const iconTextColor = {
  gold: 'text-[#7c5a22] dark:text-[#d2b66f]',
}

// ── Section ────────────────────────────────────────────────────────────────────
export function WebSection({ language = 'en' }) {
  const ar = language === 'ar'
  const featureText = (label, desc) => {
    if (!ar) return [label, desc]
    const labels = {
      Angular: 'أنجولار',
      '.NET': 'دوت نت',
      'HR Management': 'إدارة الموارد البشرية',
      Fingerprint: 'البصمة',
      'Responsive UI': 'واجهة متجاوبة',
      'SQL Server': 'SQL سيرفر',
      Flutter: 'فلاتر',
      'Web management interface': 'واجهة إدارة ويب',
      'Secure backend APIs': 'واجهات خلفية آمنة',
      'Employees and attendance': 'الموظفون والحضور',
      'Protected device integration': 'تكامل أجهزة محمي',
      'Modern parent experience': 'تجربة حديثة لأولياء الأمور',
      'Student and grade data': 'بيانات الطلاب والدرجات',
      'Web admin interface': 'واجهة إدارة ويب',
      'Trips and route data': 'بيانات الرحلات والمسارات',
      'Cross-platform mobile': 'تطبيق موبايل متعدد المنصات',
    }
    return [labels[label] || label, labels[desc] || desc]
  }
  return (
    <section id="web" className="py-32 px-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[#f4f3ef] dark:bg-[#11100d] -z-10" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#b49356]/30 to-transparent" />
      <div className="absolute right-0 top-40 w-96 h-96 bg-[#b49356]/6 rounded-full blur-[120px] -z-10" />

      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="section-label bg-violet-50 dark:bg-violet-500/10 border border-violet-200 dark:border-violet-500/20 text-violet-600 dark:text-violet-400 mb-4">
            <Globe className="w-3.5 h-3.5" />
            <span>{ar ? 'تطوير الويب' : 'Web Development'}</span>
          </div>
          <h2 className="section-header text-gradient-violet mb-4">{ar ? 'مشاريع الويب' : 'Web Projects'}</h2>
          <p className="max-w-2xl mx-auto text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
            {ar
              ? 'بناء تطبيقات ويب قابلة للتوسع وعالية الأداء باستخدام تقنيات Angular و.NET، من الواجهات الحديثة إلى الأنظمة المتكاملة.'
              : 'Building scalable, high-performance web applications with Angular and .NET, from modern interfaces to complete backend systems.'}
          </p>
        </motion.div>

        <div className="space-y-24">
          {projects.map((project, idx) => {
            const isReversed = idx % 2 === 1
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.08 }}
                className={`grid lg:grid-cols-2 gap-10 items-center ${isReversed ? 'lg:grid-flow-col-dense' : ''}`}
              >
                {/* Info card */}
                <div className={isReversed ? 'lg:col-start-2' : ''}>
                  <div className="card-glow p-8 rounded-2xl flex flex-col gap-6">
                    <div>
                      <h3 className={`text-2xl font-black text-gradient-${project.accentColor} mb-1 border-l-4 border-[#b49356] pl-4 rtl:border-l-0 rtl:border-r-4 rtl:pr-4 rtl:pl-0`}>
                        {ar && project.titleAr ? project.titleAr : project.title}
                      </h3>
                      <p className="text-sm" style={{ color: 'var(--text-muted)' }}>{ar && project.subtitleAr ? project.subtitleAr : project.subtitle}</p>
                    </div>

                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{ar && project.descriptionAr ? project.descriptionAr : project.description}</p>

                    <div className="grid grid-cols-2 gap-3">
                      {project.features.map((f) => {
                        const [featureLabel, featureDesc] = featureText(f.label, f.desc)
                        return (
                        <div key={f.label} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-200 dark:border-white/[0.06]">
                          <f.icon className={`w-4 h-4 mt-0.5 flex-shrink-0 ${iconTextColor[project.accentColor]}`} />
                          <div>
                            <div className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{featureLabel}</div>
                            <div className="text-[11px]" style={{ color: 'var(--text-muted)' }}>{featureDesc}</div>
                          </div>
                        </div>
                        )
                      })}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tech.map(t => (
                        <span key={t} className={`tag-${project.accentColor} text-[11px]`}>{t}</span>
                      ))}
                    </div>

                    <div className="flex gap-3">
                      <a href={project.github} target="_blank" rel="noopener noreferrer"
                        className="btn-outline py-2.5 text-sm flex-1 justify-center">
                        <Github className="w-4 h-4" />
                        {ar ? 'الكود المصدري' : 'Source Code'}
                      </a>
                      <a href={project.website} target="_blank" rel="noopener noreferrer"
                        className="btn-primary py-2.5 text-sm flex-1 justify-center">
                        <ExternalLink className="w-4 h-4" />
                        {ar ? 'الموقع المباشر' : 'Live Site'}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Browser mockup */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.15 }}
                  className={isReversed ? 'lg:col-start-1' : ''}
                >
                  <div className={project.images ? '' : 'animate-float'}>
                    {project.images ? (
                      <BrowserSlider
                        images={project.images}
                        accentClass={project.browserClass}
                        url={project.browserUrl}
                      />
                    ) : (
                      <BrowserMockup accentClass={project.browserClass}>
                        <div className="text-center">
                          <div className="text-6xl mb-3">{project.icon}</div>
                          <div className={`text-sm font-bold text-gradient-${project.accentColor} mb-1`}>{project.title}</div>
                          <div className="text-xs mb-4" style={{ color: 'var(--text-muted)' }}>{project.subtitle}</div>
                          <div className="flex flex-wrap gap-1.5 justify-center">
                            {project.tech.slice(0, 3).map(t => (
                              <span key={t} className={`tag-${project.accentColor} text-[10px]`}>{t}</span>
                            ))}
                          </div>
                        </div>
                      </BrowserMockup>
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
