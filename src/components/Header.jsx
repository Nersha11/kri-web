import { Link, NavLink } from 'react-router-dom'
export default function Header() {
  return (<header className="nav">
    <Link to="/" className="logo">KRISHI</Link>
    <nav><NavLink to="/">Home</NavLink><NavLink to="/schemes">Schemes</NavLink></nav>
    <Link to="/login" className="btn small">Sign in</Link>
  </header>)
}