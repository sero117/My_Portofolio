import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'

// ─── Static data ──────────────────────────────────────────────────────────────
const SKILLS = ['Flutter', 'Angular', 'Dart', 'TypeScript', '.NET']

const SECTIONS = [
  { icon: '📱', label: 'Mobile Apps', href: '#mobile' },
  { icon: '🌐', label: 'Web Dev',     href: '#web'    },
]

const PARTICLES = [
  { x: -52, y: -38, s: 2,   d: 0,    t: 3.2 },
  { x: -68, y:  12, s: 3,   d: 0.5,  t: 2.7 },
  { x: -40, y:  58, s: 1.5, d: 1.0,  t: 3.8 },
  { x:  48, y: -44, s: 2.5, d: 0.3,  t: 2.9 },
  { x:  70, y:   6, s: 2,   d: 0.8,  t: 3.4 },
  { x:  54, y:  64, s: 1.5, d: 1.3,  t: 2.6 },
  { x: -28, y: -68, s: 1,   d: 0.6,  t: 4.0 },
  { x:  34, y: -60, s: 2,   d: 1.6,  t: 3.1 },
  { x: -80, y: -20, s: 1.5, d: 0.2,  t: 3.0 },
  { x:  78, y:  48, s: 1,   d: 1.9,  t: 3.6 },
  { x:   6, y: -75, s: 1.5, d: 0.9,  t: 2.8 },
  { x: -58, y:  78, s: 1,   d: 1.4,  t: 4.2 },
]

// Keyboard rows — each has a key count, visual width, and global start index
const KEY_ROWS = [
  { count: 13, w: '5.5%', start: 0  },
  { count: 11, w: '7%',   start: 13 },
  { count: 10, w: '7.5%', start: 24 },
  { count: 9,  w: '8.5%', start: 34 },
]
const SPACE_START = 43 // 5 small keys around spacebar: indices 43-47
const TOTAL_KEYS  = 48

// ─── Sub-component ────────────────────────────────────────────────────────────
function Key({ idx, width, litKeys }) {
  const lit = litKeys.has(idx)
  return (
    <div
      className="h-[9px] rounded-[3px] transition-colors duration-150"
      style={{
        width,
        background: lit ? 'rgba(205,170,102,0.55)' : 'rgba(255,255,255,0.055)',
        border: `1px solid ${lit ? 'rgba(205,170,102,0.65)' : 'rgba(255,255,255,0.04)'}`,
        boxShadow: lit ? '0 0 7px 1px rgba(205,170,102,0.45)' : 'none',
      }}
    />
  )
}

// ─── Main export ──────────────────────────────────────────────────────────────
export function Hero3D({ language = 'en' }) {
  const ar = language === 'ar'
  const [isOpen,     setIsOpen]     = useState(false)
  const [typed,      setTyped]      = useState('')
  const [powerFlash, setPowerFlash] = useState(false)
  const [litKeys,    setLitKeys]    = useState(() => new Set())
  const prevOpen = useRef(false)
  const clickTimer = useRef(null)
  const FULL_URL = 'sero117.github.io/My_Portofolio'
  const handleClick = () => {
    if (clickTimer.current) clearTimeout(clickTimer.current)
    clickTimer.current = setTimeout(() => setIsOpen(value => !value), 220)
  }
  const handleDoubleClick = () => {
    if (clickTimer.current) clearTimeout(clickTimer.current)
    setIsOpen(false)
  }

  // Address-bar typewriter
  useEffect(() => {
    if (!isOpen) { setTyped(''); return }
    let i = 0
    const id = setInterval(() => {
      i++
      setTyped(FULL_URL.slice(0, i))
      if (i >= FULL_URL.length) clearInterval(id)
    }, 55)
    return () => clearInterval(id)
  }, [isOpen])

  // Auto-open after 2 s so visitors see the animation without clicking
  useEffect(() => {
    const t = setTimeout(() => setIsOpen(true), 2000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => () => {
    if (clickTimer.current) clearTimeout(clickTimer.current)
  }, [])

  // White power-on flash
  useEffect(() => {
    if (isOpen && !prevOpen.current) {
      setPowerFlash(true)
      const t = setTimeout(() => setPowerFlash(false), 500)
      return () => clearTimeout(t)
    }
    prevOpen.current = isOpen
  }, [isOpen])

  // Keyboard backlight — 3-5 random keys every 180 ms
  useEffect(() => {
    const id = setInterval(() => {
      const s = new Set()
      const n = Math.floor(Math.random() * 3) + 3
      for (let i = 0; i < n; i++) s.add(Math.floor(Math.random() * TOTAL_KEYS))
      setLitKeys(s)
    }, 180)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="relative w-full max-w-[300px] sm:max-w-[360px] mx-auto select-none">

      {/* Floating particles */}
      {PARTICLES.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none z-10"
          style={{
            width: p.s, height: p.s,
            left: `calc(50% + ${p.x}px)`,
            top:  `calc(50% + ${p.y}px)`,
            background: i % 3 === 0 ? '#b69a61' : i % 3 === 1 ? '#d2bb86' : '#80602a',
          }}
          animate={{ opacity: [0, 0.9, 0], y: [0, -22, 0], scale: [0.5, 1.3, 0.5] }}
          transition={{ delay: p.d, duration: p.t, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}

      {/* Screen glow aura */}
      <motion.div
        className="absolute inset-0 rounded-3xl -z-10 pointer-events-none"
        animate={{
          boxShadow: isOpen
            ? '0 0 70px 22px rgba(154,116,46,0.38), 0 0 140px 50px rgba(154,116,46,0.12)'
            : '0 0 20px 5px rgba(124,58,237,0.08)',
        }}
        transition={{ duration: 0.8 }}
      />

      {/* Ambient blur */}
      <motion.div
        className="absolute inset-0 rounded-3xl blur-3xl -z-20 pointer-events-none"
        animate={{
          background: isOpen
            ? 'radial-gradient(ellipse, rgba(154,116,46,0.38) 0%, transparent 70%)'
            : 'radial-gradient(ellipse, rgba(124,58,237,0.12) 0%, transparent 70%)',
        }}
        transition={{ duration: 0.7 }}
      />

      {/* ══ LAPTOP BODY ═══════════════════════════════════════════════════════ */}
      <div style={{ perspective: '1000px' }}>
        <motion.div
          className="relative cursor-pointer"
          style={{ transformStyle: 'preserve-3d' }}
          animate={{ rotateX: isOpen ? 5 : 0, y: isOpen ? -10 : 0 }}
          transition={{ type: 'spring', stiffness: 110, damping: 18 }}
        >

          {/* ── LID ─────────────────────────────────────────────────────────── */}
          <div
            onClick={handleClick}
            onDoubleClick={handleDoubleClick}
            title="Double-click to close the laptop"
          >
            <div
              className="bg-gradient-to-b from-[#5b4a32] to-[#2b2519] rounded-t-2xl border border-[#d0b47a]/25 shadow-2xl overflow-hidden"
              style={{ paddingBottom: '63%', position: 'relative' }}
            >
              <div className="absolute inset-[6px] bg-[#080810] rounded-xl overflow-hidden flex flex-col">

                {/* Browser chrome */}
                <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-[#111122] border-b border-white/[0.06] flex-shrink-0">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-red-500/80" />
                    <div className="w-2 h-2 rounded-full bg-amber-500/80" />
                    <div className="w-2 h-2 rounded-full bg-emerald-500/80" />
                  </div>
                  <div className="flex-1 mx-2 h-3.5 rounded-md bg-white/[0.06] border border-white/[0.04] flex items-center px-2 gap-1 overflow-hidden">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#d2b66f]/80 flex-shrink-0" />
                    <span className="text-[8px] text-[#d2b66f]/80 font-mono truncate">
                      {isOpen ? typed : ''}
                      {isOpen && typed.length < FULL_URL.length && (
                        <span className="inline-block w-px h-2 bg-[#d2b66f] ml-px animate-pulse" />
                      )}
                    </span>
                  </div>
                </div>

                {/* Screen */}
                <div className="flex-1 relative overflow-hidden">

                  {/* Power-on flash */}
                  <AnimatePresence>
                    {powerFlash && (
                      <motion.div
                        key="flash"
                        className="absolute inset-0 z-30 pointer-events-none"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: [0, 1, 0.5, 0] }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.45 }}
                        style={{ background: 'radial-gradient(ellipse, rgba(255,255,255,0.95) 0%, rgba(205,170,102,0.38) 100%)' }}
                      />
                    )}
                  </AnimatePresence>

                  {/* Sleeping */}
                  <AnimatePresence>
                    {!isOpen && (
                      <motion.div
                        key="sleep"
                        className="absolute inset-0 flex flex-col items-center justify-center bg-[#050508]"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <motion.div
                          className="w-9 h-9 rounded-full bg-[#8a6529] flex items-center justify-center shadow-lg shadow-[#8a6529]/50 mb-3"
                          animate={{ opacity: [0.3, 1, 0.3], scale: [0.92, 1.08, 0.92] }}
                          transition={{ repeat: Infinity, duration: 2.6, ease: 'easeInOut' }}
                        >
                          <span className="text-white font-black text-sm">S</span>
                        </motion.div>
                        <motion.p
                          className="text-white/30 text-[8px] tracking-widest uppercase"
                          animate={{ opacity: [0.15, 0.5, 0.15] }}
                          transition={{ repeat: Infinity, duration: 2.6 }}
                        >
                          {ar ? 'اضغط للاستكشاف' : 'Click to explore'}
                        </motion.p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Portfolio content */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        key="open"
                        className="absolute inset-0 p-2.5 flex flex-col gap-1.5 overflow-hidden"
                        style={{ background: 'linear-gradient(135deg, #15130e 0%, #211c13 50%, #15130e 100%)' }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: 0.28, duration: 0.45 }}
                      >
                        {/* Scan-line sweep */}
                        <motion.div
                          className="absolute inset-x-0 h-[1.5px] pointer-events-none z-10"
                          style={{ background: 'linear-gradient(to right, transparent, rgba(205,170,102,0.38), transparent)' }}
                          animate={{ top: ['0%', '100%'] }}
                          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                        />

                        {/* ── Profile row ── */}
                        <motion.div
                          className="flex items-center justify-between"
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.33 }}
                        >
                          <div className="flex items-center gap-1.5">
                            <div className="w-6 h-6 rounded-full bg-[#8a6529] flex items-center justify-center shadow-sm shadow-[#8a6529]/50 flex-shrink-0">
                              <span className="text-white font-black text-[8px]">SS</span>
                            </div>
                            <div>
                              <div className="text-[8.5px] font-black text-[#f5f2ea] leading-none">Sarah Salem</div>
                                <div className="text-[6.5px] text-[#d2b66f]/75 leading-none mt-[2px]">{ar ? 'مطورة واجهات أمامية وموبايل' : 'Frontend & Mobile Developer'}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 px-1.5 py-0.5 rounded-full" style={{ background: 'rgba(52,211,153,0.12)', border: '1px solid rgba(52,211,153,0.25)' }}>
                            <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-[6px] text-emerald-400 font-bold">{ar ? 'متاحة للعمل' : 'Open to Work'}</span>
                          </div>
                        </motion.div>

                        {/* ── Stats ── */}
                        <motion.div
                          className="grid grid-cols-3 gap-1"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.4 }}
                        >
                          {[['5+', 'Projects'], ['2', 'Specialties'], ['2+', 'Yrs Exp']].map(([v, l], i) => (
                            <div key={l} className="text-center py-1 rounded-lg" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
                              <div className="text-[9px] font-black" style={{ color: ['#d2b66f', '#c49a4d', '#a77a35'][i] }}>{v}</div>
                              <div className="text-[5.5px] text-slate-500 leading-none mt-0.5">{l}</div>
                            </div>
                          ))}
                        </motion.div>

                        <div className="h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />

                        {/* ── Skills with colors ── */}
                        <motion.div
                          className="flex flex-wrap gap-[3px]"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.46 }}
                        >
                          {[
                            { label: '⚡ Flutter', color: '#67e8f9' },
                            { label: 'A Angular',  color: '#d2b66f' },
                            { label: '🟦 Dart',     color: '#93c5fd' },
                            { label: 'TS',          color: '#67e8f9' },
                          ].map((sk, i) => (
                            <motion.span
                              key={sk.label}
                              className="text-[6.5px] px-1.5 py-[2px] rounded-md font-semibold"
                              style={{ background: 'rgba(255,255,255,0.05)', color: sk.color, border: '1px solid rgba(255,255,255,0.08)' }}
                              initial={{ opacity: 0, scale: 0.8 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: 0.48 + i * 0.06 }}
                            >
                              {sk.label}
                            </motion.span>
                          ))}
                        </motion.div>

                        <div className="h-px" style={{ background: 'rgba(255,255,255,0.06)' }} />

                        {/* ── Section cards ── */}
                        <div className="grid grid-cols-2 gap-1 flex-1">
                          {[
                            { icon: '📱', label: ar ? 'الموبايل' : 'Mobile', sub: ar ? 'تطبيقان' : '2 Apps',  href: '#mobile', c: 'rgba(205,170,102,0.12)', b: 'rgba(205,170,102,0.25)' },
                            { icon: '🌐', label: ar ? 'الويب' : 'Web',    sub: ar ? 'مشروعان' : '2 Sites', href: '#web',    c: 'rgba(205,170,102,0.12)', b: 'rgba(205,170,102,0.25)' },
                          ].map((sec, i) => (
                            <motion.a
                              key={sec.label}
                              href={sec.href}
                              onClick={e => e.stopPropagation()}
                              className="flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5 cursor-pointer"
                              style={{ background: sec.c, border: `1px solid ${sec.b}` }}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: 0.55 + i * 0.07 }}
                              whileHover={{ scale: 1.04 }}
                            >
                              <span className="text-sm leading-none">{sec.icon}</span>
                              <span className="text-[7px] text-white font-bold leading-none">{sec.label}</span>
                              <span className="text-[5.5px] text-white/45 leading-none">{sec.sub}</span>
                            </motion.a>
                          ))}
                        </div>

                        {/* ── CTA ── */}
                        <motion.a
                          href="#contact"
                          onClick={e => e.stopPropagation()}
                          className="flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[7.5px] font-bold text-white cursor-pointer"
                          style={{ background: 'linear-gradient(135deg, #7c5a22, #9a742e)' }}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ delay: 0.78 }}
                          whileHover={{ opacity: 0.88 }}
                        >
                          <span className="w-1 h-1 rounded-full bg-emerald-400" />
                          {ar ? 'لنعمل معاً ←' : "Let's Work Together →"}
                        </motion.a>

                        <p className="text-center text-[5.5px] text-white/10 tracking-widest uppercase">{ar ? 'انقر مرتين للإغلاق' : 'tap screen to close'}</p>

                      </motion.div>
                    )}
                  </AnimatePresence>

                </div>
              </div>

              <div className="absolute top-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-slate-600/60 rounded-full" />
            </div>
          </div>

          {/* ── Hinge ─────────────────────────────────────────────────────── */}
          <div className="h-[3px] bg-gradient-to-r from-[#4a402d] via-[#d2b66f] to-[#4a402d]" />

          {/* ── Base ──────────────────────────────────────────────────────── */}
          <div
            onDoubleClick={() => setIsOpen(true)}
            title={ar ? 'انقر مرتين على لوحة المفاتيح لفتح المحتوى' : 'Double-click the keyboard to open content'}
            className="bg-gradient-to-b from-[#4a402d] to-[#292318] rounded-b-2xl border border-t-0 border-[#d0b47a]/20 shadow-2xl px-3 pt-2.5 pb-3"
          >

            <div className="space-y-1 mb-2">
              {/* Main key rows */}
              {KEY_ROWS.map(row => (
                <div key={row.start} className="flex gap-[3px] justify-center">
                  {Array.from({ length: row.count }, (_, i) => (
                    <Key key={i} idx={row.start + i} width={row.w} litKeys={litKeys} />
                  ))}
                </div>
              ))}

              {/* Spacebar row */}
              <div className="flex gap-[3px] justify-center">
                <Key idx={SPACE_START}     width="6%" litKeys={litKeys} />
                <Key idx={SPACE_START + 1} width="6%" litKeys={litKeys} />
                <div className="h-[9px] rounded-[3px]" style={{ width: '32%', background: 'rgba(255,255,255,0.055)', border: '1px solid rgba(255,255,255,0.04)' }} />
                <Key idx={SPACE_START + 2} width="6%" litKeys={litKeys} />
                <Key idx={SPACE_START + 3} width="6%" litKeys={litKeys} />
                <Key idx={SPACE_START + 4} width="6%" litKeys={litKeys} />
              </div>
            </div>

            <div className="w-14 h-8 mx-auto rounded-lg border border-white/[0.07]"
              style={{ background: 'rgba(255,255,255,0.04)' }} />

            <p className="text-center mt-1.5 text-[7px] text-slate-700 tracking-[0.2em] font-semibold uppercase">
              Sarah Salem
            </p>
          </div>
        </motion.div>
      </div>

      {/* Dynamic shadow */}
      <motion.div
        className="absolute -bottom-3 left-6 right-6 h-5 rounded-full blur-xl"
        animate={{
          background: isOpen ? 'rgba(205,170,102,0.25)' : 'rgba(0,0,0,0.25)',
          scaleX: isOpen ? 1.2 : 1,
        }}
        transition={{ duration: 0.7 }}
      />

      {/* Badge — Flutter */}
      <motion.div
        className="absolute -left-12 top-10 backdrop-blur-md rounded-xl px-3 py-2 shadow-xl hidden lg:flex items-center gap-2"
        style={{ background: 'rgba(43,37,25,0.95)', border: '1px solid rgba(205,170,102,0.35)' }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.4, duration: 0.6 }}
      >
        <div className="w-6 h-6 rounded-lg flex items-center justify-center text-sm" style={{ background: 'rgba(205,170,102,0.15)' }}>⚡</div>
        <div>
          <div className="text-[10px] font-bold text-white leading-none">Flutter</div>
          <div className="text-[9px] text-slate-500">Mobile Dev</div>
        </div>
      </motion.div>

      {/* Badge — Angular */}
      <motion.div
        className="absolute -right-12 top-24 backdrop-blur-md rounded-xl px-3 py-2 shadow-xl hidden lg:flex items-center gap-2"
        style={{ background: 'rgba(43,37,25,0.95)', border: '1px solid rgba(205,170,102,0.35)' }}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.6, duration: 0.6 }}
      >
        <div className="w-6 h-6 rounded-lg flex items-center justify-center text-sm" style={{ background: 'rgba(205,170,102,0.15)' }}>A</div>
        <div>
          <div className="text-[10px] font-bold text-white leading-none">Angular</div>
          <div className="text-[9px] text-slate-500">Frontend Dev</div>
        </div>
      </motion.div>

    </div>
  )
}
