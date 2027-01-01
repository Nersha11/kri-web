export default function Pagination({ page, total, onChange }) {
  return (<div className="pages">
    {Array.from({ length: total }, (_, i) => i + 1).map(n =>
      <button key={n} className={n === page ? 'active' : ''} onClick={() => onChange(n)}>{n}</button>)}
  </div>)
}