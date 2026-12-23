import { useState } from "react"

import StudentDetails from "../SudentDetails/StudentDetails"
import SportsList from "../SportsList/SportsList"
import TeamMembers from "../TeamMembers/TeamMember"

export default function RegistrationForm(sport) {
    const [selectedTeams, setSelectedTeams] = useState([])

    function toggleTeam(sport) {
    if (selectedTeams.includes(sport)) {
      setSelectedTeams(selectedTeams.filter((s) => s !== sport))
    } else {
      setSelectedTeams([...selectedTeams, sport])
    }
  }
  
  return (
    <form>
      <StudentDetails />
      <SportsList onTeamToggle={toggleTeam} />
      <TeamMembers selectedTeams={selectedTeams} />
      
    </form>
  )
}

