import { render, screen, fireEvent } from '@testing-library/react'
import Wellness from '../pages/Wellness.jsx'
beforeEach(() => { global.fetch = jest.fn() })
afterEach(() => { delete global.fetch })
test('shows loading and then quote', async () => {
  fetch.mockResolvedValue({ ok: true, json: async () => ({ quote: 'Keep going', author: 'Test' }) })
  render(<Wellness />)
  expect(screen.getByRole('status')).toHaveTextContent('Loading')
  expect(await screen.findByText('Keep going')).toBeInTheDocument()
})
test('handles empty response', async () => {
  fetch.mockResolvedValue({ ok: true, json: async () => ({}) })
  render(<Wellness />)
  expect(await screen.findByText(/No quote returned/)).toBeInTheDocument()
})
test('handles HTTP error and retries', async () => {
  fetch.mockResolvedValueOnce({ ok: false, status: 503 }).mockResolvedValueOnce({ ok: true, json: async () => ({ quote: 'Recovered' }) })
  render(<Wellness />)
  expect(await screen.findByRole('alert')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Retry' }))
  expect(await screen.findByText('Recovered')).toBeInTheDocument()
})
