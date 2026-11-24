import { Link } from 'react-router-dom'
import { PaintedFlower } from '../components/Painted'

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="container">
        <PaintedFlower className="notfound__flower" size={140} paint="plum" seed={41} />
        <h1 className="section__title">This trail doesn't exist (yet)</h1>
        <p className="section__lede">The page you're looking for wandered off.</p>
        <Link className="btn btn--primary" to="/">Back to the homepage</Link>
      </div>
    </section>
  )
}
