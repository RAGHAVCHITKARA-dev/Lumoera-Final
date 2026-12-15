import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { AuthProvider } from '../context/AuthContext.jsx'
import { JournalProvider } from '../context/JournalContext.jsx'
import Journal from '../pages/Journal.jsx'

beforeEach(() => {
  localStorage.clear()
  localStorage.setItem('lumeora-demo-session', JSON.stringify({ id: 'test', name: 'Test' }))
})

function openJournal() {
  render(
    <MemoryRouter>
      <AuthProvider>
        <JournalProvider>
          <Journal />
        </JournalProvider>
      </AuthProvider>
    </MemoryRouter>
  )
}

function add() {
  fireEvent.change(screen.getByLabelText(/Entry title/i), {
    target: { value: 'My day' }
  })

  fireEvent.change(screen.getByLabelText(/Your thoughts/i), {
    target: { value: 'A wonderful day today' }
  })

  fireEvent.click(screen.getByRole('button', { name: /Save reflection/ }))
}

test('rejects short title', () => {
  openJournal()
  fireEvent.click(screen.getByRole('button', { name: /Save reflection/ }))
  expect(screen.getByRole('alert')).toHaveTextContent(/at least 3/)
})

test('adds and persists a reflection', () => {
  openJournal()
  add()

  expect(screen.getByRole('heading', { name: 'My day' })).toBeInTheDocument()
  expect(JSON.parse(localStorage.getItem('lumeora-journal-test'))[0].title).toBe('My day')
})

test('edits, searches and deletes a reflection', () => {
  openJournal()
  add()

  fireEvent.click(screen.getByRole('button', { name: 'Edit' }))

  fireEvent.change(screen.getByLabelText(/Entry title/i), {
    target: { value: 'Updated day' }
  })

  fireEvent.click(screen.getByRole('button', { name: 'Save changes' }))

  fireEvent.change(screen.getByLabelText('Search by title'), {
    target: { value: 'missing' }
  })

  expect(screen.getByText('No matching reflections.')).toBeInTheDocument()

  fireEvent.click(screen.getByRole('button', { name: 'Clear search' }))

  expect(screen.getByLabelText('Search by title')).toHaveFocus()

  fireEvent.click(screen.getByRole('button', { name: 'Delete Updated day' }))

  expect(screen.queryByRole('heading', { name: 'Updated day' })).not.toBeInTheDocument()
})