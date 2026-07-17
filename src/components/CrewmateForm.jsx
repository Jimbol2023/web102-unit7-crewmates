import { useState } from 'react'

const emptyCrewmate = {
  name: '',
  role: 'Security Analyst',
  experience: 'Rookie',
  mission: '',
}

const roleOptions = [
  'Security Analyst',
  'Threat Hunter',
  'Incident Responder',
  'Penetration Tester',
  'Digital Forensics Specialist',
]

const experienceOptions = ['Rookie', 'Skilled', 'Elite']

function CrewmateForm({
  initialValues = emptyCrewmate,
  submitLabel = 'Save crewmate',
  onSubmit,
  disabled = false,
}) {
  const [formData, setFormData] = useState(initialValues)

  function handleChange(event) {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (onSubmit && !disabled) {
      await onSubmit({
        name: formData.name.trim(),
        role: formData.role,
        experience: formData.experience,
        mission: formData.mission.trim(),
      })
    }
  }

  return (
    <form className="crewmate-form panel" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="name">Codename</label>
        <input id="name" name="name" value={formData.name} onChange={handleChange} required />
      </div>

      <div className="form-field">
        <label htmlFor="role">Role</label>
        <select id="role" name="role" value={formData.role} onChange={handleChange} required>
          {roleOptions.map((role) => <option key={role}>{role}</option>)}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="experience">Experience</label>
        <select id="experience" name="experience" value={formData.experience} onChange={handleChange} required>
          {experienceOptions.map((experience) => <option key={experience}>{experience}</option>)}
        </select>
      </div>

      <div className="form-field">
        <label htmlFor="mission">Mission</label>
        <textarea
          id="mission"
          name="mission"
          value={formData.mission}
          onChange={handleChange}
          placeholder="Describe this crewmate's mission"
        />
      </div>

      <button type="submit" disabled={disabled}>{submitLabel}</button>
    </form>
  )
}

export default CrewmateForm
