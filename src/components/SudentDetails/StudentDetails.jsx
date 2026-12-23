import './StudentDetails.css'

export default function StudentDetails(){
    return (
    <section className="student-details">
      <h2>Student details</h2>

      <label>
        Student name
        <input type="text" name="studentName" />
      </label>

      <label>
        Course
        <select name="course" defaultValue="">
          <option value="" disabled>Select course</option>
          <option value="BCSIT">BCSIT</option>
          <option value="BBA">BBA</option>
          <option value="BBA-Finance">BBA-Finance</option>
        </select>
      </label>

      <label>
        Semester
        <select name="semester" defaultValue="">
          <option value="" disabled>Select semester</option>
          <option value="I">I</option>
          <option value="III">III</option>
          <option value="V">V</option>
          <option value="VI">VI</option>
        </select>
      </label>

      <label>
        Gender
        <select name="gender" defaultValue="">
          <option value="" disabled>Select gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </label>
    </section>
  )
}