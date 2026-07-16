import { isSupabaseConfigured } from '../lib/supabaseClient.js'

function CrewmateGallery() {
  return (
    <>
      <p className="eyebrow">Active roster</p>
      <h1>Your crewmates</h1>
      {!isSupabaseConfigured ? (
        <p className="setup-notice">Connect Supabase to load the crewmate roster. No fake local data is being used.</p>
      ) : (
        <p className="muted">The roster data query will be added after the database table and RLS policies are verified.</p>
      )}
    </>
  )
}

export default CrewmateGallery
