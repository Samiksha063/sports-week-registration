import { useState } from "react"

import StudentDetails from "../SudentDetails/StudentDetails"
import SportsList from "../SportsList/SportsList"
import TeamMembers from "../TeamMembers/TeamMember"

import './RegistrationForm.css'

export default function RegistrationForm(sport) {
    const [selectedTeams, setSelectedTeams] = useState([])

    const [type, setType] = useState('individual')

    const [formCount, setFormCount] = useState(0)

    function changeType(newType) {
      setType(newType)
      setSelectedTeams([])
    }

    function toggleTeam(sport) {
    if (selectedTeams.includes(sport)) {
      setSelectedTeams(selectedTeams.filter((s) => s !== sport))
    } else {
      setSelectedTeams([...selectedTeams, sport])
    }
  }

    function handleSubmit(e) {
      e.preventDefault()
      const data = new FormData(e.target)

      const noSport =
        type === 'individual' ? data.getAll('sports').length === 0 : selectedTeams.length === 0

      if (noSport) {
        alert('Please select at least one game')
        return
      }

      console.log([...data.entries()])
      alert('Registered')
      setSelectedTeams([])
      setFormCount(formCount + 1)
    }
  
  return (
  <form key={formCount} onSubmit={handleSubmit}>
    <div className="type-options">
      <label>
        <input type="radio" checked={type === 'individual'} onChange={() => changeType('individual')} />
        Individual
      </label>
      <label>
        <input type="radio" checked={type === 'team'} onChange={() => changeType('team')} />
        Team
      </label>
    </div>

    {type === 'individual' && <StudentDetails />}
    <SportsList type={type} onTeamToggle={toggleTeam} />
    <TeamMembers selectedTeams={selectedTeams} />

    <button type="submit" className="register-button">Register</button>
  </form>
)
}

