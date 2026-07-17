import { useCallback, useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import CrewmateCard from '../components/CrewmateCard.jsx'
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient.js'

function CrewmateGallery() {
  const location = useLocation()
  const [crewmates, setCrewmates] = useState([])
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured)
  const [errorMessage, setErrorMessage] = useState('')

  const fetchCrewmates = useCallback(async () => {
    if (!supabase) return

    setIsLoading(true)
    setErrorMessage('')

    const { data, error } = await supabase
      .from('crewmates')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setErrorMessage(error.message)
      setCrewmates([])
    } else {
      setCrewmates(data)
    }

    setIsLoading(false)
  }, [])

  useEffect(() => {
    fetchCrewmates()
  }, [fetchCrewmates])

  return (
    <>
      <p className="eyebrow">Active roster</p>
      <h1>Your crewmates</h1>
      {location.state?.message && <p className="success-message">{location.state.message}</p>}
      {!isSupabaseConfigured && <p className="setup-notice">Connect Supabase to load the crewmate roster. No fake local data is being used.</p>}
      {isLoading && <p>Loading crewmates...</p>}
      {errorMessage && (
        <div className="error-message" role="alert">
          <p>{errorMessage}</p>
          <button type="button" onClick={fetchCrewmates}>Try again</button>
        </div>
      )}
      {isSupabaseConfigured && !isLoading && !errorMessage && crewmates.length === 0 && (
        <section className="panel empty-state">
          <h2>No crewmates yet</h2>
          <p>Recruit the first specialist for your cyber defense crew.</p>
          <Link className="button" to="/create">Recruit a crewmate</Link>
        </section>
      )}
      {crewmates.length > 0 && (
        <div className="card-grid">
          {crewmates.map((crewmate) => (
            <CrewmateCard key={crewmate.id} crewmate={crewmate} />
          ))}
        </div>
      )}
    </>
  )
}

export default CrewmateGallery
