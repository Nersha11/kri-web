import { createContext, useContext, useState } from 'react'

const hi = {
  'Home': 'होम', 'Schemes': 'योजनाएँ',
  'Every scheme.': 'हर योजना।', 'One field away.': 'आपके खेत के पास।',
  'Find irrigation, loan, dairy and livestock support in plain language.': 'सिंचाई, ऋण, डेयरी और पशुधन सहायता आसान भाषा में पाएँ।',
  'Browse schemes': 'योजनाएँ देखें', 'Government schemes': 'सरकारी योजनाएँ',
  "Today's weather": 'आज का मौसम', 'Mandi prices': 'मंडी भाव', 'Search': 'खोजें'
}
const Ctx = createContext()
export const useLang = () => useContext(Ctx)

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en')
  const t = text => (lang === 'hi' && hi[text]) || text
  return <Ctx.Provider value={{ t, lang, toggle: () => setLang(lang === 'en' ? 'hi' : 'en') }}>{children}</Ctx.Provider>
}