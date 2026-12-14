import { lazy, Suspense } from 'react'

import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import RequireAuth from './components/RequireAuth.jsx'
const Home = lazy(() => import('./pages/Home.jsx'))
const About = lazy(() => import('./pages/About.jsx'))
const Mood = lazy(() => import('./pages/Mood.jsx'))
const Breathing = lazy(() => import('./pages/Breathing.jsx'))
const Auth = lazy(() => import('./pages/Auth.jsx'))
const Profile = lazy(() => import('./pages/Profile.jsx'))
const Journal = lazy(() => import('./pages/Journal.jsx'))

const Wellness = lazy(() => import('./pages/Wellness.jsx'))
const Dashboard = lazy(() => import('./pages/Dashboard.jsx'))
const JournalDetails = lazy(() => import('./pages/JournalDetails.jsx'))
import DashboardLayout from './components/DashboardLayout.jsx'

function App() {
  return (
    <>
      <Navbar />

      <main><Suspense fallback={<p role="status">Loading page…</p>}><Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/mood" element={<Mood />} />
        <Route path="/breathing" element={<Breathing />} />

        <Route path="/login" element={<Auth mode="login" />} />
        <Route path="/signup" element={<Auth mode="signup" />} />

        <Route path="/wellness" element={<Wellness />} />
        <Route path="/profile" element={<Navigate to="/dashboard/profile" replace />} />
        <Route path="/dashboard" element={<RequireAuth><DashboardLayout /></RequireAuth>}>
          <Route index element={<Dashboard />} />
          <Route path="profile" element={<Profile />} />
        </Route>
        <Route path="/journal/:id" element={<RequireAuth><JournalDetails /></RequireAuth>} />

        <Route
          path="/journal"
          element={
            <RequireAuth>
              <Journal />
            </RequireAuth>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes></Suspense></main>
    </>
  )
}

export default App
