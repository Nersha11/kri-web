import { useState } from 'react'
import { useLang } from '../Language'

export default function MandiPrices() {
  const { t } = useLang()
  const [state, setState] = useState('Chhattisgarh')
  const [rows, setRows] = useState([])
  const [note, setNote] = useState('')

  const load = async () => {
    try {
      const res = await fetch(`http://localhost:5000/mandi?state=${encodeURIComponent(state)}`)
      if (!res.ok) throw new Error()
      const data = await res.json()
      setRows(data)
      setNote(data.length ? '' : 'No prices found.')
    } catch {
      setRows([])
      setNote('Could not load prices.')
    }
  }

  return (
    <section className="widget mandi">
      <h2>{t('Mandi prices')}</h2>
      <input aria-label="State" value={state} onChange={e => setState(e.target.value)} />
      <button onClick={load}>{t('Search')}</button>
      <p>{note}</p>
      {rows.map((r, i) => (
        <p key={i}>{r.commodity}, {r.market}: ₹{r.modal_price} per quintal ({r.arrival_date})</p>
      ))}
    </section>
  )
}