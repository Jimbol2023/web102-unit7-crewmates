import { Link } from 'react-router-dom'

function CrewmateCard({ crewmate }) {
  return (
    <article className="crewmate-card">
      <p className="eyebrow">{crewmate.role}</p>
      <h2>{crewmate.name}</h2>
      <p>Experience: {crewmate.experience}</p>
      {crewmate.mission && <p className="muted">{crewmate.mission}</p>}
      <Link to={`/crewmates/${crewmate.id}`}>View profile</Link>
    </article>
  )
}

export default CrewmateCard
