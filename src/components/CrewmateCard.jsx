import { Link } from 'react-router-dom'

function CrewmateCard({ crewmate }) {
  return (
    <article className="crewmate-card">
      <p className="eyebrow">{crewmate.specialty}</p>
      <h2>{crewmate.name}</h2>
      <p>Clearance: {crewmate.clearance_level}</p>
      <Link to={`/crewmates/${crewmate.id}`}>View profile</Link>
    </article>
  )
}

export default CrewmateCard
