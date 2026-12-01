import { useState } from 'react'

const steps = [
  { title: 'Understand', heading: 'Start with the right question.', description: 'Who is this for? What should it help them do? I turn those answers into a clear plan before writing code.', note: 'Good software starts with listening.', labels: ['People', 'Problem', 'A clear plan'], symbol: '?' },
  { title: 'Design', heading: 'Make the useful feel simple.', description: 'I map out the experience, arrange the important information, and make sure the interface works on different screen sizes.', note: 'Every detail should have a purpose.', labels: ['Sketch', 'Structure', 'An easy-to-use interface'], symbol: '✳' },
  { title: 'Build', heading: 'Connect every piece.', description: 'I bring the interface, APIs, and database together. I care about code that is understandable and easy to improve.', note: 'Small pieces. One complete experience.', labels: ['Interface', 'API', 'Database'], symbol: '{ }' },
  { title: 'Improve', heading: 'Keep making it better.', description: 'I check how things work, fix rough edges, and listen to feedback. A finished version is a chance to learn what comes next.', note: 'Stay curious. Keep improving.', labels: ['Test', 'Listen', 'Refine'], symbol: '↗' },
]

export default function AboutProcess() {
  const [selected, setSelected] = useState(0)
  const step = steps[selected]
  return <div className="about-process reveal">
    <div className="process-heading"><div><span className="process-eyebrow">BEHIND THE WORK</span><h2>Curiosity.<br /><span className="gradient-text">Made practical.</span></h2></div><span className="process-sticker">IDEAS → REAL THINGS</span></div>
    <div className="process-workspace">
      <div className="process-controls"><p>HOW I WORK <span>Choose a step ↓</span></p>{steps.map((item, index) => <button key={item.title} className={selected === index ? 'selected' : ''} aria-pressed={selected === index} aria-controls="process-detail" onClick={() => setSelected(index)}><span>0{index + 1}</span><strong>{item.title}</strong><span aria-hidden="true">↗</span></button>)}</div>
      <div className="process-sheet" id="process-detail" aria-live="polite" aria-atomic="true">
        <div className="process-detail" key={selected}>
          <div className="process-sheet-top"><span>AARYA’S APPROACH / 0{selected + 1}</span><span aria-hidden="true">＋</span></div>
          <span className="process-watermark" aria-hidden="true">{step.symbol}</span>
          <h3>{step.heading}</h3><p>{step.description}</p>
          <div className="process-diagram" aria-label={step.labels.join(' to ')}>{step.labels.map((label, index) => <div key={label}><span className="process-node">0{index + 1}</span><span>{label}</span></div>)}</div>
          <div className="process-note"><span aria-hidden="true">✦</span>{step.note}</div>
        </div>
      </div>
    </div>
    <div className="process-bottom"><span>Have an idea you want to bring to life?</span><a href="#/contact">LET’S TALK <span aria-hidden="true">↗</span></a></div>
  </div>
}
