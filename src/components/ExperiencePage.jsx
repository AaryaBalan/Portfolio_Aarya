import { useState } from 'react'
import { experience } from '../experience'

const stackIcons = {
  'React.js': 'react', 'Node.js': 'nodejs', JavaScript: 'javascript', Python: 'python',
  'Express.js': 'express', PostgreSQL: 'postgresql', 'Tailwind CSS': 'tailwindcss', Git: 'git',
}

export default function ExperiencePage() {
  const [hovered, setHovered] = useState(null)
  const [expanded, setExpanded] = useState(null)
  const active = hovered ?? expanded

  return <section id="experience" className="section experience-page">
    <div className="section-kicker reveal"><span>04 / EXPERIENCE</span><span>WORK, LEADERSHIP, AND LEARNING</span></div>
    <div className="experience-heading reveal">
      <h1 className="page-title">REAL WORK.<br /><span className="gradient-text">MY EXPERIENCE.</span></h1>
      <div className="experience-heading-note"><span aria-hidden="true">↙ ↗</span><p>Different teams.<br />New challenges.<br />More to learn.</p></div>
    </div>
    <p className="experience-intro">Explore a role to see the skills I used alongside it. You can also select “Skills used” to keep the details open.</p>
    <ol className="zigzag-timeline">
      {experience.map((item, index) => {
        const open = active === index
        const number = String(index + 1).padStart(2, '0')
        return <li className={`zigzag-step reveal ${open ? 'is-active' : ''}`} key={item.role}
          onMouseEnter={() => setHovered(index)} onMouseLeave={() => setHovered(null)}
          onKeyDown={event => { if (event.key === 'Escape') { setExpanded(null); setHovered(null) } }}>
          <span className="zigzag-dot" aria-hidden="true">{number}</span>
          <article className="experience-card" aria-labelledby={`role-title-${index}`}>
            <div className="experience-card-top"><span className="experience-date">{item.period}</span><span className="experience-index" aria-hidden="true">{number}</span></div>
            <p className="company">{item.company}</p>
            <h2 id={`role-title-${index}`}>{item.role}</h2>
            <span className="experience-type">{item.type}</span>
            <ul className="experience-description">{item.bullets.slice(0, 3).map(text => <li key={text}>{text}</li>)}</ul>
            <button className="stack-toggle" aria-expanded={open} aria-controls={`role-stack-${index}`}
              onClick={() => { setHovered(null); setExpanded(expanded === index ? null : index) }}>
              <span>Skills used <small>{item.tags.length} skills</small></span><span aria-hidden="true">{open ? '−' : '↗'}</span>
            </button>
          </article>
          <aside id={`role-stack-${index}`} className="opposite-stack" aria-labelledby={`stack-title-${index}`} aria-hidden={!open} inert={!open}>
            <span className="stack-overline">EXPERIENCE {number} / SKILLS</span>
            <h3 id={`stack-title-${index}`}>What I learned<br /><span>& worked with.</span></h3>
            <p className="stack-context">{item.role} · {item.company}</p>
            <ul className="experience-stack-list">{item.tags.map(tag => <li key={tag}>
              {stackIcons[tag] ? <span className="stack-logo"><img src={`/tech/${stackIcons[tag]}.svg`} alt="" width="25" height="25" /></span> : <span className="stack-mark" aria-hidden="true">✦</span>}
              <span>{tag}</span>
            </li>)}</ul>
            <span className="stack-footnote">Built through hands-on experience.</span>
          </aside>
        </li>
      })}
    </ol>
    <div className="experience-next reveal"><span>Always learning. Always building.</span><a className="text-link" href="#/projects">EXPLORE MY PROJECTS ↗</a></div>
  </section>
}
