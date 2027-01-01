import { Link } from 'react-router-dom'
export default function Footer() {
  return (<footer>
    <p className="giant">Kirshi</p>
    <div><Link to="/schemes">All schemes</Link><a href="mailto:hello@example.com">Contact us</a><span>© 2026 Kirshi, a demo project</span></div>
  </footer>)
}