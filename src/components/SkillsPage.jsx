import { skillGroups } from '../skills'
const learning = [
  { date: '2023 – 2024', title: 'Building complete web applications', context: 'Co-Founder & Developer · Asteroid Teams', description: 'Worked across frontend and backend development while learning how to turn a client’s idea into a finished application.', tags: ['Full stack development', 'Product planning', 'Client communication'] },
  { date: 'Sep 2024 – Nov 2025', title: 'Creating responsive interfaces', context: 'Technical Team Member · Asymmetric', description: 'Built features for club platforms and worked with designers and developers on responsive layouts and API integration.', tags: ['JavaScript', 'Tailwind CSS', 'Git', 'Responsive design'] },
  { date: 'Nov – Dec 2025', title: 'Working on production applications', context: 'Full Stack Intern · BonTon Softwares', description: 'Developed React interfaces, integrated APIs, and worked with senior engineers to improve frontend performance.', tags: ['React', 'API integration', 'Performance', 'Team collaboration'] },
  { date: 'Oct 2025 – Present', title: 'Leading development and mentoring', context: 'Technical Lead · Asymmetric', description: 'Applying architecture, code review, and mentoring skills while helping a team deliver event platforms and web applications.', tags: ['React', 'Node.js', 'System architecture', 'Mentoring'] },
]

export default function SkillsPage() {
  return (
    <section id="skills" className="section skills-section">
      <div className="section-kicker reveal"><span>03 / SKILLS</span><span>TECHNOLOGIES I WORK WITH</span></div>
      <div className="section-heading reveal">
        <h1 className="page-title">MY SKILLS.<br /><span className="gradient-text">MY TOOLKIT.</span></h1>
        <p>The technologies I use to build<br />websites, apps, and reliable backends.</p>
      </div>
      <div className="technology-groups">
        {skillGroups.map(group => (
          <article className={`technology-group reveal group-${group.id}`} key={group.title}>
            <div className="technology-heading"><h2>{group.title}</h2><p>{({languages: 'Languages I write code in.', frontend: 'Interfaces for websites and mobile apps.', backend: 'Server logic, APIs, and data storage.', ml: 'Working with data and machine learning.', systems: 'Tools I use to develop and manage software.', leadership: 'How I collaborate, communicate, and support a team.'})[group.id]}</p></div>
            <ul className="technology-list">
              {group.skills.map(({name, icon}) => <li key={name} className={icon ? "has-icon" : "text-skill"}>{icon && <span className="technology-icon"><img src={icon} alt="" width="40" height="40" /></span>}<span>{name}</span></li>)}
            </ul>
          </article>
        ))}
      </div>
      <div className="skills-timeline-heading reveal"><span className="eyebrow">SKILLS IN PRACTICE</span><h2>How my skills have grown</h2><p>A timeline of where I’ve used and developed these skills. Dates refer to my roles, which sometimes overlap.</p></div>
      <ol className="timeline learning-timeline">
        {learning.map((step, i) => <li className="timeline-row reveal" key={step.title}><span className="timeline-date">{step.date}</span><span className="timeline-point" aria-hidden="true">{i + 1}</span><div><span className="company">{step.context}</span><h3>{step.title}</h3><p>{step.description}</p><ul className="timeline-tags">{step.tags.map(tag => <li key={tag}>{tag}</li>)}</ul></div></li>)}
      </ol>
      <a className="button primary" href="#/experience">VIEW MY EXPERIENCE <span aria-hidden="true">↗</span></a>
    </section>
  )
}
