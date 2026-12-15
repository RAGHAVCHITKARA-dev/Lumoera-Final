import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext.jsx'
import Auth from '../pages/Auth.jsx'
import RequireAuth from '../components/RequireAuth.jsx'
beforeEach(() => localStorage.clear())
test('invalid email rejected', () => {
  render(<MemoryRouter><AuthProvider><Auth mode="login" /></AuthProvider></MemoryRouter>)
  fireEvent.click(screen.getByRole('button', { name: 'Log in' }))
  expect(screen.getByRole('alert')).toHaveTextContent('valid email')
})
test('short password rejected', () => {
  render(<MemoryRouter><AuthProvider><Auth mode="login" /></AuthProvider></MemoryRouter>)
  fireEvent.change(screen.getByLabelText(/Email address/i), { target: { value: 'test@example.com' } })
  fireEvent.click(screen.getByRole('button', { name: 'Log in' }))
  expect(screen.getByRole('alert')).toHaveTextContent('at least 6')
})
test('protected route redirects guests', async () => {
  render(<MemoryRouter initialEntries={['/private']}><AuthProvider><Routes><Route path="/private" element={<RequireAuth>Private</RequireAuth>} /><Route path="/login" element={<p>Login destination</p>} /></Routes></AuthProvider></MemoryRouter>)
  expect(await screen.findByText('Login destination')).toBeInTheDocument()
})
