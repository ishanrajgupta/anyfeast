import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import OnboardingFlow from './components/OnboardingFlow'
import Dashboard from './pages/Dashboard'
import './App.css'

function App() {
  return (
    <Router>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <main id="main-content">
        <Routes>
          <Route path="/" element={<OnboardingFlow />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </Router>
  )
}

export default App
