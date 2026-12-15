import { useState, useRef, useMemo, useCallback } from 'react'
import JournalCard from '../components/JournalCard.jsx'
import Decor from '../components/Decor.jsx'
import FormInput from '../components/FormInput.jsx'
import { useJournal } from '../context/JournalContext.jsx'

function Journal() {
  const { entries, loading, error, addEntry, updateEntry, deleteEntry, setError } = useJournal()
  const [title, setTitle] = useState('')
  const [thoughts, setThoughts] = useState('')
  const [mood, setMood] = useState('calm')
  const [formError, setFormError] = useState('')
  const [notice, setNotice] = useState('')

  const [editing, setEditing] = useState(null)
  const [search, setSearch] = useState('')
  const searchRef = useRef(null)
  const visible = useMemo(() => entries.filter(entry => entry.title.toLowerCase().includes(search.toLowerCase())), [entries, search])

  const handleEdit = useCallback((entry) => {
    setEditing(entry.id)
    setTitle(entry.title)
    setThoughts(entry.thoughts)
    setMood(entry.mood)
    setFormError('')
    setNotice('')
  }, [])

  function resetForm() {
    setEditing(null)
    setTitle('')
    setThoughts('')
    setMood('calm')
  }

  function handleSubmit(event) {
    event.preventDefault()
    setFormError('')
    setNotice('')
    setError('')

    if (title.trim().length < 3) {
      setFormError('Please enter a title with at least 3 characters.')
      return
    }

    if (thoughts.trim().length < 10) {
      setFormError('Write at least 10 characters so you can reflect on your day.')
      return
    }

    const changes = { title: title.trim(), thoughts: thoughts.trim(), mood }
    const saved = editing ? updateEntry(editing, changes) : addEntry(changes)
    if (saved) {
      resetForm()
      setNotice('Your reflection has been saved on this device. ✨')
    }
  }

  const handleDelete = useCallback((id) => {
    setNotice('')
    if (deleteEntry(id) && editing === id) resetForm()
  }, [deleteEntry, editing])

  return (
    <div className="page">
      <Decor />
      <section className="section container journal-page" style={{ paddingTop: 60 }}>
        <h2 className="section-title">Your little journal</h2>
        <p className="section-sub">A quiet place to leave your thoughts, without judgement. ✿</p>

        <div className="journal-layout">
          <form className="about-card journal-form" onSubmit={handleSubmit} noValidate>
            <h3>{editing ? "Edit reflection" : "Write a reflection"}</h3>
            <p className="journal-hint">Your entries are saved in this browser on this device.</p>

            <FormInput
              id="entry-title"
              label="Entry title"
              value={title}
              onChange={setTitle}
              placeholder="A small moment from today..."
              required
            />
            <FormInput
              id="entry-thoughts"
              label="Your thoughts"
              value={thoughts}
              onChange={setThoughts}
              placeholder="What's on your mind?"
              error={formError && thoughts.trim().length < 10 ? formError : ''}
              required
              multiline
            />

            <div className="form-field">
              <label htmlFor="entry-mood">How are you feeling?</label>
              <select id="entry-mood" value={mood} onChange={(event) => setMood(event.target.value)}>
                <option value="happy">😊 Happy</option>
                <option value="calm">😌 Calm</option>
                <option value="okay">😐 Okay</option>
                <option value="low">😔 Low</option>
                <option value="anxious">😣 Anxious</option>
              </select>
            </div>

            {formError && <p className="form-error" role="alert">{formError}</p>}
            {error && <p className="form-error" role="alert">{error}</p>}
            {notice && <p className="form-success" role="status">{notice}</p>}

            <button className="btn btn-primary" type="submit">{editing ? "Save changes" : "🌷 Save reflection"}</button>
            {editing && <button type="button" className="btn" onClick={resetForm}>Cancel edit</button>}
          </form>

          <div className="journal-entries">
            <h3>Past reflections</h3>
            <div className="form-field"><label htmlFor="journal-search">Search by title</label><input id="journal-search" ref={searchRef} value={search} onChange={event => setSearch(event.target.value)} /></div>
            <button className="btn" onClick={() => { setSearch(''); searchRef.current.focus() }}>Clear search</button>
            {loading ? (
              <p className="journal-empty" role="status">Loading your reflections…</p>
            ) : entries.length === 0 ? (
              <p className="journal-empty">No entries yet. Your first reflection can start here. 🤍</p>
            ) : (
              visible.length === 0 ? <p>No matching reflections.</p> : visible.map(entry => (
                <JournalCard key={entry.id} entry={entry} onEdit={handleEdit} onDelete={handleDelete} />
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Journal
