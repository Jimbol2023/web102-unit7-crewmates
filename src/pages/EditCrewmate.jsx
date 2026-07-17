import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import CrewmateForm from '../components/CrewmateForm.jsx'
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient.js'

function EditCrewmate() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [crewmate, setCrewmate] = useState(null)
  const [isLoading, setIsLoading] = useState(isSupabaseConfigured)
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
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

  async function updateCrewmate(formData) {
    if (!formData.name || !formData.role || !formData.experience) {
      setErrorMessage('Name, role, and experience are required.')
      return
    }

    setIsSaving(true)
    setErrorMessage('')

    const { data, error } = await supabase
      .from('crewmates')
      .update(formData)
      .eq('id', id)
      .select()
      .single()

    setIsSaving(false)

    if (error) {
      setErrorMessage(error.message)
      return
    }

    navigate(`/crewmates/${data.id}`, {
      state: { message: `${data.name} was updated successfully.` },
    })
  }

  async function deleteCrewmate() {
    const confirmed = window.confirm(`Delete ${crewmate.name}? This cannot be undone.`)
    if (!confirmed) return

    setIsDeleting(true)
    setErrorMessage('')

    const { error } = await supabase.from('crewmates').delete().eq('id', id)

    if (error) {
      setErrorMessage(error.message)
      setIsDeleting(false)
      return
    }

    navigate('/crewmates', {
      replace: true,
      state: { message: `${crewmate.name} was deleted successfully.` },
    })
  }

  return (
    <>
      <p className="eyebrow">Update personnel file</p>
      <h1>Edit crewmate</h1>
      {!isSupabaseConfigured && <p className="setup-notice">Connect Supabase before editing crewmates.</p>}
      {isLoading && <p>Loading crewmate...</p>}
      {errorMessage && <p className="error-message" role="alert">{errorMessage}</p>}
      {crewmate && (
        <>
          <CrewmateForm
            initialValues={crewmate}
            disabled={isSaving || isDeleting}
            submitLabel={isSaving ? 'Updating...' : 'Update crewmate'}
            onSubmit={updateCrewmate}
          />
          <div className="danger-zone">
            <h2>Delete crewmate</h2>
            <p>This permanently removes the crewmate from the roster.</p>
            <button
              className="danger-button"
              type="button"
              disabled={isSaving || isDeleting}
              onClick={deleteCrewmate}
            >
              {isDeleting ? 'Deleting...' : 'Delete crewmate'}
            </button>
          </div>
        </>
      )}
    </>
  )
}

export default EditCrewmate
