import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Reveal from '../components/Reveal'
import WeatherCard from '../components/WeatherCard'
import MandiPrices from '../components/MandiPrices'
import { useLang } from '../Language'

const plans = [['Farmer', 'Free', 'Search and save schemes'], ['Farmer group', '₹499/month', 'Shared folders for members'], ['Institution', 'Custom', 'Publish and manage content']]
const categories = [['Crop', 'crop'], ['Animal Husbandry', 'animal'], ['Agriculture', 'agriculture'], ['Fisheries', 'fisheries']]
const govt = [
  ['PM-KISAN', '₹6,000 a year for eligible farmer families, paid in three instalments.', 'https://pmkisan.gov.in'],
  ['PM Fasal Bima Yojana', 'Crop insurance against losses from notified risks.', 'https://pmfby.gov.in'],
  ['Kisan Credit Card', 'Short-term credit for farming and related needs.', 'https://www.myscheme.gov.in'],
  ['PM Kisan Maandhan', '₹3,000 monthly pension after age 60. Contributory; join at 18 to 40.', 'https://maandhan.in'],
  ['PM Krishi Sinchayee Yojana', 'Better irrigation coverage and water-use efficiency.', 'https://pmksy.gov.in'],
  ['Soil Health Card', 'Soil test results with nutrient advice.', 'https://soilhealth.dac.gov.in']
]

export default function Home() {
  const { t } = useLang()
  const [y, setY] = useState(0)
  const slider = useRef()
  const slide = dir => slider.current.scrollBy({ left: dir * 320, behavior: 'smooth' })

  useEffect(() => {
    const f = () => setY(window.scrollY)
    window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])

  return (<>
    <section className="hero">
      <div className="sun" style={{ transform: `translateY(${y * 0.35}px)` }} />
      <div className="field" />
      <h1><span>{t('Every scheme.')}</span><span>{t('One field away.')}</span></h1>
      <p>{t('Find irrigation, loan, dairy and livestock support in plain language.')}</p>
      <div className="actions"><Link className="btn" to="/schemes">{t('Browse schemes')}</Link><a className="btn ghost" href="#how">See how it works</a></div>
    </section>

    <section id="how" className="bento">
      <Reveal className="tile big"><h2>Search by what you need</h2><p>Type “loan” or “dairy” and see matching schemes.</p></Reveal>
      <Reveal className="tile gold"><h2>Save for later</h2><p>Mark the schemes you want to read again.</p></Reveal>
      <Reveal className="tile glass"><h2>Ask for help</h2><p>The chat button points you to the right place.</p></Reveal>
      <Reveal className="tile cats">
        {categories.map(([name, img]) => (
          <Link to="/schemes" key={img} className="cat">
            <div style={{ backgroundImage: `url(/images/${img}.jpg)` }} />
            <span>{name}</span>
          </Link>
        ))}
      </Reveal>
    </section>

    <section className="govt">
      <div className="govt-head">
        <h2>{t('Government schemes')}</h2>
        <div>
          <button onClick={() => slide(-1)} aria-label="Previous">‹</button>
          <button onClick={() => slide(1)} aria-label="Next">›</button>
        </div>
      </div>
      <div className="slider" ref={slider}>
        {govt.map(([name, text, url]) => (
          <article key={name}>
            <h3>{name}</h3>
            <p>{text}</p>
            <a href={url} target="_blank" rel="noreferrer">Official website</a>
          </article>
        ))}
      </div>
    </section>

    <div className="widgets">
  <WeatherCard />
  <MandiPrices />
</div>

    <section className="quote">
      <Reveal><blockquote>“I found the irrigation scheme without asking anyone to search for me.”</blockquote><p>Sample testimonial. Replace with a real farmer’s words.</p></Reveal>
    </section>

    <section className="pricing">
      <h2>Sample pricing</h2>
      {plans.map(([n, p, d]) => <Reveal key={n} className="row"><h3>{n}</h3><p>{d}</p><strong>{p}</strong></Reveal>)}
    </section>

    <section className="cta"><h2>Start before the next sowing.</h2><Link className="btn" to="/schemes">{t('Browse schemes')}</Link></section>
  </>)
}