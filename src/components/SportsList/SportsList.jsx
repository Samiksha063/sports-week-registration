import { individualSports, teamSports } from '../../data/sports'
import './SportsList.css'

export default function SportsList() {
  return (
    <section className="sports-list">
      <h2>Select sports</h2>

      <h3>Individual games</h3>
      {individualSports.map((sport) => (
        <label key={sport}>
          <input type="checkbox" name="sports" value={sport} />
          {sport}
        </label>
      ))}

      <h3>Team games</h3>
      {teamSports.map((sport) => (
        <label key={sport}>
          <input type="checkbox" name="teamSports" value={sport} />
          {sport}
        </label>
      ))}
    </section>
  )
}

