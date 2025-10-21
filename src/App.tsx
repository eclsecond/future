import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Courses from './pages/Courses'
import Contact from './pages/Contact'
import Admin from './pages/Admin'
import Signup from './pages/Signup'
import Login from './pages/Login'
import Math from './pages/Math'
import Science from './pages/Science'
import Robot from './pages/Robot'
import AICoding from './pages/AICoding'
import CodingDrone from './pages/CodingDrone'

function App() {
  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true
      }}
    >
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/math" element={<Math />} />
            <Route path="/science" element={<Science />} />
            <Route path="/robot" element={<Robot />} />
            <Route path="/ai-coding" element={<AICoding />} />
            <Route path="/coding-drone" element={<CodingDrone />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App
