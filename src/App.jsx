import { HashRouter, Routes, Route } from 'react-router-dom'
import { FriendsProvider, useFriends } from './context/FriendsContext.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Toast from './components/Toast.jsx'
import Home from './pages/Home.jsx'
import FriendDetail from './pages/FriendDetail.jsx'
import Timeline from './pages/Timeline.jsx'
import Stats from './pages/Stats.jsx'
import NotFound from './pages/NotFound.jsx'

function AppContent() {
  const { toast } = useFriends()

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/friend/:id" element={<FriendDetail />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <Toast message={toast?.message} />
    </div>
  )
}

export default function App() {
  return (
    <FriendsProvider>
      <HashRouter>
        <AppContent />
      </HashRouter>
    </FriendsProvider>
  )
}
