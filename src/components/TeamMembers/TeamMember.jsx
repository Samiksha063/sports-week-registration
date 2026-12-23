import { useState } from 'react'
import './TeamMembers.css'

function TeamSection({ sport }) {
  const [members, setMembers] = useState([1])

  return (
    <section className="team-section">
      <h2>{sport} team</h2>

      {members.map((memberId, index) => (
        <div key={memberId} className="member">
          <h3>Member {index + 1}</h3>
          <label>
            Name
            <input type="text" name={`${sport}-name`} required />
          </label>
          <label>
            Course
            <select name={`${sport}-course`} defaultValue="" required>
              <option value="" disabled>Select course</option>
              <option value="BCSIT">BCSIT</option>
              <option value="BBA">BBA</option>
              <option value="BBA-Finance">BBA-Finance</option>
            </select>
          </label>
          <label>
            Semester
            <select name={`${sport}-semester`} defaultValue="" required>
              <option value="" disabled>Select semester</option>
              <option value="I">I</option>
              <option value="III">III</option>
              <option value="V">V</option>
              <option value="VI">VI</option>
            </select>
          </label>
          <button
            type="button"
            className="remove-member"
            aria-label={`Remove member ${index + 1}`}
            onClick={() => setMembers((currentMembers) => currentMembers.filter((member) => member !== memberId))}
          >
            Remove member
          </button>
        </div>
      ))}

      <button
        type="button"
        onClick={() => setMembers((currentMembers) => [...currentMembers, Math.max(0, ...currentMembers) + 1])}
      >
        Add member
      </button>
    </section>
  )
}

export default function TeamMembers({ selectedTeams }) {
  return selectedTeams.map((sport) => <TeamSection key={sport} sport={sport} />)
}

