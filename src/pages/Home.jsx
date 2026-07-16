import { Link } from 'react-router-dom'

function Home() {
  return (
    <>
      <p className="eyebrow">WEB102 · Unit 7</p>
      <h1>Cyber Defense Crewmates</h1>
      <p>Assemble a specialist crew ready to defend critical systems from digital threats.</p>

      <section className="hero-panel">
        <h2>Build your defense team</h2>
        <p>Recruit crewmates by codename, specialty, clearance level, and mission profile.</p>
        <div className="actions">
          <Link className="button" to="/create">Recruit a crewmate</Link>
          <Link className="button secondary" to="/crewmates">View the crew</Link>
        </div>
      </section>
    </>
  )
}

export default Home
