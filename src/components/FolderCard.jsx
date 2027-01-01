export default function FolderCard({ name, note }) {
  return <article className="folder"><h3>{name}</h3><p>{note}</p></article>
}