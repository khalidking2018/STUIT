export default function Login() {
  return (
    <div className="cont sect" style={{ marginTop: '8rem', height: '70vh', display:'flex', alignItems:'center', justifyContent:'center' }}>
      <div className="side__img">
        <img src="/signin-card.jpg" alt="" style={{ width:'30rem', borderRadius:'0 2rem 2rem 0' }} />
      </div>
      <div className="container" style={{ width:'450px' }}>
        <p className="title">Login</p>
        <form className="form" onSubmit={(e)=> e.preventDefault()}>
          <div className="input">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" />
          </div>
          <div className="input">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" />
            <div className="forgot"><a href="#">Forgot Password ?</a></div>
          </div>
          <button className="sign" type="submit">Sign in</button>
        </form>
        <div className="social-message"><div className="line"></div><p className="message">Login with social accounts</p><div className="line"></div></div>
        <div className="social-icons">
          <button aria-label="Log in with Google" className="icon">G</button>
          <button aria-label="Log in with Twitter" className="icon">T</button>
          <button aria-label="Log in with GitHub" className="icon">GH</button>
        </div>
        <p className="signup">Don't have an account? <a href="#">Sign up</a></p>
      </div>
    </div>
  )
}


