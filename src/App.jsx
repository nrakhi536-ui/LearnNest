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
import Governments from './pages/Governments'
import Home from './pages/Home'
import Learn from './pages/Learn'
import MyLearning from './pages/MyLearning'
import Universities from './pages/Universities'

function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])

  return null
}

export default function App() {
  return (
    <AuthProvider>
      <LearningProvider>
        <HashRouter>
          <ScrollToTop />
          <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
            <Navbar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/business" element={<Business />} />
                <Route path="/courses" element={<Courses />} />
                <Route path="/courses/:slug" element={<CourseDetail />} />
                <Route path="/my-learning" element={<MyLearning />} />
                <Route path="/learn/:slug" element={<Learn />} />
                <Route path="/universities" element={<Universities />} />
                <Route path="/governments" element={<Governments />} />
                <Route path="*" element={<Home />} />
              </Routes>
            </main>
            <Footer />
          </div>
          <AuthModal />
        </HashRouter>
      </LearningProvider>
    </AuthProvider>
  )
}
