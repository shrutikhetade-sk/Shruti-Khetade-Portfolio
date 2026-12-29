import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Art, GardenBorder, HeroScatter, NameBouquet, PortraitFlower } from '../components/Art'
import Stamp from '../components/Stamp'
import ProjectIcon from '../components/ProjectIcon'
import Reveal from '../components/Reveal'
import { projects } from '../data/projects'
import { contact, education, experience, skills, teaching } from '../data/resume'
import { site } from '../data/site'
import HandName, { WRITE_END } from '../components/HandName'
import GrowGarden, { BloomBed, GrowModal } from '../components/GrowGarden'
import { trackEvent } from '../analytics'

// The name "writes itself" only when someone lands on the homepage straight from a link
// (or reloads it) — not when they come back to it by clicking the name in the header.
let nameWritten = typeof window !== 'undefined' && window.location.pathname.replace(import.meta.env.BASE_URL, '/') !== '/'

function Hero() {
  const heroRef = useRef(null)
  const [write] = useState(() => !nameWritten && !(typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches))
  useEffect(() => { nameWritten = true }, [])
  const after = write ? Math.round(WRITE_END * 1000) : 0 // stickers bloom once the name is written
  const [isPhone, setIsPhone] = useState(() => typeof matchMedia !== 'undefined' && matchMedia('(max-width: 700px)').matches)
  useEffect(() => {
    const mq = matchMedia('(max-width: 700px)')
    const on = () => setIsPhone(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return (
    <section className="hero" aria-labelledby="hero-name" ref={heroRef}>
      <HeroScatter heroRef={heroRef} delay={after} />
      <div className="hero__inner">
        <div className="hero__top">
          <div className="hero__name-wrap">
            <h1 id="hero-name" className="hero__name">
              <span className="sr-only">{site.name}</span>
              <HandName write={write} />
            </h1>
            <NameBouquet delay={after} />
          </div>
          <div className="hero__flower">
            <PortraitFlower
              photo={site.photo}
              initials="SK"
              label={site.photo ? 'Headshot of Shruti Khetade' : undefined}
            />
          </div>
          <div className="hero__copy">
            <p className="hero__headline">{site.headline}</p>
            <p className="hero__intro">{site.intro}</p>
            <div className="hero__ctas">
              <Link to="/#work" className="btn btn--primary">See my work ↓</Link>
              {site.parkModeLive && <Link to="/parks" className="btn btn--ghost">Explore in Park Mode ⛰</Link>}
              <p className="pill pill--green">
                <span className="pill__dot" aria-hidden="true" />
                <span className="pill__long">{site.availability}</span>
                <span className="pill__short" aria-hidden="true">{site.availabilityShort}</span>
              </p>
            </div>
          </div>
        </div>
        {/* the garden: left part already in full bloom; right part is for visitors to water */}
        {/* one continuous garden. Desktop/tablet: full-bloom flowers on the left, small buds to water on the
            right. Phones: the full garden, with the watering game opened from a button. */}
        {isPhone && <GrowModal />}
        <div className="hero__garden">
          <BloomBed bloomUntil={isPhone ? 1 : 0.585} />
          {!isPhone && <div className="hero__grow"><GrowGarden bare /></div>}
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
            dashboards.{site.parkModeLive && <> Prefer to explore? Each one is also a park in <Link to="/parks">Park Mode</Link>.</>}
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
          <Art name="orange-4" w={240} className="about__big" />
          <Art name="magenta-star" w={130} className="about__small" />
          <Art name="petal-pink-2" w={40} className="about__petal" />
        </Reveal>
        <Reveal className="about__text" delay={100}>
          <p className="eyebrow">About me</p>
          <h2 id="about-title" className="section__title">I painted every flower on this page.</h2>
          <p>
            Go ahead and water the garden, it grows. I like building things people want to poke at,
            and also things that just work when someone is busy, tired or in a hurry.
          </p>
          <p>
            I'm Shruti, a UX designer and researcher finishing my M.S. in Human-Computer Interaction
            at the University of Maryland. I spent four years writing front-end code, and somewhere
            between shipping UI and sitting in on user calls, I realized the part I loved most was
            figuring out <em>why</em> people got stuck. Most of the time the problem wasn't in the
            code, it was in what nobody had asked the users. So now I ask, through interviews,
            usability tests and sitting with people while they work, and then I design the fix and
            build it myself.
          </p>
          <p>I'm looking for full-time UX design, research and engineering roles from June 2027.</p>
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
