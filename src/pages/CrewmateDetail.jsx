import { useEffect, useState } from 'react'
import { Link, useLocation, useParams } from 'react-router-dom'
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient.js'

function CrewmateDetail() {
  const { id } = useParams()
  const location = useLocation()
  const [crewmate, setCrewmate] = useState(null)
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    async function fetchCrewmate() {
      if (!supabase) return

      const { data, error } = await supabase
        .from('crewmates')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        setErrorMessage(error.message)
      } else {
        setCrewmate(data)
      }
      setIsLoading(false)
    }

    fetchCrewmate()
  }, [id])

  return (
    <>
      <p className="eyebrow">Crewmate file</p>
      <h1>Crewmate profile</h1>
      {location.state?.message && <p className="success-message">{location.state.message}</p>}
      {!isSupabaseConfigured && <p className="setup-notice">Connect Supabase to load this crewmate profile.</p>}
      {isLoading && <p>Loading crewmate...</p>}
      {errorMessage && <p className="error-message" role="alert">{errorMessage}</p>}
      {crewmate && (
        <article className="panel detail-panel">
          <p className="eyebrow">{crewmate.role}</p>
          <h2>{crewmate.name}</h2>
          <dl>
            <dt>Experience</dt>
            <dd>{crewmate.experience}</dd>
            <dt>Mission</dt>
            <dd>{crewmate.mission || 'No mission assigned.'}</dd>
            <dt>Recruited</dt>
            <dd>{new Date(crewmate.created_at).toLocaleString()}</dd>
          </dl>
          <div className="actions">
            <Link className="button" to={`/crewmates/${crewmate.id}/edit`}>Edit crewmate</Link>
            <Link className="button secondary" to="/crewmates">Back to gallery</Link>
          </div>
        </article>
      )}
    </>
  )
}

export default CrewmateDetail
