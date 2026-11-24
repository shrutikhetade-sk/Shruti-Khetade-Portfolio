import { Link } from 'react-router-dom'
import Flower from '../components/Flower'

export default function NotFound() {
  return (
    <section className="section notfound">
      <div className="container">
        <Flower size={140} petals={5} outer={['coral']} inner={['yellow']} center="plum" />
        <h1 className="section__title">This trail doesn't exist (yet)</h1>
        <p className="section__lede">The page you're looking for wandered off.</p>
        <Link className="btn btn--primary" to="/">Back to the homepage</Link>
      </div>
    </section>
  )
}
