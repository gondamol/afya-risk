import { Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Assess } from './pages/Assess'
import { Dashboard } from './pages/Dashboard'
import { Login } from './pages/Login'
import { MemberDetail } from './pages/MemberDetail'
import { MemberList } from './pages/MemberList'
import { Register } from './pages/Register'
import { Saved } from './pages/Saved'
import { SupervisorDashboard } from './pages/SupervisorDashboard'

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/assess"
        element={
          <ProtectedRoute>
            <Assess />
          </ProtectedRoute>
        }
      />
      <Route
        path="/assess/:memberId"
        element={
          <ProtectedRoute>
            <Assess />
          </ProtectedRoute>
        }
      />
      <Route
        path="/members"
        element={
          <ProtectedRoute>
            <MemberList />
          </ProtectedRoute>
        }
      />
      <Route
        path="/member/:memberId"
        element={
          <ProtectedRoute>
            <MemberDetail />
          </ProtectedRoute>
        }
      />
      <Route
        path="/supervisor"
        element={
          <ProtectedRoute roles={['supervisor', 'admin']}>
            <SupervisorDashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/saved"
        element={
          <ProtectedRoute>
            <Saved />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}
