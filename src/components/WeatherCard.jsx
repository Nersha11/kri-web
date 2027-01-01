import { useState } from 'react'
import { useLang } from '../Language'

export default function WeatherCard() {
  const { t } = useLang()
  const [place, setPlace] = useState('Raipur')
  const [info, setInfo] = useState('')

  const load = async () => {
    try {
      const geo = await (await fetch(`https://geocoding-api.open-meteo.com/v1/search?count=1&countryCode=IN&name=${encodeURIComponent(place)}`)).json()
      const p = geo.results?.[0]
      if (!p) return setInfo('Place not found.')
      const w = await (await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${p.latitude}&longitude=${p.longitude}&current=temperature_2m&daily=precipitation_probability_max&timezone=auto`)).json()
      setInfo(`${p.name}: ${w.current.temperature_2m}°C, rain chance ${w.daily.precipitation_probability_max[0]}%`)
    } catch { setInfo('Could not load weather.') }
  }

  return (<section className="widget weather">
    <h2>{t("Today's weather")}</h2>
    <input aria-label="District" value={place} onChange={e => setPlace(e.target.value)} />
    <button onClick={load}>{t('Search')}</button>
    <p>{info}</p>
  </section>)
}