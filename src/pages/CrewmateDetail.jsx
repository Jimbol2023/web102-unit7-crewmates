import { useParams } from 'react-router-dom'
import { isSupabaseConfigured } from '../lib/supabaseClient.js'

function CrewmateDetail() {
  const { id } = useParams()

  return (
    <>
      <p className="eyebrow">Crewmate file</p>
      <h1>Crewmate profile</h1>
      <p className="muted">Record ID: {id}</p>
      <p className="setup-notice">
        {isSupabaseConfigured
          ? 'The detail query will be added after the table and RLS policies are verified.'
          : 'Connect Supabase to load this crewmate profile.'}
      </p>
    </>
  )
}

export default CrewmateDetail
