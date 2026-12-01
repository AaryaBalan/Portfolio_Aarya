import { useEffect, useRef, useState } from 'react'
import { projects } from '../projects'

const categories = ['All projects', 'Mobile apps', 'Web platforms']
const matches = (project, category) => category === 'All projects' || (category === 'Mobile apps' ? project.tags.includes('React Native') : !project.tags.includes('React Native'))
const colors = ['var(--orange)', 'var(--pink)', 'var(--teal)', 'var(--yellow)', 'var(--green)', 'var(--teal)', 'var(--pink)']
const symbols = ['◉', '☼', 'Z', '〈/〉', '♡', '↗', '≈']

export default function ProjectDeck() {
  const [category, setCategory] = useState('All projects')
  const [selected, setSelected] = useState(0)
  const [direction, setDirection] = useState(1)
  const gesture = useRef(null)
  const transitionTimer = useRef(null)
  const transitioning = useRef(false)
  const [leaving, setLeaving] = useState(false)
  useEffect(() => () => clearTimeout(transitionTimer.current), [])
  const visible = projects.filter(project => matches(project, category))
  const project = visible[selected]
  const originalIndex = projects.indexOf(project)
  const go = next => {
    if (transitioning.current) return
    const nextIndex = (next + visible.length) % visible.length
    if (nextIndex === selected) return
    setDirection(next < selected ? -1 : 1)
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off'
    if (reduceMotion) { setSelected(nextIndex); return }
    transitioning.current = true
    setLeaving(true)
    transitionTimer.current = setTimeout(() => {
      setSelected(nextIndex)
      setLeaving(false)
      transitionTimer.current = setTimeout(() => { transitioning.current = false }, 500)
    }, 180)
  }
  const changeCategory = value => {
    clearTimeout(transitionTimer.current)
    transitioning.current = false
    setLeaving(false)
    setCategory(value)
    setSelected(0)
    setDirection(1)
  }
  const linkLabel = originalIndex === 0 ? 'Watch demo' : [1, 6].includes(originalIndex) ? 'Project details' : 'Open website'

  return <section id="projects" className="section project-deck-page">
    <div className="section-kicker reveal"><span>02 / SELECTED WORK</span><span>SMALL IDEAS. REAL APPLICATIONS.</span></div>
    <div className="section-heading reveal"><h1 className="page-title">BUILT WITH CARE.<br /><span className="gradient-text">MADE TO BE USED.</span></h1><div className="deck-heading-note"><span aria-hidden="true">↔</span><p>A collection of my work.<br />Pick a card. Take a closer look.</p></div></div>
    <div className="deck-toolbar"><div className="filters" aria-label="Filter projects">{categories.map(value => <button key={value} aria-pressed={value === category} className={value === category ? 'selected' : ''} onClick={() => changeCategory(value)}>{value}<span>{String(projects.filter(p => matches(p, value)).length).padStart(2, '0')}</span></button>)}</div><span className="deck-hint">Swipe or use the arrows ↔</span></div>
    <div className="deck-region" role="region" aria-roledescription="carousel" aria-label="Projects" tabIndex={0}
      onKeyDown={event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.target.closest('a,button')) return
        if (event.key === 'ArrowRight') { event.preventDefault(); go(selected + 1) }
        if (event.key === 'ArrowLeft') { event.preventDefault(); go(selected - 1) }
        if (event.key === 'Home') { event.preventDefault(); go(0) }
        if (event.key === 'End') { event.preventDefault(); go(visible.length - 1) }
      }}>
      <div className="deck-stage" style={{ '--card-color': colors[originalIndex], '--entry-direction': direction }}
        onPointerDown={event => {
          if (event.target.closest('a,button') || (event.pointerType === 'mouse' && event.button !== 0)) return
          gesture.current = { x: event.clientX, y: event.clientY }
        }}
        onPointerCancel={() => { gesture.current = null }}
        onPointerLeave={() => { gesture.current = null }}
        onPointerUp={event => {
          if (!gesture.current) return
          const dx = event.clientX - gesture.current.x, dy = event.clientY - gesture.current.y
          gesture.current = null
          if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.2) go(selected + (dx < 0 ? 1 : -1))
        }}>
        <span className="deck-paper deck-paper-back" aria-hidden="true" />
        <span className="deck-paper deck-paper-front" aria-hidden="true" />
        <article className={`deck-card${leaving ? ' deck-card-leaving' : ''}`} key={project.title} role="group" aria-roledescription="slide" aria-label={`${selected + 1} of ${visible.length}: ${project.title}`}>
          <div className="deck-art"><div className="deck-art-top"><span>PROJECT / {String(originalIndex + 1).padStart(2, '0')}</span><span aria-hidden="true">✳</span></div><span className="deck-art-symbol" aria-hidden="true">{symbols[originalIndex]}</span><div className="deck-art-bottom"><span className="deck-category">{project.tags.includes('React Native') ? 'MOBILE APPLICATION' : 'WEB APPLICATION'}</span><h2>{project.title}</h2><span className="deck-art-caption">DESIGNED. DEVELOPED. BUILT.</span></div></div>
          <div className="deck-content"><span className="deck-project-label">A CLOSER LOOK</span><h3>{project.subtitle}</h3><p>{project.description}</p><ul className="deck-tags" aria-label="Project technologies and features">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul><div className="deck-actions"><a className="deck-button" href={project.github} target="_blank" rel="noopener noreferrer">View source <span aria-hidden="true">↗</span></a>{project.link !== '#' && <a className="deck-button deck-button-colored" href={project.link} target="_blank" rel="noopener noreferrer">{linkLabel} <span aria-hidden="true">↗</span></a>}</div></div>
        </article>
      </div>
      <div className="deck-controls"><span className="deck-counter" role="status" aria-live="polite" aria-atomic="true"><strong>{String(selected + 1).padStart(2, '0')}</strong> / {String(visible.length).padStart(2, '0')}<span className="sr-only"> — {project.title}</span></span><div className="deck-progress" aria-hidden="true">{visible.map((p, i) => <span key={p.title} className={i === selected ? 'current' : ''} />)}</div><div className="deck-arrows"><button aria-label="Previous project" onClick={() => go(selected - 1)}>←</button><button aria-label="Next project" onClick={() => go(selected + 1)}>→</button></div></div>
    </div>
    <div className="deck-index"><span className="deck-index-label">JUMP TO A PROJECT</span><div>{visible.map((p, i) => <button key={p.title} aria-pressed={selected === i} className={selected === i ? 'selected' : ''} onClick={() => go(i)}><span>{String(i + 1).padStart(2, '0')}</span>{p.title}<span aria-hidden="true">↗</span></button>)}</div></div>
  </section>
}
