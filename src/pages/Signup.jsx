export default function Signup() {
  return (
    <div className="main" style={{ display:'flex', justifyContent:'center' }}>
      <div className="container" style={{ margin: '6rem auto 0', width: '25rem' }}>
        <p className="title">SignUp</p>
        <form className="form" onSubmit={(e)=> e.preventDefault()}>
          <div className="input">
            <label htmlFor="Username">Username</label>
            <input type="text" id="Username" placeholder="Eg : abc123" />
          </div>
          <div className="input">
            <label htmlFor="Branch">Branch<br/>
              <select id="Branch" className="option">
                <option value="">Select</option>
                <option value="Civil Eng.">Civil Eng.</option>
                <option value="COE">Computer Eng.</option>
                <option value="Electrical Eng">Electrical Eng.</option>
                <option value="ECE">Electronics & Communication Eng.</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Mechanical Eng.">Mechanical Eng.</option>
                <option value="Production & Industrial Eng.">Production & Industrial Eng.</option>
              </select>
            </label>
          </div>
          <div className="input">
            <label htmlFor="Semester">Semester
              <select id="Semester" className="option">
                <option value="">Select</option>
                <option value="1">I</option>
                <option value="2">II</option>
                <option value="3">III</option>
                <option value="4">IV</option>
                <option value="5">V</option>
                <option value="6">VI</option>
                <option value="7">VII</option>
                <option value="8">VIII</option>
              </select>
            </label>
          </div>
          <div className="input">
            <label htmlFor="Rollno">Rollno</label>
            <input type="number" id="Rollno" />
          </div>
          <div className="input">
            <label htmlFor="Email">E-mail</label>
            <input type="email" id="Email" placeholder="Eg : 123@email.com" />
          </div>
          <div className="input">
            <label htmlFor="Password">Password</label>
            <input type="password" id="Password" />
          </div>
          <div className="input">
            <label htmlFor="ConfirmPassword">Confirm Password</label>
            <input type="password" id="ConfirmPassword" />
          </div>
          <button className="sign" type="submit">SignUp</button>
        </form>
      </div>
    </div>
  )
}


