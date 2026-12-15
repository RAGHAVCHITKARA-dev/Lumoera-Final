import { memo } from 'react'
import { Link } from 'react-router-dom'

export default memo(function JournalCard({ entry, onEdit, onDelete }) {
  return <article className="about-card journal-entry">
    <span className="future-tag">{entry.mood}</span>
    <h3>{entry.title}</h3><p>{entry.thoughts}</p>
    <small>{new Date(entry.createdAt).toLocaleString()}</small>
    <div className="extra-actions">
      <Link to={`/journal/${entry.id}`}>View details</Link>
      <button className="btn" onClick={() => onEdit(entry)}>Edit</button>
      <button className="delete-entry" onClick={() => onDelete(entry.id)} aria-label={`Delete ${entry.title}`}>Delete</button>
    </div>
  </article>
})
