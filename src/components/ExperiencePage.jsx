import { useState } from 'react'
import { experience } from '../experience'

export default function ExperiencePage() {
  const [hovered, setHovered] = useState(null)
  const [expanded, setExpanded] = useState(null)
  return <section id="experience" className="section experience-page">
    <div className="section-kicker reveal"><span>04 / EXPERIENCE</span><span>WORK, LEADERSHIP, AND LEARNING</span></div>
    <h1 className="page-title reveal">MY EXPERIENCE.<br /><span className="gradient-text">STEP BY STEP.</span></h1>
    <p className="experience-intro">Hover over a role or select “Skills used” to see the technologies and skills I developed there.</p>
    <ol className="zigzag-timeline">
      {experience.map((item, index) => {
        const open = hovered === index || expanded === index
        return <li className="zigzag-step reveal" key={item.role} onMouseEnter={() => setHovered(index)} onMouseLeave={() => setHovered(null)} onFocus={() => setHovered(index)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setHovered(null) }}>
          <span className="zigzag-dot" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <div className="experience-card">
            <div className="experience-meta"><span>{item.period}</span><span>{item.type}</span></div>
            <p className="company">{item.company}</p><h2>{item.role}</h2>
            <ul className="experience-description">{item.bullets.slice(0, 3).map(text => <li key={text}>{text}</li>)}</ul>
            <button className="stack-toggle" aria-expanded={open} aria-controls={`role-stack-${index}`} onClick={() => { setHovered(null); setExpanded(expanded === index ? null : index) }}>Skills used <span aria-hidden="true">{open ? '−' : '+'}</span></button>
            <div id={`role-stack-${index}`} className="role-stack" hidden={!open}><p>What I worked with and learned</p><ul>{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div>
          </div>
        </li>
      })}
    </ol>
  </section>
}
