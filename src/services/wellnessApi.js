export async function fetchQuote(signal) {
  const response = await fetch('https://dummyjson.com/quotes/random', { signal })
  if (!response.ok) throw new Error(`Request failed (${response.status})`)
  const data = await response.json()
  return typeof data?.quote === 'string' && data.quote.trim() ? data : null
}
