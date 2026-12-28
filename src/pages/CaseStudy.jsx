import { Link, useParams } from 'react-router-dom'
import Stamp from '../components/Stamp'
import ProjectIcon from '../components/ProjectIcon'
import Reveal from '../components/Reveal'
import NotFound from './NotFound'
import CaseBlocks from '../components/CaseBlocks'
import { caseStudySections, getProject, projects } from '../data/projects'

export default function CaseStudy() {
  const { slug } = useParams()
  const p = getProject(slug)
  if (!p) return <NotFound />

  const i = projects.indexOf(p)
  const prev = projects[(i - 1 + projects.length) % projects.length]
  const next = projects[(i + 1) % projects.length]
  const sections = p.sections || caseStudySections
  const meta = [
    ['Role', p.role],
    ['Team', p.team],
    ['Timeline', p.timeline],
    ['Focus', p.tags.join(', ')],
  ].filter(([, v]) => v)

  return (
    <article className={`cs cs--${p.color}`}>
      <header className="cs__hero">
        <div className="container cs__hero-inner">
          <div>
            <Link to="/#work" className="back-link">← All case studies</Link>
            <p className="eyebrow">
              <ProjectIcon name={p.icon} size={18} /> {p.kind}
              {p.status === 'in-progress' && <span className="badge">In progress</span>}
              {p.nda && <span className="badge badge--nda">NDA</span>}
            </p>
            <h1 className="cs__title">{p.title}</h1>
            <p className="cs__summary">{p.summary}</p>
            {p.nda && (
              <p className="nda-note">
                This work is under a non-disclosure agreement. Client names and data are left out,
                and only screens cleared for sharing are shown. I'm happy to walk through the process
                in an interview.
              </p>
            )}
            {p.link && (
              <a className="btn btn--ghost" href={p.link} target="_blank" rel="noreferrer">Visit live site ↗</a>
            )}
          </div>
          <Stamp name={p.short} date={p.stampDate} icon={p.icon} color={p.color} size={220} />
        </div>
        <dl className="container cs__meta">
          {meta.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
      </header>

      <div className="container cs__layout">
        <nav className="cs__toc" aria-label="On this page">
          <p className="cs__toc-title">Trail map</p>
          <ol>
            {sections.map((s) => (
              <li key={s.id}><a href={`#${s.id}`}>{s.label}</a></li>
            ))}
          </ol>
        </nav>
        <div className="cs__content">
          {sections.map((s, n) => (
            <Reveal as="section" id={s.id} key={s.id} className="cs__section" aria-labelledby={`${s.id}-h`}>
              <p className="cs__step">Stop {n + 1}</p>
              <h2 id={`${s.id}-h`}>{s.label}</h2>
              {s.blocks ? <CaseBlocks blocks={s.blocks} /> : (<>
              <div className="placeholder">
                <p><strong>Content coming soon.</strong> {s.prompt}</p>
              </div>
              <div className={`placeholder placeholder--image ${p.nda ? 'placeholder--nda' : ''}`} role="img" aria-label={p.nda ? 'Blurred visual, under NDA' : 'Image placeholder'}>
                <span>{p.nda ? 'Visual blurred · NDA' : 'Visual placeholder'}</span>
              </div>
              </>)}
            </Reveal>
          ))}
        </div>
      </div>

      <nav className="container cs__pager" aria-label="More case studies">
        <Link to={`/work/${prev.slug}`} className="cs__pager-link">
          <span className="muted">← Previous</span>
          <span>{prev.title}</span>
        </Link>
        <Link to={`/work/${next.slug}`} className="cs__pager-link cs__pager-link--next">
          <span className="muted">Next →</span>
          <span>{next.title}</span>
        </Link>
      </nav>
    </article>
  )
}
