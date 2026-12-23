import { useState } from "react"

import StudentDetails from "../SudentDetails/StudentDetails"
import SportsList from "../SportsList/SportsList"
import TeamMembers from "../TeamMembers/TeamMember"

import './RegistrationForm.css'

export default function RegistrationForm(sport) {
    const [selectedTeams, setSelectedTeams] = useState([])

    const [type, setType] = useState('individual')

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
  
  return (
  <form>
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
  </form>
)
}

