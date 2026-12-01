import portrait from '../assets/aarya-bauhaus-cutout.webp'

export default function BauhausHero() {
  return <section id="home" className="bauhaus-hero">
    <div className="hero-introduction">
      <h1>FULL STACK DEVELOPER</h1>
      <div className="hero-summary">
        <p>I’m Aarya Balan, a developer based in Chennai. I build websites and apps, and lead technical projects at Asymmetric.</p>
        <p>From thoughtful interfaces to reliable APIs, I turn ideas into software that’s useful, simple, and built with care.</p>
        <a href="#/contact" className="underlined-link">GET IN TOUCH <span aria-hidden="true">↗</span></a>
      </div>
    </div>
    <div className="portrait-playground">
      <div className="portrait-grid" aria-hidden="true" />
      <img className="bauhaus-portrait" src={portrait} alt="Aarya Balan in a striped shirt, with his hand resting on his hair" fetchPriority="high" />
      <a href="#/skills" className="skill-sticker sticker-round sticker-react"><span className="sticker-symbol" aria-hidden="true">◐◑</span><strong>FRONTEND<br />DEVELOPMENT</strong><small>REACT · NEXT.JS<br />INTERFACES THAT WORK</small></a>
      <a href="#/projects" className="skill-sticker sticker-yellow"><strong>WEB & MOBILE<br /><span className="sticker-pill">APPS</span> THAT WORK ↗</strong></a>
      <a href="#/skills" className="skill-sticker sticker-orange"><span aria-hidden="true">↗</span><strong>BACKEND &<br />API DEVELOPMENT</strong></a>
      <a href="#/about" className="skill-sticker sticker-pink"><strong>CURIOUS MIND.<br />THOUGHTFUL CODE.</strong></a>
      <a href="#/experience" className="skill-sticker sticker-teal"><strong>BUILDING &<br />LEADING TEAMS<br />SINCE ’23 <span aria-hidden="true">✹</span></strong></a>
      <a href="#/projects" className="skill-sticker sticker-round sticker-green"><small>LEARN · BUILD · IMPROVE</small><span className="sticker-code" aria-hidden="true">〈/〉</span><strong>ALWAYS CURIOUS</strong></a>
      <span className="portrait-caption">AARYA BALAN / DEVELOPER & BUILDER</span>
    </div>
    <div className="home-bottom"><span>Thoughtful design. Useful software.</span><a href="#/projects">EXPLORE MY WORK <span aria-hidden="true">↗</span></a></div>
  </section>
}
