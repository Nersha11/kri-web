import { useState } from 'react'
import Breadcrumb from '../components/Breadcrumb'
import Toolbar from '../components/Toolbar'
import FolderCard from '../components/FolderCard'
import FileCard from '../components/FileCard'
import Pagination from '../components/Pagination'
import { folders, files } from '../data/schemes'

export default function SchemesPage() {
  const [list, setList] = useState(files)
  const [query, setQ] = useState('')
  const [sort, setSort] = useState(false)
  const [view, setView] = useState('grid')
  const [page, setPage] = useState(1)

  let shown = list.filter(f => (f.title + f.text).toLowerCase().includes(query.toLowerCase()))
  if (sort) shown = [...shown].sort((a, b) => a.title.localeCompare(b.title))
  const create = () => {
    const title = window.prompt('File name')?.trim()
    if (title) setList([{ title, text: 'New file' }, ...list])
  }
  return (<section className="schemes">
    <Breadcrumb />
    <h1>Schemes for farmers</h1>
    <Toolbar query={query} setQuery={v => { setQ(v); setPage(1) }} sort={sort} setSort={setSort} view={view} setView={setView} onCreate={create} />
    <h2>Folders</h2>
    {folders.map(f => <FolderCard key={f.name} {...f} />)}
    <h2>Files</h2>
    {shown.length === 0 && <p>No schemes match. Try “loan” or “dairy”.</p>}
    <div className={`files ${view}`}>{shown.slice((page - 1) * 6, page * 6).map((f, i) => <FileCard key={f.title + i} {...f} />)}</div>
    <Pagination page={page} total={Math.ceil(shown.length / 6)} onChange={setPage} />
  </section>)
}