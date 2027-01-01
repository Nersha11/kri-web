import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import '../styles/login.css'

const BG = 'https://img.magnific.com/premium-vector/indian-farmer-holding-green-crops_1308360-47.jpg?semt=ais_hybrid&w=740&q=80'

const makeCaptcha = () =>
  Array.from({ length: 5 }, () => 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'[Math.floor(Math.random() * 31)]).join('')

export default function Login() {
  const [captcha, setCaptcha] = useState(makeCaptcha)
  const [message, setMessage] = useState('')
  const navigate = useNavigate()

  const submit = async e => {
  e.preventDefault()
  const data = new FormData(e.target)
  const action = e.nativeEvent.submitter?.value || 'login'

  if (data.get('captcha').toUpperCase() !== captcha) {
    setCaptcha(makeCaptcha())
    return setMessage('Wrong captcha. Try the new code.')
  }
  try {
    const res = await fetch(`http://localhost:5000/${action}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: data.get('userId'), password: data.get('password') })
    })
   const result = await res.json()
setMessage(result.message)
if (res.ok && action === 'login') {
  sessionStorage.setItem('user', data.get('userId'))
  navigate('/schemes')
}
  } catch {
    setMessage('Cannot reach the server. Is it running?')
  }
}

  return (
    <div className="login">
      <div className="login-art" style={{ backgroundImage: `linear-gradient(#0006, #0008), url("${BG}")` }}>
        <h1>Jai Jawan   Jai Kisan</h1>
        <p>Kirshi</p>
      </div>

      <div className="login-side">
        <header><span>Jai Jawan Jai Kisan</span><Link to="/" aria-label="Home">🏠</Link></header>

        <form onSubmit={submit}>
          <h2>User Login</h2>
          <input name="userId" placeholder="User ID *" aria-label="User ID" required />
          <input name="password" type="password" placeholder="Password *" aria-label="Password" required />

          <div className="captcha">
            <button type="button" onClick={() => setCaptcha(makeCaptcha())} aria-label="New captcha">⟳</button>
            <s>{captcha}</s>
            <input name="captcha" placeholder="Captcha *" aria-label="Captcha" required />
          </div>

          <button className="login-btn" value="login">User Login</button>
<button value="register">Create account</button>
          <p role="status">{message}</p>
          <small>Demo project. Not a government website.</small>
        </form>

        <footer>© 2026 Kirshi</footer>
      </div>
    </div>
  )
}