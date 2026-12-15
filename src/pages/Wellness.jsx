import { useEffect, useState } from 'react'
import { fetchQuote } from '../services/wellnessApi.js'
import Decor from '../components/Decor.jsx'

export default function Wellness() {
  const [request, setRequest] = useState(0)
  const [state, setState] = useState({ status: 'loading' })

  useEffect(() => {
    const controller = new AbortController()

    async function load() {
      setState({ status: 'loading' })

      try {
        const quote = await fetchQuote(controller.signal)

        if (!controller.signal.aborted) {
          setState({
            status: quote ? 'success' : 'empty',
            quote
          })
        }
      } catch {
        if (!controller.signal.aborted) {
          setState({ status: 'error' })
        }
      }
    }

    load()

    return () => controller.abort()
  }, [request])

  return (
    <div className="page">
      <Decor />

      <section className="section container">

        <h2 className="section-title">
          Daily Inspiration
        </h2>

        <p className="section-sub">
          Take a moment to reflect, reset and reconnect with yourself.
          A little positivity can make a big difference.
        </p>

        <article className="about-card wellness-quote" aria-live="polite">

          {state.status === 'loading' && (
            <p role="status">Loading quote…</p>
          )}

          {state.status === 'error' && (
            <p role="alert">
              Could not load a quote. Please try again.
            </p>
          )}

          {state.status === 'empty' && (
            <p>No quote returned. Try another.</p>
          )}

          {state.status === 'success' && (
            <blockquote>
              {state.quote.quote}
              <footer>
                — {state.quote.author || 'Unknown'}
              </footer>
            </blockquote>
          )}

          <button
            className="btn btn-primary"
            disabled={state.status === 'loading'}
            onClick={() => setRequest(n => n + 1)}
          >
            {state.status === 'error' ? 'Retry' : 'Get new quote'}
          </button>

        </article>
      </section>
    </div>
  )
}