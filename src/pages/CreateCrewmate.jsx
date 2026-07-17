import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import CrewmateForm from '../components/CrewmateForm.jsx'
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient.js'

function CreateCrewmate() {
  const navigate = useNavigate()
  const [errorMessage, setErrorMessage] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  async function createCrewmate(formData) {
    if (!formData.name || !formData.role || !formData.experience) {
      setErrorMessage('Name, role, and experience are required.')
      return
    }

    setIsSaving(true)
    setErrorMessage('')

    const { data, error } = await supabase
      .from('crewmates')
      .insert(formData)
      .select()
      .single()

    setIsSaving(false)

    if (error) {
      setErrorMessage(error.message)
      return
    }

    navigate(`/crewmates/${data.id}`, {
      state: { message: `${data.name} was recruited successfully.` },
    })
  }

  return (
    <>
      <p className="eyebrow">Recruitment terminal</p>
      <h1>Create a crewmate</h1>
      {!isSupabaseConfigured && (
        <p className="setup-notice">Supabase setup is required before new crewmates can be saved.</p>
      )}
      {errorMessage && <p className="error-message" role="alert">{errorMessage}</p>}
      <CrewmateForm
        disabled={!isSupabaseConfigured || isSaving}
        submitLabel={isSaving ? 'Recruiting...' : 'Recruit crewmate'}
        onSubmit={createCrewmate}
      />
    </>
  )
}

export default CreateCrewmate
