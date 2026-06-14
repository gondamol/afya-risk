import { Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from './components/ProtectedRoute'
import { Assess } from './pages/Assess'
import { Dashboard } from './pages/Dashboard'
import { EditMember } from './pages/EditMember'
import { Find } from './pages/Find'
import { Learn } from './pages/Learn'
import { LearnTopic } from './pages/LearnTopic'
import { Login } from './pages/Login'
import { MemberDetail } from './pages/MemberDetail'
import { MemberList } from './pages/MemberList'
import { More } from './pages/More'
import { Coach } from './pages/Coach'
import { PublicLibrary } from './pages/PublicLibrary'
import { PublicTopic } from './pages/PublicTopic'
import { Register } from './pages/Register'
import { Saved } from './pages/Saved'
import { SelfAccount } from './pages/SelfAccount'
import { SelfHome } from './pages/SelfHome'
import { SelfResult } from './pages/SelfResult'
import { SelfScreen } from './pages/SelfScreen'
import { SupervisorDashboard } from './pages/SupervisorDashboard'
import { Landing } from './pages/site/Landing'
import { Science } from './pages/site/Science'
import { Insights } from './pages/site/Insights'
import { DocsHub, DocsTopic } from './pages/site/Docs'
import { Approach } from './pages/site/Approach'
import { Team } from './pages/site/Team'

function Protected({ children, roles }: { children: React.ReactNode; roles?: ('chp' | 'supervisor' | 'admin')[] }) {
  return <ProtectedRoute roles={roles}>{children}</ProtectedRoute>
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      {/* Public marketing & science site (Linda Afya) — no login. "/" is the
          public landing; the CHP app lives under "/app". */}
      <Route path="/" element={<Landing />} />
      <Route path="/about" element={<Navigate to="/" replace />} />
      <Route path="/science" element={<Science />} />
      <Route path="/approach" element={<Approach />} />
      <Route path="/team" element={<Team />} />
      <Route path="/insights" element={<Insights />} />
      <Route path="/docs" element={<DocsHub />} />
      <Route path="/docs/:topicId" element={<DocsTopic />} />
      {/* Public self-screening — no login required, data stays on device. */}
      <Route path="/screen" element={<SelfHome />} />
      <Route path="/screen/new" element={<SelfScreen />} />
      <Route path="/screen/result/:id" element={<SelfResult />} />
      <Route path="/library" element={<PublicLibrary />} />
      <Route path="/library/:topicId" element={<PublicTopic />} />
      <Route path="/coach" element={<Coach />} />
      <Route path="/screen/account" element={<SelfAccount />} />
      <Route path="/app" element={<Protected><Dashboard /></Protected>} />
      <Route path="/find" element={<Protected><Find /></Protected>} />
      <Route path="/assess" element={<Protected><Assess /></Protected>} />
      <Route path="/assess/:memberId" element={<Protected><Assess /></Protected>} />
      <Route path="/saved" element={<Protected><Saved /></Protected>} />
      <Route path="/members" element={<Protected><MemberList /></Protected>} />
      <Route path="/member/:memberId" element={<Protected><MemberDetail /></Protected>} />
      <Route path="/member/:memberId/edit" element={<Protected><EditMember /></Protected>} />
      <Route path="/learn" element={<Protected><Learn /></Protected>} />
      <Route path="/learn/:topicId" element={<Protected><LearnTopic /></Protected>} />
      <Route path="/more" element={<Protected><More /></Protected>} />
      <Route
        path="/supervisor"
        element={
          <Protected roles={['supervisor', 'admin']}>
            <SupervisorDashboard />
          </Protected>
        }
      />
    </Routes>
  )
}
