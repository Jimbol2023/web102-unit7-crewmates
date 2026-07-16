import { useParams } from 'react-router-dom'
import CrewmateForm from '../components/CrewmateForm.jsx'
import { isSupabaseConfigured } from '../lib/supabaseClient.js'

function EditCrewmate() {
  const { id } = useParams()

  return (
    <>
      <p className="eyebrow">Update personnel file</p>
      <h1>Edit crewmate</h1>
      <p className="muted">Record ID: {id}</p>
      <p className="setup-notice">
        {isSupabaseConfigured
          ? 'Editing will be enabled after the table and RLS policies are verified.'
          : 'Connect Supabase before editing crewmates.'}
      </p>
      <CrewmateForm disabled submitLabel="Update crewmate" />
    </>
  )
}

export default EditCrewmate
