import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useAuth } from '../context/AuthContext.jsx'
import { loadMoodHistory } from '../store/moodSlice.js'
import { NavLink, Outlet } from 'react-router-dom'
export default function DashboardLayout() {
  const dispatch = useDispatch()
  const { currentUser } = useAuth()
  useEffect(() => { dispatch(loadMoodHistory(currentUser.id)) }, [dispatch, currentUser.id])
  return <div className="container"><nav aria-label="Dashboard navigation" className="extra-actions"><NavLink end to="/dashboard">Overview</NavLink><NavLink to="/dashboard/profile">Profile</NavLink></nav><Outlet /></div>
}
