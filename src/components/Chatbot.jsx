import { useState } from 'react'
const replies = {
  'About this portal': 'A simple place to find farming schemes.',
  'Find a loan': 'Open Schemes and search for "loan".',
  'Irrigation help': 'Open Schemes and search for "irrigation".'
}

const Helper = () => (
  <svg viewBox="0 0 100 100" width="90" height="90" aria-hidden="true">
    <path d="M20 100q2-32 30-32t30 32z" fill="#0e3b2e" />
    <circle cx="50" cy="44" r="26" fill="#c98b5e" />
    <path d="M22 38q0-30 28-30t28 30q-28-14-56 0z" fill="#f2a900" />
    <g className="eyes" fill="#222">
      <circle cx="40" cy="46" r="3.5" />
      <circle cx="60" cy="46" r="3.5" />
    </g>
    <path d="M40 57q10 9 20 0" fill="none" stroke="#222" strokeWidth="3" strokeLinecap="round" />
    <g className="hand">
      <circle cx="86" cy="66" r="9" fill="#c98b5e" />
    </g>
  </svg>
)

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [chat, setChat] = useState(['Namaste! What do you need help with?'])
  return (<div className="bot">
    {open && <div className="panel">
      {chat.map((m, i) => <p key={i}>{m}</p>)}
      {Object.keys(replies).map(q => <button key={q} onClick={() => setChat([...chat.slice(-4), q, replies[q]])}>{q}</button>)}
    </div>}
   <button className="helper" onClick={() => setOpen(!open)} aria-label={open ? 'Close chat' : 'Open chat'}>
  {!open && <span>Hi! Need help?</span>}
  <Helper />
</button>
  </div>)
}