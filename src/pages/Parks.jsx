import { Link } from 'react-router-dom'
import Stamp from '../components/Stamp'
import Flower from '../components/Flower'
import { projects } from '../data/projects'

// Placeholder for the 3D gamified "Park Mode". The passport preview shows the
// stamps visitors will collect (one per trail + one per park).
export default function Parks() {
  return (
    <section className="section parks">
      <div className="container">
        <Flower className="parks__flower" size={120} petals={8} outer={['green', 'sky']} inner={['yellow']} center="coral" />
        <p className="eyebrow">Park Mode · Coming soon</p>
        <h1 className="section__title">Explore my work as national parks</h1>
        <p className="section__lede">
          Soon you'll be able to walk each case study as a trail, discover the research and design
          along the way, and collect a stamp for your passport at the end of every trail and park.
          For now, here's a peek at the passport.
        </p>

        <div className="passport" aria-label="Passport preview">
          <div className="passport__head">
            <p className="passport__label">Visitor passport</p>
            <p className="muted">0 of {projects.length} parks visited</p>
          </div>
          <ul className="passport__grid">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <Stamp name={p.short} date={p.stampDate} icon={p.icon} color={p.color} size={130} tilt={(i % 3 - 1) * 7} faded />
              </li>
            ))}
          </ul>
        </div>

        <div className="hero__ctas">
          <Link to="/#work" className="btn btn--primary">Read the case studies instead</Link>
        </div>
      </div>
    </section>
  )
}
