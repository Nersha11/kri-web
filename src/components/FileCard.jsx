import { useState } from 'react'

export default function FileCard({ title, text, image, fit }) {
  const [saved, setSaved] = useState(false)
  return (
    <article className="file">
      {image && <img className="file-img" src={image} alt={title} style={{ objectFit: fit || 'cover' }} />}
      <h3>{title}</h3>
      <p>{text}</p>
      <button aria-pressed={saved} onClick={() => setSaved(!saved)}>{saved ? 'Saved' : 'Save'}</button>
    </article>
  )
}