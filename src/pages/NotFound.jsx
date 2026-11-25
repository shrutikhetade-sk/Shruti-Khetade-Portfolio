import { Link } from 'react-router-dom'
import { Art } from '../components/Art'

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="container">
        <Art name="tulip-pink" h={170} className="notfound__flower" />
        <h1 className="section__title">This trail doesn't exist (yet)</h1>
        <p className="section__lede">The page you're looking for wandered off.</p>
        <Link className="btn btn--primary" to="/">Back to the homepage</Link>
      </div>
    </section>
  )
}
