import { Routes, Route, useLocation } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Packages from './pages/Packages'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Signup from './pages/Signup'
import AdminLogin from './pages/admin/AdminLogin'
import AdminLayout from './pages/admin/AdminLayout'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminEventPlanner from './pages/admin/AdminEventPlanner'
import AdminCompletedEvents from './pages/admin/AdminCompletedEvents'
import AdminReviews from './pages/admin/AdminReviews'
import AdminActivityLog from './pages/admin/AdminActivityLog'

function App() {
  const location = useLocation()
  const isAdminRoute = location.pathname.startsWith('/admin')

  return (
    <div
      className={`min-h-screen flex flex-col ${
        isAdminRoute ? 'bg-slate-50 text-slate-900' : 'bg-[#1a1a1a] text-white'
      }`}
    >
      {!isAdminRoute && <NavBar />}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signin" element={<Signup />} />
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/packages" element={<Packages />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminDashboard />} />
            <Route path="planner" element={<AdminEventPlanner />} />
            <Route path="completed" element={<AdminCompletedEvents />} />
            <Route path="reviews" element={<AdminReviews />} />
            <Route path="activity" element={<AdminActivityLog />} />
          </Route>
          <Route path="*" element={<Login />} />
        </Routes>
      </div>
      {!isAdminRoute && <Footer />}
    </div>
  )
}

export default App
