import { useEffect, useRef, useState } from 'react'
export default function Reveal({ children, className = '' }) {
  const ref = useRef()
  const [on, setOn] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setOn(true), { threshold: 0.15 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${on ? 'on' : ''} ${className}`}>{children}</div>
}