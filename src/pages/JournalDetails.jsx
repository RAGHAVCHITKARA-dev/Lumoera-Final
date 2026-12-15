import { Link, useParams } from 'react-router-dom'
import { useJournal } from '../context/JournalContext.jsx'
export default function JournalDetails() {
  const { id } = useParams()
  const { entries, loading, error } = useJournal()
  const entry = entries.find(item => item.id === id)
  return <section className="section container"><Link to="/journal">Back to journal</Link>
    {loading ? <p role="status">Loading reflection…</p> : error ? <p role="alert">{error}</p> : !entry ? <p>Reflection not found.</p> : <article className="about-card journal-entry"><h2>{entry.title}</h2><p>{entry.mood}</p><p>{entry.thoughts}</p><time dateTime={entry.createdAt}>{new Date(entry.createdAt).toLocaleString()}</time></article>}
  </section>
}
