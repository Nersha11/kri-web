export default function Toolbar({ query, setQuery, sort, setSort, view, setView, onCreate }) {
  return (<div className="toolbar">
    <input aria-label="Search schemes" placeholder="Search schemes" value={query} onChange={e => setQuery(e.target.value)} />
    <button onClick={() => setSort(!sort)}>{sort ? 'Sorted A to Z' : 'Sort A to Z'}</button>
    <button onClick={() => setView(view === 'grid' ? 'list' : 'grid')}>{view === 'grid' ? 'Show as list' : 'Show as grid'}</button>
    <button className="btn small" onClick={onCreate}>New file</button>
  </div>)
}