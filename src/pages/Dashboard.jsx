import { useMemo } from 'react'
import { useSelector } from 'react-redux'
import { useAuth } from '../context/AuthContext.jsx'
import { useJournal } from '../context/JournalContext.jsx'
const empty = []
export default function Dashboard() {
  const { currentUser } = useAuth()
  const { entries, loading: journalLoading, error: journalError } = useJournal()
  const state = useSelector(s => s.mood)
  const history = state.userId === currentUser.id ? state.history : empty
  const counts = useMemo(() => history.reduce((result, { mood }) => ({ ...result, [mood]: (result[mood] || 0) + 1 }), {}), [history])
  const ranked = Object.entries(counts).sort((a,b) => b[1]-a[1])
  return <section className="section"><h2 className="section-title">Your wellness dashboard</h2><p className="section-sub">Based on your latest 10 saved mood check-ins.</p>
    {(state.loading || journalLoading) && <p role="status">Loading statistics…</p>}
    {(state.error || journalError) && <p role="alert">{state.error || journalError}</p>}
    <div className="wellness-grid">{[['Mood check-ins', history.length], ['Journal entries', entries.length], ['Most frequent mood', ranked[0]?.[0] || 'None']].map(([label,value]) => <article className="about-card profile-stat" key={label}><h3>{label}</h3><strong>{value}</strong></article>)}</div>
    <article className="about-card"><h3>Mood distribution</h3>{ranked.length ? ranked.map(([mood,count]) => <div key={mood} className="mood-meter"><label>{mood}: {count}<meter min="0" max={history.length} value={count}/></label></div>) : <p>No saved check-ins yet.</p>}</article>
  </section>
}
