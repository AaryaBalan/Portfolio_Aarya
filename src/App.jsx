import { useEffect, useRef, useState } from 'react'
import city from './assets/aarya-city.webp'
import portrait from './assets/aarya-portrait.webp'
import SkillsPage from './components/SkillsPage'
import AboutProcess from './components/AboutProcess'
import ExperiencePage from './components/ExperiencePage'
import WalkingScene from './components/WalkingScene'
import resume from './assets/Aarya_resume.pdf'
import { projects } from './projects'

const nav = [['home', 'Home'], ['about', 'About'], ['projects', 'Projects'], ['skills', 'Skills'], ['experience', 'Experience']]
const pageNames = { home: 'Home', about: 'About', projects: 'Projects', skills: 'Skills', experience: 'Experience', contact: 'Contact' }
const readPage = () => {
  const page = window.location.hash.replace(/^#\/?/, '') || 'home'
  return Object.hasOwn(pageNames, page) ? page : 'not-found'
}
const email = 'aaryabalan2006@gmail.com'
const Arrow = () => <span aria-hidden="true">↗</span>

function App() {
  const [menu, setMenu] = useState(false)
  const [active, setActive] = useState(readPage)
  const [filter, setFilter] = useState('All projects')
  const [motion, setMotion] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [copied, setCopied] = useState(false)
  const progress = useRef(null)
  const artwork = useRef(null)
  const timer = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.motion = motion ? 'on' : 'off'
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          // Keep scroll visibility independent of React-managed hover classes.
          entry.target.dataset.revealed = 'true'
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    document.querySelectorAll('.reveal, main > section').forEach(el => observer.observe(el))
    let frame
    const scroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`
        if (artwork.current) artwork.current.style.transform = 'none'
      })
    }
    window.addEventListener('scroll', scroll, { passive: true })
    scroll()
    return () => { observer.disconnect(); window.removeEventListener('scroll', scroll); cancelAnimationFrame(frame) }
  }, [motion, filter, active])
  useEffect(() => () => clearTimeout(timer.current), [])

  useEffect(() => {
    const changePage = () => {
      setActive(readPage())
      setMenu(false)
    }
    window.addEventListener('hashchange', changePage)
    return () => window.removeEventListener('hashchange', changePage)
  }, [])
  useEffect(() => {
    document.title = `${pageNames[active] || 'Page not found'} | Aarya Balan — Full Stack Developer`
    window.scrollTo({ top: 0, behavior: 'instant' })
    document.getElementById('main')?.focus({ preventScroll: true })
  }, [active])
  useEffect(() => {
    const escape = event => { if (event.key === 'Escape') setMenu(false) }
    window.addEventListener('keydown', escape)
    return () => window.removeEventListener('keydown', escape)
  }, [])

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 2500)
    } catch { window.location.href = `mailto:${email}` }
  }
  const visibleProjects = projects.filter(p => filter === 'All projects' || (filter === 'Mobile apps' ? p.tags.includes('React Native') : !p.tags.includes('React Native')))

  return (
    <>
      <a className="skip-link" href="#main" onClick={event => { event.preventDefault(); document.getElementById('main')?.focus() }}>Skip to content</a>
      <div className="reading-progress" ref={progress} />
      <header className="navigation">
        <a className="brand" href="#/home" aria-label="Aarya B home">a<span>★</span>b<span className="brand-dot">.</span></a>
        <nav className={menu ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          {nav.map(([id, label]) => <a key={id} href={`#/${id}`} aria-current={active === id ? 'page' : undefined} className={active === id ? 'active' : ''} onClick={() => setMenu(false)}>{label}</a>)}
        </nav>
        <a className="nav-contact" href="#/contact" aria-current={active === 'contact' ? 'page' : undefined}>Contact <Arrow /></a>
        <button className="menu-toggle" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? '✕' : '☰'}</button>
      </header>
      <main id="main" tabIndex={-1} key={active} className={`page page-${active}`}>
        {active === 'home' && (
        <section id="home" className="hero">
          <div className="hero-art" ref={artwork}><img src={city} alt="Illustrated portrait of Aarya against an orange sunset and palm-lined city" fetchPriority="high" /></div>
          <div className="hero-shade" />
          <div className="hero-topline"><span>FULL STACK DEVELOPMENT & THOUGHTFUL DESIGN</span><span>EST. 2023 <i /> CHENNAI, INDIA</span></div>
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot" /> OPEN TO WORK AND COLLABORATIONS</div>
            <h1><span>AARYA</span><span className="outline-name">BALAN<span className="period">.</span></span></h1>
            <div className="role-line"><span className="line" /> FULL STACK DEVELOPER</div>
            <p>I build websites and apps.<br />From your first idea to a working product.</p>
            <div className="hero-actions"><a className="button primary" href="#/projects">VIEW PROJECTS <Arrow /></a><a className="resume-link" href={resume} target="_blank" rel="noreferrer">Get my résumé <span>↓</span></a></div>
          </div>
          <div className="character-label"><span className="crosshair">＋</span><div>HELLO, I’M<strong>AARYA B.</strong><span>DEVELOPER · BUILDER · PROBLEM SOLVER</span></div></div>
          <div className="hero-bottom"><a href="#/about"><span className="scroll-icon">↓</span> MORE ABOUT ME</a><span className="hero-caption">WEBSITES. APPS. <b>BUILT WITH CARE.</b></span><span className="stars" aria-label="Five star ambition">★★★★★</span></div>
        </section>
        )}
        {active === 'home' && <div className="ticker" aria-hidden="true"><div>{[0, 1].map(i => <span key={i}>BUILD DIFFERENT <b>✦</b> THINK BIGGER <b>✦</b> BUILD USEFUL THINGS <b>✦</b> STAY CURIOUS <b>✦</b> </span>)}</div></div>}
        {active === 'home' && <WalkingScene motion={motion} />}
        {active === 'about' && (
        <section id="about" className="section about-section">
          <div className="section-kicker reveal"><span>01 / ABOUT ME</span><span>DEVELOPER, TEAMMATE, AND CURIOUS LEARNER</span></div>
          <div className="about-grid">
            <div className="character-card reveal"><img src={portrait} alt="Illustrated portrait of Aarya Balan in a striped shirt, with his hand resting on his hair" /><span className="file-label">AARYA BALAN</span><div className="photo-caption"><span>A LITTLE ABOUT ME</span><strong>Built on curiosity.</strong></div></div>
            <div className="about-copy reveal"><h1 className="page-title">I ENJOY BUILDING<br /><span className="gradient-text">USEFUL SOFTWARE.</span></h1><p>I’m Aarya, a full stack developer turning ambitious ideas into useful digital experiences. From the interface you touch to the systems you don’t see, I love connecting every piece.</p><p>My world is React, reliable APIs, thoughtful design, and the occasional late-night debugging session. I build, lead teams, and keep learning along the way.</p><div className="about-facts"><div><strong>Full stack</strong><span>FROM INTERFACE TO DATABASE</span></div><div><strong>Builder mindset</strong><span>FROM FIRST IDEA TO LAUNCH</span></div></div><div className="about-social-links"><a className="text-link" href="https://github.com/AaryaBalan" target="_blank" rel="noreferrer">VIEW MY GITHUB <Arrow /></a><a className="about-linkedin" href="https://www.linkedin.com/in/aaryabalan/" target="_blank" rel="noopener noreferrer"><span className="linkedin-mark" aria-hidden="true">in</span>CONNECT ON LINKEDIN <Arrow /></a></div></div>
          </div>
          <AboutProcess />
        </section>
        )}
        {active === 'projects' && (
        <section id="projects" className="section missions-section">
          <div className="section-kicker reveal"><span>02 / SELECTED WORK</span><span>WEBSITES AND APPS I’VE BUILT</span></div>
          <div className="section-heading reveal"><h1 className="page-title">MY WORK.<br /><span className="gradient-text">MY PROJECTS.</span></h1><p>A selection of apps and websites.<br />See what they do and explore the code.</p></div>
          <div className="filters" aria-label="Filter projects">{['All projects', 'Mobile apps', 'Web platforms'].map(f => <button key={f} aria-pressed={filter === f} className={filter === f ? 'selected' : ''} onClick={() => setFilter(f)}>{f}<span>{f === 'All projects' ? '07' : f === 'Mobile apps' ? '02' : '05'}</span></button>)}</div>
          <div className="project-grid">{visibleProjects.map(p => {
            const index = projects.indexOf(p)
            return <article className={`project-card reveal project-${index}`} key={p.title}>
              <div className="project-art"><span className="mission-tag">PROJECT / 0{index + 1}</span><span className="project-symbol" aria-hidden="true">{['◉', '☼', 'Z', '〈/〉', '♡', '↗', '≈'][index]}</span><div className="project-art-title">{p.title}<span>{['WAKE UP. TOGETHER.', 'A LITTLE MORE PRESENT.', 'WHERE IDEAS COLLIDE.', 'BUILD BEYOND LIMITS.', 'A SPACE TO BE YOU.', 'MAKE ROOM FOR FOCUS.', 'EVERY FEELING MATTERS.'][index]}</span></div><span className="art-corner" aria-hidden="true">↗</span></div>
              <div className="project-info"><span className="project-subtitle">{p.subtitle}</span><h3>{p.title}</h3><p>{p.description}</p><div className="tags">{p.tags.slice(0, 4).map(t => <span key={t}>{t}</span>)}</div><div className="project-links"><a href={p.github} target="_blank" rel="noreferrer">SOURCE CODE <span>↗</span></a>{p.link !== '#' && <a href={p.link} target="_blank" rel="noreferrer">{index === 0 ? 'WATCH DEMO' : [1, 6].includes(index) ? 'PROJECT DETAILS' : 'LIVE PROJECT'} <Arrow /></a>}</div></div>
            </article>
          })}</div>
        </section>
        )}
        {active === 'skills' && (
        <SkillsPage />
        )}
        {active === 'experience' && <ExperiencePage />}
        {active === 'contact' && (
        <section id="contact" className="section contact-section">
          <div className="section-kicker reveal"><span>05 / CONTACT</span><span><span className="live-dot" /> OPEN TO OPPORTUNITIES</span></div>
          <div className="contact-content reveal"><span className="contact-intro">HAVE A PROJECT OR ROLE IN MIND?</span><h1 className="page-title">LET’S BUILD<br /><span className="gradient-text">SOMETHING USEFUL.</span></h1><p>A product, a collaboration, or your next team member.<br />Every great thing starts with a conversation.</p><a className="button primary" href={`mailto:${email}`}>START A CONVERSATION <Arrow /></a><div className="email-row"><a href={`mailto:${email}`}>{email}</a><button onClick={copyEmail} aria-label="Copy email address">{copied ? 'Copied ✓' : 'Copy ↗'}</button><span className="sr-only" role="status">{copied ? 'Email copied to clipboard' : ''}</span></div></div>
        </section>
        )}
        {active === 'not-found' && <section className="section"><h1 className="page-title">Page not found</h1><p>This page does not exist.</p><a className="button primary" href="#/home">Back to home <Arrow /></a></section>}
      </main>
      <footer><a className="brand" href="#/home">a<span>★</span>b.</a><span>© {new Date().getFullYear()} AARYA BALAN. BUILT WITH INTENT.</span><div><a href="https://github.com/AaryaBalan" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://www.linkedin.com/in/aaryabalan/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://leetcode.com/u/_aarya_/" target="_blank" rel="noreferrer">LeetCode ↗</a></div><button className="motion-button" aria-pressed={!motion} onClick={() => setMotion(!motion)}>MOTION {motion ? 'ON ◉' : 'OFF ○'}</button></footer>
    </>
  )
}
export default App
