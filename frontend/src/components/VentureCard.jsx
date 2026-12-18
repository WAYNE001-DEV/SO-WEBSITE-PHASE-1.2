import { Link } from 'react-router-dom';

export default function VentureCard({ venture }) {
  return (
    <Link to={`/ventures/${venture.slug}`} className="card">
      <div className="icon" aria-hidden="true">{venture.name.replace('SO ', '')[0]}</div>
      <span className="badge">{venture.status}</span>
      <h3>{venture.name}</h3>
      <p>{venture.tagline}</p>
      <span className="more">Explore →</span>
    </Link>
  );
}
