import { Link, NavLink } from 'react-router-dom'
import { useEffect, useState } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav className={scrolled ? 'navbg' : ''}>
      <div className="cont nav__cont">
        <Link to="/"><h2>STUD!T</h2></Link>
        <ul className="nav-list">
          <li><NavLink to="/">HOME</NavLink></li>
          <li><a href="#">ABOUT</a></li>
          <li><NavLink to="/contact">CONTACT</NavLink></li>
        </ul>
        <div className="login">
          <NavLink to="/login" className="but">LOG IN</NavLink>
          <NavLink to="/signup" className="but">SIGN UP</NavLink>
        </div>
      </div>
    </nav>
  )
}


