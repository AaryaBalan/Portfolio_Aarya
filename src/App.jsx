import { useEffect, useRef, useState } from 'react'
import heroPortrait from './assets/aarya-bauhaus-cutout.webp'
import stickerPortrait from './assets/aarya_sticker.png'
import resume from './assets/Aarya_resume.pdf'
import { projects } from './projects.js'
import { skillGroups } from './skills.js'
import { experience } from './experience.js'
import ProjectGlobe from './components/ProjectGlobe.jsx'

const EMAIL = 'aaryabalan2006@gmail.com'

const NAV_ITEMS = [
  { id: 'hero', num: '00', label: 'Home', note: 'Introduction & overview', color: 'text-[#355CFF]' },
  { id: 'projects', num: '01', label: 'Projects', note: `${projects.length} apps and websites built`, color: 'text-[#E85D3F]' },
  { id: 'about', num: '02', label: 'About', note: 'Background & how I work', color: 'text-[#0D9488]' },
  { id: 'skills', num: '03', label: 'Skills', note: 'Tools, languages & frameworks', color: 'text-[#D97706]' },
  { id: 'experience', num: '04', label: 'Experience', note: 'Work, internships & leadership', color: 'text-[#7C3AED]' },
  { id: 'contact', num: '05', label: 'Contact', note: 'Email & social links', color: 'text-[#E11D48]' },
]

const PROJECT_ACCENTS = [
  { border: 'border-[#E85D3F]', bar: 'bg-[#E85D3F]', text: 'text-[#E85D3F]' },
  { border: 'border-[#0D9488]', bar: 'bg-[#0D9488]', text: 'text-[#0D9488]' },
  { border: 'border-[#7C3AED]', bar: 'bg-[#7C3AED]', text: 'text-[#7C3AED]' },
  { border: 'border-[#16A34A]', bar: 'bg-[#16A34A]', text: 'text-[#16A34A]' },
  { border: 'border-[#E11D48]', bar: 'bg-[#E11D48]', text: 'text-[#E11D48]' },
  { border: 'border-[#D97706]', bar: 'bg-[#D97706]', text: 'text-[#D97706]' },
  { border: 'border-[#355CFF]', bar: 'bg-[#355CFF]', text: 'text-[#355CFF]' },
]

const SKILL_ACCENTS = [
  { top: 'border-t-[#D97706]', badge: 'text-[#D97706] border-[#D97706]/30 bg-[#D97706]/10' },
  { top: 'border-t-[#0D9488]', badge: 'text-[#0D9488] border-[#0D9488]/30 bg-[#0D9488]/10' },
  { top: 'border-t-[#7C3AED]', badge: 'text-[#7C3AED] border-[#7C3AED]/30 bg-[#7C3AED]/10' },
  { top: 'border-t-[#E11D48]', badge: 'text-[#E11D48] border-[#E11D48]/30 bg-[#E11D48]/10' },
  { top: 'border-t-[#16A34A]', badge: 'text-[#16A34A] border-[#16A34A]/30 bg-[#16A34A]/10' },
  { top: 'border-t-[#E85D3F]', badge: 'text-[#E85D3F] border-[#E85D3F]/30 bg-[#E85D3F]/10' },
]

const EXPERIENCE_ACCENTS = [
  'text-[#E85D3F]',
  'text-[#7C3AED]',
  'text-[#0D9488]',
  'text-[#355CFF]',
  'text-[#D97706]',
]

const BG_TECH_ICONS = (() => {
  const seen = new Set()
  const unique = []
  for (const group of skillGroups) {
    for (const skill of group.skills) {
      if (skill.icon && !seen.has(skill.icon)) {
        seen.add(skill.icon)
        unique.push(skill)
      }
    }
  }
  const placements = [
    { top: '3%', left: '4%', size: 42, rotate: -14 },
    { top: '5%', left: '54%', size: 36, rotate: 12 },
    { top: '7%', left: '84%', size: 48, rotate: 18 },
    { top: '10%', left: '26%', size: 34, rotate: 11 },
    { top: '12%', left: '72%', size: 40, rotate: -16 },
    { top: '14%', left: '46%', size: 36, rotate: -8 },
    { top: '16%', left: '91%', size: 42, rotate: 14 },
    { top: '18%', left: '14%', size: 44, rotate: 12 },
    { top: '20%', left: '61%', size: 38, rotate: -10 },
    { top: '22%', left: '88%', size: 40, rotate: -18 },
    { top: '24%', left: '38%', size: 36, rotate: 16 },
    { top: '27%', left: '68%', size: 46, rotate: 9 },
    { top: '29%', left: '52%', size: 34, rotate: -19 },
    { top: '31%', left: '6%', size: 38, rotate: 22 },
    { top: '33%', left: '81%', size: 40, rotate: -13 },
    { top: '36%', left: '34%', size: 42, rotate: -12 },
    { top: '38%', left: '64%', size: 36, rotate: 15 },
    { top: '40%', left: '89%', size: 44, rotate: 15 },
    { top: '42%', left: '22%', size: 38, rotate: -9 },
    { top: '45%', left: '16%', size: 40, rotate: -20 },
    { top: '47%', left: '74%', size: 42, rotate: 11 },
    { top: '49%', left: '58%', size: 36, rotate: 10 },
    { top: '51%', left: '40%', size: 38, rotate: -15 },
    { top: '53%', left: '92%', size: 46, rotate: -9 },
    { top: '55%', left: '28%', size: 34, rotate: 17 },
    { top: '57%', left: '69%', size: 40, rotate: -12 },
    { top: '59%', left: '8%', size: 44, rotate: 14 },
    { top: '61%', left: '53%', size: 36, rotate: 19 },
    { top: '63%', left: '42%', size: 38, rotate: -16 },
    { top: '65%', left: '86%', size: 42, rotate: -8 },
    { top: '67%', left: '78%', size: 42, rotate: 19 },
    { top: '69%', left: '29%', size: 36, rotate: 13 },
    { top: '71%', left: '18%', size: 40, rotate: -11 },
    { top: '73%', left: '36%', size: 34, rotate: -13 },
    { top: '75%', left: '62%', size: 46, rotate: 8 },
    { top: '77%', left: '7%', size: 40, rotate: 21 },
    { top: '79%', left: '89%', size: 38, rotate: -22 },
    { top: '81%', left: '48%', size: 36, rotate: -14 },
    { top: '83%', left: '6%', size: 44, rotate: 16 },
    { top: '85%', left: '73%', size: 40, rotate: 12 },
    { top: '87%', left: '48%', size: 40, rotate: -7 },
    { top: '89%', left: '66%', size: 34, rotate: 9 },
    { top: '91%', left: '82%', size: 46, rotate: 13 },
    { top: '92%', left: '12%', size: 38, rotate: -17 },
    { top: '94%', left: '24%', size: 38, rotate: -15 },
    { top: '95%', left: '58%', size: 42, rotate: 10 },
    { top: '96%', left: '88%', size: 40, rotate: -11 },
    { top: '97%', left: '39%', size: 36, rotate: 18 },
  ]
  return placements.map((pos, idx) => ({
    ...unique[idx % unique.length],
    id: `${unique[idx % unique.length].icon}-${idx}`,
    ...pos,
  }))
})()

const WORK_STEPS = [
  {
    title: 'Understand',
    heading: 'Start with the right question.',
    description:
      'Who is this for, and what should it help them do? I turn those answers into a clear plan before writing any code.',
    note: 'Good software starts with listening.',
    labels: ['People', 'Problem', 'Clear plan'],
    accent: 'text-[#E85D3F]',
  },
  {
    title: 'Design',
    heading: 'Make useful things feel simple.',
    description:
      'I map out the layout, organize the important information, and make sure everything works smoothly on both phones and laptops.',
    note: 'Every detail should have a purpose.',
    labels: ['Sketch', 'Structure', 'Simple UI'],
    accent: 'text-[#0D9488]',
  },
  {
    title: 'Build',
    heading: 'Connect every piece.',
    description:
      'I bring the frontend, APIs, and database together. I care about writing clean code that is easy to read and improve.',
    note: 'Small pieces. One complete product.',
    labels: ['Frontend', 'API', 'Database'],
    accent: 'text-[#7C3AED]',
  },
  {
    title: 'Improve',
    heading: 'Keep making it better.',
    description:
      'I test how things work, fix rough edges, and listen to feedback. Launching is just the start of learning what comes next.',
    note: 'Stay curious. Keep improving.',
    labels: ['Test', 'Listen', 'Refine'],
    accent: 'text-[#D97706]',
  },
]

function SectionHeader({ num, label, title, accentClass = 'text-[#355CFF]' }) {
  return (
    <div className="mb-10 flex flex-col gap-2 border-b border-[var(--color-grid)] pb-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex items-center gap-3 font-mono-tech text-xs uppercase tracking-widest text-[var(--color-secondary)]">
        <span className={`font-semibold ${accentClass}`}>({num})</span>
        <span>/</span>
        <span>{label}</span>
      </div>
      <h2 className="font-display text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-4xl">
        {title}
      </h2>
    </div>
  )
}

function CornerCrosshairs() {
  return (
    <>
      <span aria-hidden="true" className="pointer-events-none absolute -top-2 -left-2 font-mono-tech text-xs text-[#E85D3F]">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute -top-2 -right-2 font-mono-tech text-xs text-[#0D9488]">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -left-2 font-mono-tech text-xs text-[#7C3AED]">+</span>
      <span aria-hidden="true" className="pointer-events-none absolute -bottom-2 -right-2 font-mono-tech text-xs text-[#D97706]">+</span>
    </>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('aarya-theme') === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.documentElement.style.colorScheme = theme
    try {
      localStorage.setItem('aarya-theme', theme)
    } catch {
      /* Storage may be unavailable in restricted contexts. */
    }
  }, [theme])

  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const [globeOpen, setGlobeOpen] = useState(false)
  const [projectIndex, setProjectIndex] = useState(0)
  const [selectedStep, setSelectedStep] = useState(0)
  const [copied, setCopied] = useState(false)
  const copyTimerRef = useRef(null)

  useEffect(() => () => clearTimeout(copyTimerRef.current), [])

  useEffect(() => {
    const supportsScrollTargetGroup = typeof CSS !== 'undefined' && CSS.supports('scroll-target-group: auto')

    if (supportsScrollTargetGroup) {
      const syncFromCss = () => {
        const current = document.querySelector('.primary-nav a:target-current')
        const href = current?.getAttribute('href')
        if (href?.startsWith('#')) {
          setActiveSection(href.slice(1))
        }
      }
      syncFromCss()
      document.addEventListener('scrollend', syncFromCss)
      return () => document.removeEventListener('scrollend', syncFromCss)
    }

    const sections = NAV_ITEMS.map(({ id }) => document.getElementById(id)).filter(Boolean)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' },
    )
    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      clearTimeout(copyTimerRef.current)
      copyTimerRef.current = setTimeout(() => setCopied(false), 2500)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  const jumpTo = (id) => {
    setMenuOpen(false)
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
      target.focus({ preventScroll: true })
    }
  }

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  const prevIndex = (projectIndex - 1 + projects.length) % projects.length
  const nextIndex = (projectIndex + 1) % projects.length
  const prevProject = () => setProjectIndex(prevIndex)
  const nextProject = () => setProjectIndex(nextIndex)

  const currentStep = WORK_STEPS[selectedStep]

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[var(--bg-paper)] text-[var(--color-ink)] transition-colors duration-300">
      {/* Scattered Tech Icons Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        {BG_TECH_ICONS.map((item) => (
          <img
            key={item.id}
            src={item.icon}
            alt=""
            data-invert={item.invert ? 'true' : undefined}
            style={{
              top: item.top,
              left: item.left,
              width: `${item.size + 14}px`,
              height: `${item.size + 14}px`,
              transform: `rotate(${item.rotate}deg)`,
            }}
            className={`absolute object-contain opacity-[0.34] ${item.rounded ? 'rounded-md' : ''}`}
          />
        ))}
      </div>

      <a className="skip-link" href="#hero">
        Skip to content
      </a>

      {/* Fixed Editorial Top Bar */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--color-grid)] bg-[var(--bg-header)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-8">
          <a href="#hero" className="group flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E85D3F] transition-transform group-hover:scale-125" aria-hidden="true" />
            <div className="flex flex-col leading-none">
              <span className="font-display text-base font-extrabold tracking-tight text-[var(--color-ink)]">
                AARYA BALAN
              </span>
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-[var(--color-secondary)]">
                Full Stack Developer
              </span>
            </div>
          </a>

          <nav className="primary-nav hidden items-center gap-6 md:flex" aria-label="Main navigation">
            {NAV_ITEMS.filter((item) => item.id !== 'hero').map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? 'true' : undefined}
                className="border-b-2 border-transparent py-1 font-mono-tech text-xs uppercase tracking-wider text-[var(--color-secondary)] transition-colors hover:text-[var(--color-ink)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              aria-pressed={theme === 'dark'}
              className="inline-flex items-center gap-1.5 border border-[var(--color-grid)] bg-[var(--bg-paper-soft)] px-2.5 py-1.5 font-mono-tech text-xs uppercase tracking-wider text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
            >
              <span aria-hidden="true">{theme === 'dark' ? '☀' : '◐'}</span>
              <span className="hidden sm:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
            </button>

            <a
              href={resume}
              target="_blank"
              rel="noreferrer"
              className="hidden border border-[var(--color-ink)] px-3 py-1.5 font-mono-tech text-xs uppercase tracking-wider text-[var(--color-ink)] transition-colors hover:border-[#0D9488] hover:bg-[#0D9488] hover:text-white sm:inline-flex"
            >
              Resume ↗
            </a>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-label="Open navigation menu"
              className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--color-ink)] px-3.5 py-1.5 font-mono-tech text-xs uppercase tracking-wider text-[var(--bg-paper)] transition-colors hover:border-[#E85D3F] hover:bg-[#E85D3F] hover:text-white"
            >
              <span>Index</span>
              <span aria-hidden="true">☰</span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Dark Index Menu Overlay */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Site index"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#111111] px-6 py-8 text-[#EAE6DC] sm:px-12"
        >
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between border-b border-white/15 pb-5">
            <span className="font-mono-tech text-xs uppercase tracking-widest text-white/60">
              Aarya Balan — Site Index
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              className="border border-white/25 px-3.5 py-1.5 font-mono-tech text-xs uppercase tracking-wider text-[#EAE6DC] transition-colors hover:border-[#E85D3F] hover:bg-[#E85D3F] hover:text-white"
            >
              Close ✕
            </button>
          </div>

          <nav className="mx-auto my-auto flex w-full max-w-5xl flex-col gap-3 py-6" aria-label="Full screen menu">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className="group flex flex-col justify-between border-b border-white/10 py-3 text-left transition-colors hover:border-white/40 sm:flex-row sm:items-baseline"
              >
                <div className="flex items-baseline gap-4 sm:gap-8">
                  <span className={`font-mono-tech text-sm ${item.color}`}>({item.num})</span>
                  <span className="font-display text-3xl font-extrabold uppercase tracking-tight transition-colors group-hover:text-[#EAE6DC] sm:text-5xl">
                    {item.label}
                  </span>
                </div>
                <span className="mt-1 font-mono-tech text-xs uppercase tracking-wider text-white/50 sm:mt-0">
                  {item.note}
                </span>
              </button>
            ))}
          </nav>

          <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 font-mono-tech text-xs uppercase tracking-wider text-white/60">
            <div className="flex flex-wrap gap-6">
              <a href="https://github.com/AaryaBalan" target="_blank" rel="noreferrer" className="hover:text-[#E85D3F]">
                GitHub ↗
              </a>
              <a href="https://www.linkedin.com/in/aaryabalan/" target="_blank" rel="noreferrer" className="hover:text-[#0D9488]">
                LinkedIn ↗
              </a>
              <a href="https://leetcode.com/u/_aarya_/" target="_blank" rel="noreferrer" className="hover:text-[#D97706]">
                LeetCode ↗
              </a>
              <a href={resume} target="_blank" rel="noreferrer" className="hover:text-[#7C3AED]">
                Resume ↗
              </a>
            </div>
            <span>{EMAIL}</span>
          </div>
        </div>
      )}

      <main className="relative z-10 mx-auto max-w-6xl px-4 pt-24 sm:px-8">
        {/* HERO SECTION */}
        <section id="hero" tabIndex={-1} className="pb-20 pt-6 outline-none sm:pb-28 sm:pt-10">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-grid)] pb-3 font-mono-tech text-[11px] uppercase tracking-widest text-[var(--color-secondary)]">
            <div className="flex items-center gap-2">
              <span className="inline-block h-2 w-2 rounded-full bg-[#16A34A]" aria-hidden="true" />
              <span>Chennai, India · Open to work</span>
            </div>
            <span className="text-[#7C3AED]">Technical Lead @ Asymmetric</span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-3 font-mono-tech text-xs uppercase tracking-widest text-[#E85D3F]">
                Hello, I’m Aarya Balan
              </p>
              <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.95] tracking-tight text-[var(--color-ink)] sm:text-6xl lg:text-7xl">
                Full Stack
                <br />
                <span className="text-[var(--color-accent)]">Developer.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-relaxed opacity-85 sm:text-lg">
                I build websites, mobile apps, and reliable backends. Right now, I’m leading technical projects at{' '}
                <strong className="font-semibold text-[var(--color-ink)]">Asymmetric</strong> and turning ideas into software that is simple and useful.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 bg-[#E85D3F] px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[var(--color-ink)] hover:text-[var(--bg-paper)]"
                >
                  <span>See My Projects</span>
                  <span aria-hidden="true">↓</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 border border-[var(--color-ink)] px-6 py-3.5 font-mono-tech text-xs uppercase tracking-wider text-[var(--color-ink)] transition-colors hover:border-[#0D9488] hover:bg-[#0D9488] hover:text-white"
                >
                  <span>Get in Touch</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={resume}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-2 py-3 font-mono-tech text-xs uppercase tracking-wider text-[var(--color-secondary)] underline underline-offset-4 transition-colors hover:text-[#7C3AED]"
                >
                  <span>Resume</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[var(--color-grid)] pt-6 sm:grid-cols-3">
                <div>
                  <div className="font-display text-2xl font-extrabold text-[#E85D3F]">7+</div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--color-secondary)]">
                    Shipped Projects
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl font-extrabold text-[#0D9488]">Top 30</div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--color-secondary)]">
                    Google AdMob Finalist
                  </div>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <div className="font-display text-2xl font-extrabold text-[#7C3AED]">Since ’23</div>
                  <div className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--color-secondary)]">
                    Building & Leading
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="glass-card relative p-4 sm:p-6">
                <CornerCrosshairs />
                <div className="bg-blueprint-grid relative overflow-hidden rounded-xl border border-[var(--color-grid)] bg-[var(--bg-paper)]">
                  <img
                    src={heroPortrait}
                    alt="Aarya Balan smiling in a striped shirt"
                    fetchPriority="high"
                    className="mx-auto aspect-[4/5] w-full object-cover object-top"
                  />
                </div>
                <div className="mt-3 flex items-center justify-between font-mono-tech text-[11px] uppercase tracking-wider text-[var(--color-secondary)]">
                  <span>Aarya Balan</span>
                  <span className="text-[#0D9488]">Builder & Teammate</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PROJECTS SECTION — CARDS ON TOP WITH SIDE NAV & SIDE-CARD OPACITY, GLOBE BELOW */}
        <section id="projects" tabIndex={-1} className="border-t border-[var(--color-grid)] py-20 outline-none sm:py-24">
          <SectionHeader num="01" label="Projects" title="Things I’ve Built" accentClass="text-[#E85D3F]" />

          <div className="flex flex-col items-center">
            {globeOpen && (
              <div className="animate-card-rise mb-8 w-full">
                <div className="relative flex items-center justify-center gap-2 sm:gap-4">
                  {/* Left Side Navigation Button */}
                  <button
                    type="button"
                    onClick={prevProject}
                    aria-label="Previous project"
                    className="glass-card-strong z-30 flex h-11 w-11 shrink-0 items-center justify-center !rounded-full text-base font-bold text-[var(--color-ink)] transition-transform hover:scale-105 hover:bg-[var(--color-ink)] hover:text-[var(--bg-paper)]"
                  >
                    ←
                  </button>

                  {/* Uniform-Dimension Sliding Card Carousel */}
                  <div className="relative h-[410px] w-full max-w-5xl overflow-hidden">
                    {projects.map((project, idx) => {
                      const total = projects.length
                      let offset = idx - projectIndex
                      if (offset > Math.floor(total / 2)) offset -= total
                      if (offset < -Math.floor(total / 2)) offset += total

                      const isCenter = offset === 0
                      const isSide = Math.abs(offset) === 1
                      const accent = PROJECT_ACCENTS[idx % PROJECT_ACCENTS.length]

                      const translatePercent = offset * 106
                      const scale = isCenter ? 1 : isSide ? 0.92 : 0.82
                      const opacity = isCenter ? 1 : isSide ? 0.35 : 0
                      const zIndex = isCenter ? 20 : isSide ? 10 : 0

                      return (
                        <article
                          key={project.title}
                          onClick={() => {
                            if (offset === -1) prevProject()
                            if (offset === 1) nextProject()
                          }}
                          aria-hidden={!isCenter && !isSide}
                          style={{
                            transform: `translate(-50%, -50%) translateX(${translatePercent}%) scale(${scale})`,
                            opacity,
                            zIndex,
                          }}
                          className={`glass-card-strong absolute top-1/2 left-1/2 flex h-[390px] w-[280px] flex-col justify-between overflow-hidden p-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:w-[390px] sm:p-6 ${
                            isCenter
                              ? `border-2 ${accent.border} cursor-default`
                              : isSide
                                ? 'cursor-pointer hover:opacity-65'
                                : 'pointer-events-none'
                          }`}
                        >
                          <div className={`absolute inset-x-0 top-0 h-1.5 ${accent.bar}`} aria-hidden="true" />

                          <div>
                            <div className="mb-3 flex items-center justify-between gap-2 pt-1">
                              <span className={`font-mono-tech text-[11px] font-bold uppercase ${accent.text}`}>
                                0{idx + 1} / 0{total}
                              </span>
                              {isCenter ? (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation()
                                    setGlobeOpen(false)
                                  }}
                                  className="border border-[var(--color-grid)] bg-[var(--bg-paper-soft)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--bg-paper)]"
                                >
                                  Close ✕
                                </button>
                              ) : (
                                <span className="truncate text-[10px] uppercase tracking-wider text-[var(--color-secondary)]">
                                  {project.subtitle}
                                </span>
                              )}
                            </div>

                            <h3 className="font-display text-2xl font-extrabold text-[var(--color-ink)]">
                              {project.title}
                            </h3>
                            <div className="mt-0.5 truncate font-mono-tech text-[11px] text-[var(--color-secondary)]">
                              {project.subtitle}
                            </div>

                            <p className="mt-3 line-clamp-4 text-xs leading-relaxed text-[var(--color-secondary)] sm:text-sm">
                              {project.description}
                            </p>

                            <div className="mt-4 flex flex-wrap gap-1.5">
                              {project.tags.slice(0, 4).map((tag) => (
                                <span
                                  key={tag}
                                  className="border border-[var(--color-grid)] bg-[var(--bg-paper-soft)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--color-ink)]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-4 border-t border-[var(--color-grid)] pt-3 text-xs uppercase tracking-wider">
                            {project.link && project.link !== '#' && (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noreferrer"
                                tabIndex={isCenter ? 0 : -1}
                                onClick={(e) => e.stopPropagation()}
                                className={`font-bold ${accent.text} hover:underline`}
                              >
                                Live Demo ↗
                              </a>
                            )}
                            {project.github && (
                              <a
                                href={project.github}
                                target="_blank"
                                rel="noreferrer"
                                tabIndex={isCenter ? 0 : -1}
                                onClick={(e) => e.stopPropagation()}
                                className="font-semibold text-[var(--color-ink)] hover:underline"
                              >
                                GitHub ↗
                              </a>
                            )}
                          </div>
                        </article>
                      )
                    })}
                  </div>

                  {/* Right Side Navigation Button */}
                  <button
                    type="button"
                    onClick={nextProject}
                    aria-label="Next project"
                    className="z-30 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-[#E85D3F] text-base font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[var(--color-ink)] hover:text-[var(--bg-paper)]"
                  >
                    →
                  </button>
                </div>
              </div>
            )}

            {/* Globe stays visible below and toggles open/close */}
            <div className={`transition-all duration-500 ease-out ${globeOpen ? 'scale-90' : 'scale-100'}`}>
              <ProjectGlobe
                isOpen={globeOpen}
                onToggle={() => {
                  if (!globeOpen) {
                    setProjectIndex(0)
                    setGlobeOpen(true)
                  } else {
                    setGlobeOpen(false)
                  }
                }}
              />
            </div>
          </div>
        </section>

        {/* ABOUT & HOW I WORK SECTION — SPACIOUS EDITORIAL DOSSIER */}
        <section id="about" tabIndex={-1} className="border-t border-[var(--color-grid)] py-28 outline-none sm:py-36">
          <SectionHeader num="02" label="About" title="A Little About Me" accentClass="text-[#0D9488]" />

          <div className="mt-14 grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Left: Layered Specimen Frame + Quick Dossier */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-sm">
                {/* Offset colored shadow frame */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border-2 border-[#0D9488] bg-[#0D9488]/10"
                />
                <div className="glass-card relative p-6 sm:p-8">
                  <CornerCrosshairs />
                  <div className="mb-4 flex items-center justify-between border-b border-[var(--color-grid)] pb-3 font-mono-tech text-[10px] uppercase tracking-widest text-[var(--color-secondary)]">
                    <span>PROFILE // 02</span>
                    <span className="text-[#0D9488]">● ACTIVE</span>
                  </div>
                  <img
                    src={stickerPortrait}
                    alt="Illustrated portrait of Aarya Balan"
                    className="mx-auto w-full max-w-[260px] object-contain py-2"
                  />
                  <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--color-grid)] pt-4 font-mono-tech text-[11px]">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[var(--color-secondary)]">Base</span>
                      <span className="font-semibold text-[var(--color-ink)]">Chennai, IN</span>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[var(--color-secondary)]">Focus</span>
                      <span className="font-semibold text-[#0D9488]">Built on curiosity</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Spacious Story + 3-Pillar Cards */}
            <div className="lg:col-span-7">
              <div className="border-l-4 border-[#0D9488] pl-6">
                <span className="font-mono-tech text-xs uppercase tracking-widest text-[#0D9488]">
                  Developer, teammate &amp; curious learner
                </span>
                <h3 className="mt-2 font-display text-3xl font-extrabold leading-tight tracking-tight text-[var(--color-ink)] sm:text-5xl">
                  I enjoy building useful software.
                </h3>
              </div>

              <div className="mt-8 space-y-5 text-base leading-loose opacity-90 sm:text-lg">
                <p>
                  I’m Aarya, a full stack developer turning ideas into digital products people actually enjoy using. From the screens you tap to the servers running behind the scenes, I love connecting every piece.
                </p>
                <p className="text-[var(--color-secondary)]">
                  Most days you’ll find me writing React, building clean APIs, mentoring teammates, and learning something new along the way.
                </p>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-3">
                <div className="glass-card border-t-4 border-t-[#0D9488] p-5">
                  <div className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#0D9488]">
                    01 / Full Stack
                  </div>
                  <div className="mt-2 font-display text-base font-bold text-[var(--color-ink)]">
                    UI to database
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-secondary)]">
                    Building both the visual interface and backend logic.
                  </p>
                </div>

                <div className="glass-card border-t-4 border-t-[#D97706] p-5">
                  <div className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#D97706]">
                    02 / Builder
                  </div>
                  <div className="mt-2 font-display text-base font-bold text-[var(--color-ink)]">
                    Idea to launch
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-secondary)]">
                    Taking rough ideas and shipping real, working apps.
                  </p>
                </div>

                <div className="glass-card border-t-4 border-t-[#7C3AED] p-5">
                  <div className="font-mono-tech text-[11px] font-bold uppercase tracking-wider text-[#7C3AED]">
                    03 / Team Lead
                  </div>
                  <div className="mt-2 font-display text-base font-bold text-[var(--color-ink)]">
                    Grow together
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-secondary)]">
                    Mentoring developers and reviewing code at Asymmetric.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-6 font-mono-tech text-xs uppercase tracking-wider">
                <a
                  href="https://github.com/AaryaBalan"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-[#E85D3F] pb-1 font-semibold text-[#E85D3F] transition-colors hover:text-[var(--color-ink)]"
                >
                  View GitHub ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/aaryabalan/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 border-b border-[#0D9488] pb-1 font-semibold text-[#0D9488] transition-colors hover:text-[var(--color-ink)]"
                >
                  Connect on LinkedIn ↗
                </a>
              </div>
            </div>
          </div>

          {/* Spacious Connected 4-Step Pipeline */}
          <div className="glass-card mt-24 p-6 sm:p-10">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--color-grid)] pb-5">
              <div>
                <span className="font-mono-tech text-xs uppercase tracking-widest text-[#0D9488]">
                  How I Work
                </span>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-[var(--color-ink)] sm:text-3xl">
                  Curiosity, made practical.
                </h3>
              </div>
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[var(--color-secondary)]">
                Step 0{selectedStep + 1} of 0{WORK_STEPS.length}
              </span>
            </div>

            {/* Horizontal Connected Step Selector */}
            <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
              {WORK_STEPS.map((item, idx) => {
                const isSelected = selectedStep === idx
                return (
                  <button
                    key={item.title}
                    type="button"
                    onClick={() => setSelectedStep(idx)}
                    aria-pressed={isSelected}
                    className={`group flex flex-col items-start border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--bg-paper)] shadow-md'
                        : 'border-[var(--color-grid)] bg-[var(--bg-paper)] text-[var(--color-ink)] hover:border-[#0D9488]'
                    }`}
                  >
                    <span className={`font-mono-tech text-xs font-bold ${isSelected ? 'text-[#0D9488]' : item.accent}`}>
                      0{idx + 1}
                    </span>
                    <span className="mt-1 font-display text-base font-extrabold">{item.title}</span>
                  </button>
                )
              })}
            </div>

            {/* Spacious Detail Stage with Watermark */}
            <div
              className="glass-card-strong relative overflow-hidden p-7 sm:p-10"
              aria-live="polite"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-3 -bottom-6 font-display text-[7rem] font-extrabold leading-none text-[var(--color-grid)] opacity-35 sm:text-[9rem]"
              >
                0{selectedStep + 1}
              </span>

              <div className="relative z-10 max-w-2xl">
                <div className={`font-mono-tech text-xs font-bold uppercase tracking-widest ${currentStep.accent}`}>
                  Step 0{selectedStep + 1} / {currentStep.title}
                </div>
                <h4 className="mt-3 font-display text-2xl font-extrabold text-[var(--color-ink)] sm:text-3xl">
                  {currentStep.heading}
                </h4>
                <p className="mt-4 text-sm leading-loose text-[var(--color-secondary)] sm:text-base">
                  {currentStep.description}
                </p>

                <div className="mt-8 grid grid-cols-3 gap-4">
                  {currentStep.labels.map((label, i) => (
                    <div key={label} className="border border-[var(--color-grid)] bg-[var(--bg-paper-soft)] p-3.5">
                      <div className={`font-mono-tech text-[10px] font-bold ${currentStep.accent}`}>0{i + 1}</div>
                      <div className="mt-1 text-xs font-semibold text-[var(--color-ink)] sm:text-sm">{label}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--color-grid)] pt-4 font-mono-tech text-xs">
                  <span className="text-[var(--color-secondary)]">✦ {currentStep.note}</span>
                  <button
                    type="button"
                    onClick={() => setSelectedStep((s) => (s + 1) % WORK_STEPS.length)}
                    className={`font-bold uppercase tracking-wider ${currentStep.accent} hover:underline`}
                  >
                    Next Step →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" tabIndex={-1} className="border-t border-[var(--color-grid)] py-20 outline-none sm:py-24">
          <SectionHeader num="03" label="Skills" title="Tools & Technologies" accentClass="text-[#D97706]" />

          <div className="grid gap-6 md:grid-cols-2">
            {skillGroups.map((group, idx) => {
              const accent = SKILL_ACCENTS[idx % SKILL_ACCENTS.length]
              return (
                <div
                  key={group.id}
                  className={`glass-card border-t-4 p-6 ${accent.top} ${
                    idx === skillGroups.length - 1 ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between border-b border-[var(--color-grid)] pb-3">
                    <h3 className="font-display text-lg font-extrabold text-[var(--color-ink)] sm:text-xl">
                      {group.title}
                    </h3>
                    <span className={`border px-2 py-0.5 font-mono-tech text-[11px] font-medium ${accent.badge}`}>
                      {group.skills.length} items
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="inline-flex items-center gap-2 border border-[var(--color-grid)] bg-[var(--bg-paper-soft)] px-3 py-1.5 text-xs font-medium text-[var(--color-ink)] sm:text-sm"
                      >
                        {skill.icon && (
                          <img
                            src={skill.icon}
                            alt=""
                            aria-hidden="true"
                            data-invert={skill.invert ? 'true' : undefined}
                            className={`h-4 w-4 object-contain ${skill.rounded ? 'rounded-sm' : ''}`}
                          />
                        )}
                        <span>{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* EXPERIENCE SECTION — ALTERNATING LEFT & RIGHT TIMELINE WITH OPPOSITE SKILLS */}
        <section id="experience" tabIndex={-1} className="border-t border-[var(--color-grid)] py-24 outline-none sm:py-32">
          <SectionHeader num="04" label="Experience" title="Work & Leadership" accentClass="text-[#7C3AED]" />

          <div className="relative mt-14">
            {/* Center Vertical Spine (desktop) & Left Spine (mobile) */}
            <div
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-4 w-0.5 bg-[var(--color-grid)] md:left-1/2 md:-translate-x-1/2"
            />

            <div className="space-y-12 md:space-y-16">
              {experience.map((item, idx) => {
                const colorClass = EXPERIENCE_ACCENTS[idx % EXPERIENCE_ACCENTS.length]
                const dotBgClass = [
                  'bg-[#E85D3F]',
                  'bg-[#7C3AED]',
                  'bg-[#0D9488]',
                  'bg-[#355CFF]',
                  'bg-[#D97706]',
                ][idx % 5]
                const borderAccentClass = [
                  'border-t-[#E85D3F]',
                  'border-t-[#7C3AED]',
                  'border-t-[#0D9488]',
                  'border-t-[#355CFF]',
                  'border-t-[#D97706]',
                ][idx % 5]
                const isEven = idx % 2 === 0

                const roleCard = (
                  <div className={`glass-card border-t-4 ${borderAccentClass} p-6`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={`font-mono-tech text-xs font-bold uppercase tracking-wider ${colorClass}`}>
                        {item.period}
                      </span>
                      <span className="border border-[var(--color-grid)] bg-[var(--bg-paper)] px-2 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--color-secondary)]">
                        {item.type}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-extrabold text-[var(--color-ink)] sm:text-2xl">
                      {item.role}
                      <span className="block text-sm font-normal text-[var(--color-secondary)] sm:mt-0.5">
                        @ {item.company}
                      </span>
                    </h3>

                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[var(--color-secondary)] sm:text-sm">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2.5">
                          <span aria-hidden="true" className={`mt-0.5 font-mono-tech text-xs font-bold ${colorClass}`}>
                            —
                          </span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )

                const skillsCard = (
                  <div className="glass-card p-5 sm:p-6">
                    <div className="mb-3 flex items-center justify-between border-b border-[var(--color-grid)] pb-2">
                      <span className={`font-mono-tech text-[11px] font-bold uppercase tracking-widest ${colorClass}`}>
                        Skills Learned
                      </span>
                      <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--color-secondary)]">
                        {item.tags.length} skills
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[var(--color-grid)] bg-[var(--bg-paper-soft)] px-2.5 py-1 font-mono-tech text-[11px] font-medium text-[var(--color-ink)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )

                return (
                  <article
                    key={`${item.role}-${item.company}`}
                    className="relative grid items-center gap-6 pl-11 md:grid-cols-12 md:gap-10 md:pl-0"
                  >
                    {/* Timeline Node on Spine */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-6 left-4 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[var(--bg-paper)] shadow ${dotBgClass} md:top-1/2 md:left-1/2 md:-translate-y-1/2`}
                    />

                    {/* Left Side (Role on even rows, Skills on odd rows) */}
                    <div className="md:col-span-5">
                      {isEven ? roleCard : skillsCard}
                    </div>

                    {/* Center Spacer */}
                    <div className="hidden md:col-span-2 md:flex md:justify-center">
                      <span className="border border-[var(--color-grid)] bg-[var(--bg-paper)] px-2.5 py-1 font-mono-tech text-[10px] font-bold uppercase tracking-widest text-[var(--color-secondary)]">
                        0{idx + 1}
                      </span>
                    </div>

                    {/* Right Side (Skills on even rows, Role on odd rows) */}
                    <div className="md:col-span-5">
                      {isEven ? skillsCard : roleCard}
                    </div>
                  </article>
                )
              })}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" tabIndex={-1} className="border-t border-[var(--color-grid)] py-20 outline-none sm:py-28">
          <SectionHeader num="05" label="Contact" title="Let’s Talk" accentClass="text-[#E11D48]" />

          <div className="glass-card relative p-8 sm:p-12">
            <CornerCrosshairs />
            <p className="font-mono-tech text-xs uppercase tracking-widest text-[#E11D48]">
              Have a project or role in mind?
            </p>
            <h3 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[var(--color-ink)] sm:text-5xl">
              Let’s build something <span className="text-[#0D9488]">useful.</span>
            </h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--color-secondary)] sm:text-lg">
              Whether it’s a product, a collaboration, or a team role, I’m always happy to chat.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${EMAIL}`}
                className="inline-flex items-center gap-2 bg-[#E11D48] px-6 py-3.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[var(--color-ink)] hover:text-[var(--bg-paper)]"
              >
                <span>Send an Email</span>
                <span aria-hidden="true">↗</span>
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 border border-[var(--color-ink)] bg-[var(--bg-paper)] px-5 py-3.5 font-mono-tech text-xs uppercase tracking-wider text-[var(--color-ink)] transition-colors hover:border-[#0D9488] hover:text-[#0D9488]"
              >
                <span>{copied ? 'Email Copied ✓' : `Copy ${EMAIL}`}</span>
              </button>
              <span className="sr-only" role="status">
                {copied ? 'Email copied to clipboard' : ''}
              </span>
            </div>
          </div>
        </section>
      </main>

      {/* Minimal Editorial Footer */}
      <footer className="relative z-10 border-t border-[var(--color-grid)] bg-[var(--bg-paper)]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 py-8 font-mono-tech text-xs uppercase tracking-wider text-[var(--color-secondary)] sm:flex-row sm:items-center sm:px-8">
          <div>
            © {new Date().getFullYear()} Aarya Balan · Chennai
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="https://github.com/AaryaBalan" target="_blank" rel="noreferrer" className="hover:text-[#E85D3F]">
              GitHub ↗
            </a>
            <a href="https://www.linkedin.com/in/aaryabalan/" target="_blank" rel="noreferrer" className="hover:text-[#0D9488]">
              LinkedIn ↗
            </a>
            <a href="https://leetcode.com/u/_aarya_/" target="_blank" rel="noreferrer" className="hover:text-[#D97706]">
              LeetCode ↗
            </a>
            <a href="#hero" className="text-[var(--color-ink)] hover:text-[var(--color-accent)]">
              Top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
