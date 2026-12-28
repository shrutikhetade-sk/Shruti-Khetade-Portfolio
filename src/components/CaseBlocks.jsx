import { useState } from 'react'

const base = import.meta.env.BASE_URL

function Img({ src, alt, caption, narrow }) {
  const [missing, setMissing] = useState(false)
  return (
    <figure className={narrow ? 'cb-figure cb-figure--narrow' : 'cb-figure'}>
      {missing ? (
        <div className="placeholder placeholder--image" role="img" aria-label={alt}>
          <span>Image to add: public/{src}</span>
        </div>
      ) : (
        <img src={base + src} alt={alt} loading="lazy" onError={() => setMissing(true)} />
      )}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  )
}

export default function CaseBlocks({ blocks }) {
  return blocks.map((b, i) => {
    switch (b.type) {
      case 'lead': return <p key={i} className="cb-lead">{b.text}</p>
      case 'p': return (
        <p key={i} className="cb-p">
          {b.text}
          {b.link && (<>{' '}<a href={b.link.href} target="_blank" rel="noopener noreferrer">{b.link.label}</a>{b.after || ''}</>)}
        </p>)
      case 'h3': return <h3 key={i} className="cb-h3">{b.text}</h3>
      case 'list': return <ul key={i} className="cb-list">{b.items.map((t) => <li key={t}>{t}</li>)}</ul>
      case 'stats': return (
        <dl key={i} className="cb-stats">
          {b.items.map((s) => <div key={s.label}><dt>{s.value}</dt><dd>{s.label}</dd></div>)}
        </dl>)
      case 'questions': return (
        <div key={i} className="cb-questions">
          <p className="cb-questions__title">{b.title}</p>
          <ol>{b.items.map((q) => <li key={q}>{q}</li>)}</ol>
        </div>)
      case 'steps': return (
        <ol key={i} className="cb-steps">
          {b.items.map((s) => <li key={s.title}><strong>{s.title}</strong><span>{s.text}</span></li>)}
        </ol>)
      case 'cards': return (
        <div key={i} className="cb-cards">
          {b.items.map((c) => <div key={c.title} className="cb-card"><h4>{c.title}</h4><p>{c.text}</p></div>)}
        </div>)
      case 'figure': return <Img key={i} {...b} />
      case 'gallery': return <div key={i} className={b.items.length === 4 ? 'cb-gallery cb-gallery--4' : 'cb-gallery'}>{b.items.map((g) => <Img key={g.src} {...g} />)}</div>
      default: return null
    }
  })
}
