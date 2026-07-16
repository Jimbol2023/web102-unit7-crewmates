import { useState } from 'react'

const emptyCrewmate = {
  name: '',
  specialty: 'Threat Analyst',
  clearance_level: 'Level 1',
  bio: '',
}

function CrewmateForm({ initialValues = emptyCrewmate, submitLabel = 'Save crewmate', onSubmit, disabled = false }) {
  const [formData, setFormData] = useState(initialValues)

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (onSubmit && !disabled) {
      onSubmit(formData)
    }
  }

  return (
    <form className="crewmate-form panel" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="name">Codename</label>
        <input id="name" name="name" value={formData.name} onChange={handleChange} required />
      </div>

      <div className="form-field">
        <label htmlFor="specialty">Cyber specialty</label>
        <select id="specialty" name="specialty" value={formData.specialty} onChange={handleChange}>
          <option>Threat Analyst</option>
          <option>Incident Responder</option>
          <option>Penetration Tester</option>
          <option>Security Engineer</option>
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="clearance_level">Clearance level</label>
        <select id="clearance_level" name="clearance_level" value={formData.clearance_level} onChange={handleChange}>
          <option>Level 1</option>
          <option>Level 2</option>
          <option>Level 3</option>
          <option>Level 4</option>
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="bio">Mission profile</label>
        <textarea id="bio" name="bio" value={formData.bio} onChange={handleChange} />
      </div>

      <button type="submit" disabled={disabled}>{submitLabel}</button>
    </form>
  )
}

export default CrewmateForm
