import { Link } from 'react-router-dom'
import { Dabs, GardenBorder, PaintedFlower, PortraitFlower } from '../components/Painted'
import Stamp from '../components/Stamp'
import ProjectIcon from '../components/ProjectIcon'
import Reveal from '../components/Reveal'
import { projects } from '../data/projects'
import { contact, education, experience, skills, teaching } from '../data/resume'
import { site } from '../data/site'
import { trackEvent } from '../analytics'

function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-name">
      {/* scattered painted blooms and paint dabs, like the mug */}
      <PaintedFlower className="hero__deco hero__deco--1" size={110} paint="plum" seed={5} rotate={-20} />
      <PaintedFlower className="hero__deco hero__deco--2" size={80} paint="coral" seed={8} rotate={30} />
      <PaintedFlower className="hero__deco hero__deco--3" size={70} paint="sky" petals={4} seed={12} />
      <Dabs
        className="hero__dabs"
        items={[
          [2, 3, 30, '#C987B9', 'dab'], [44, 3, 18, '#DBD56E', 'dot'], [64, 9, 26, '#EE6352', 'dab'],
          [66, 15, 20, '#D24E3F', 'dab'], [92, 38, 20, '#EE6352', 'dot'], [74, 56, 32, '#F7A76A', 'dab'],
          [66, 50, 20, '#DBD56E', 'dot'], [84, 4, 18, '#DBD56E', 'dot'], [86, 62, 28, '#9C528B', 'dab'],
        ]}
      />
      <GardenBorder className="hero__garden" variant={1} />

      <div className="hero__inner">
        <h1 id="hero-name" className="hero__name">
          <span className="hero__first">{site.firstName}</span>
          <span className="hero__flower">
            <PortraitFlower
              size={340}
              photo={site.photo}
              initials="SK"
              label={site.photo ? 'Headshot of Shruti Khetade' : undefined}
            />
          </span>
          <span className="hero__last">{site.lastName}</span>
        </h1>
        <div className="hero__copy">
          <p className="hero__headline">{site.headline}</p>
          <p className="hero__intro">{site.intro}</p>
          <p className="pill pill--green">
            <span className="pill__dot" aria-hidden="true" /> {site.availability}
          </p>
          <div className="hero__ctas">
            <Link to="/#work" className="btn btn--primary">See my work ↓</Link>
            <Link to="/parks" className="btn btn--ghost">Explore in Park Mode ⛰</Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ p, index }) {
  return (
    <Reveal as="li" className={`project project--${p.color}`}>
      <Link to={`/work/${p.slug}`} className="project__link">
        <div className="project__art">
          <span className="project__num" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <Stamp name={p.short} date={p.stampDate} icon={p.icon} color={p.color} size={168} tilt={index % 2 ? 8 : -8} />
        </div>
        <div className="project__body">
          <p className="project__kind">
            <ProjectIcon name={p.icon} size={18} /> {p.kind}
            {p.status === 'in-progress' && <span className="badge">In progress</span>}
            {p.nda && <span className="badge badge--nda">NDA</span>}
          </p>
          <h3 className="project__title">{p.title}</h3>
          <p className="project__summary">{p.summary}</p>
          <ul className="tags" aria-label="Skills used">
            {p.tags.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <span className="project__more">
            Read case study <span aria-hidden="true">→</span>
          </span>
        </div>
      </Link>
    </Reveal>
  )
}

function Work() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Selected work</p>
          <h2 id="work-title" className="section__title">Case studies</h2>
          <p className="section__lede">
            Research, design and front-end work — from a natural history museum to cybersecurity
            dashboards. Prefer to explore? Each one is also a park in <Link to="/parks">Park Mode</Link>.
          </p>
        </Reveal>
        <ol className="projects">
          {projects.map((p, i) => <ProjectCard key={p.slug} p={p} index={i} />)}
        </ol>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" className="section section--tint" aria-labelledby="about-title">
      <div className="container about">
        <Reveal className="about__art" aria-hidden="true">
          <PaintedFlower size={240} paint="sunset" seed={21} rotate={10} />
          <PaintedFlower className="about__small" size={120} paint="plum" seed={22} rotate={-25} />
        </Reveal>
        <Reveal className="about__text" delay={100}>
          <p className="eyebrow">About me</p>
          <h2 id="about-title" className="section__title">I speak engineer, designer, and client.</h2>
          <p>
            I'm Shruti — a UX designer and researcher finishing my M.S. in Human-Computer Interaction
            at the University of Maryland. Before grad school I spent four years as a front-end
            developer at Capgemini and Arcon Techsolutions, building dashboards for manufacturing and
            cybersecurity teams.
          </p>
          <p>
            Somewhere between shipping UI and sitting in on user calls, I realized the part I loved
            most was figuring out <em>why</em> people got stuck. Now I combine research, design and
            code — running interviews and usability tests, then building what we learn.
          </p>
          <p className="draft-note">✎ Draft — we'll refine this together.</p>
        </Reveal>
      </div>
    </section>
  )
}

function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="exp-title">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Experience</p>
          <h2 id="exp-title" className="section__title">Where I've worked</h2>
        </Reveal>
        <ol className="timeline">
          {experience.map((e, i) => (
            <Reveal as="li" key={e.org} className="timeline__item" delay={i * 60}>
              <div className="timeline__meta">
                <p className="timeline__dates">{e.dates}</p>
              </div>
              <div className="timeline__body">
                <h3>{e.role}</h3>
                <p className="timeline__org">{e.org}</p>
                <ul>{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
              </div>
            </Reveal>
          ))}
        </ol>

        <div className="exp-extra">
          <Reveal className="card">
            <h3 className="card__title">Teaching</h3>
            <ul className="plain-list">
              {teaching.map((t) => (
                <li key={t.org}><strong>{t.role}</strong> · {t.org} <span className="muted">· {t.dates}</span></li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="card" delay={80}>
            <h3 className="card__title">Education</h3>
            <ul className="plain-list">
              {education.map((ed) => (
                <li key={ed.school}><strong>{ed.degree}</strong> · {ed.school} <span className="muted">· {ed.dates} · {ed.note}</span></li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" className="section section--tint" aria-labelledby="skills-title">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Toolkit</p>
          <h2 id="skills-title" className="section__title">Skills</h2>
        </Reveal>
        <div className="skills">
          {skills.map((s, i) => (
            <Reveal key={s.group} className={`skills__group skills__group--${s.color}`} delay={i * 60}>
              <h3>{s.group}</h3>
              <ul className="chips">{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">

      <Reveal className="container contact__inner">
        <p className="eyebrow">Contact</p>
        <h2 id="contact-title" className="section__title">Let's grow something together.</h2>
        <p className="section__lede">I'm looking for full-time UX roles starting June 2027. I'd love to hear from you.</p>
        <a className="contact__email" href={`mailto:${contact.email}`}>{contact.email}</a>
        <div className="hero__ctas">
          <a className="btn btn--primary" href={contact.resume} target="_blank" rel="noreferrer" onClick={() => trackEvent('resume-download')}>Download resume</a>
          <a className="btn btn--ghost" href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a className="btn btn--ghost" href={contact.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </Reveal>
      <GardenBorder className="contact__garden" variant={2} />
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Experience />
      <Skills />
      <Contact />
    </>
  )
}
