import CrewmateForm from '../components/CrewmateForm.jsx'
import { isSupabaseConfigured } from '../lib/supabaseClient.js'

function CreateCrewmate() {
  return (
    <>
      <p className="eyebrow">Recruitment terminal</p>
      <h1>Create a crewmate</h1>
      {!isSupabaseConfigured && (
        <p className="setup-notice">Supabase setup is required before new crewmates can be saved.</p>
      )}
      <CrewmateForm disabled={!isSupabaseConfigured} submitLabel="Recruit crewmate" />
    </>
  )
}

export default CreateCrewmate
