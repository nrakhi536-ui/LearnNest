import { useEffect } from 'react'
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom'
import AuthModal from './components/AuthModal'
import Footer from './components/Footer'
import Navbar from './components/Navbar'
import { AuthProvider } from './context/AuthContext'
import { LearningProvider } from './context/LearningContext'
import Business from './pages/Business'
import CourseDetail from './pages/CourseDetail'
import Courses from './pages/Courses'
import Degrees from './pages/Degrees'
import Governments from './pages/Governments'
import HelpCenter from './pages/HelpCenter'
import Home from './pages/Home'
import Learn from './pages/Learn'
import MyLearning from './pages/MyLearning'
import Onboarding from './pages/Onboarding'
import OrgDashboard from './pages/OrgDashboard'
import Plus from './pages/Plus'
import Profile from './pages/Profile'
import Purchases from './pages/Purchases'
import Universities from './pages/Universities'
import Updates from './pages/Updates'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

function AppLayout() {
  const { pathname } = useLocation()
  const isOnboarding = pathname === '/onboarding'

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      {!isOnboarding && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/business" element={<Business />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/courses/:slug" element={<CourseDetail />} />
          <Route path="/degrees" element={<Degrees />} />
          <Route path="/my-learning" element={<MyLearning />} />
          <Route path="/learn/:slug" element={<Learn />} />
          <Route path="/universities" element={<Universities />} />
          <Route path="/governments" element={<Governments />} />
          <Route path="/help-center" element={<HelpCenter />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/org-dashboard" element={<OrgDashboard />} />
          <Route path="/plus" element={<Plus />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/purchases" element={<Purchases />} />
          <Route path="/updates" element={<Updates />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      {!isOnboarding && <Footer />}
    </div>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <LearningProvider>
        <HashRouter>
          <ScrollToTop />
          <AppLayout />
          <AuthModal />
        </HashRouter>
      </LearningProvider>
    </AuthProvider>
  )
}
