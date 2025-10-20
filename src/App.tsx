import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import SOSButton from './components/SOSButton'
import Landing from './pages/Landing'
import Home from './pages/Home'
import ShelterLocator from './pages/ShelterLocator'
import EvacuationRoutes from './pages/EvacuationRoutes'
import AlertsDashboard from './pages/AlertsDashboard'
import CommunityReporting from './pages/CommunityReporting'
import { AppProvider } from './context/AppContext'

function App() {
  const handleSOS = () => {
    alert('SOS Emergency triggered! (Mock - backend integration needed)')
  }

  return (
    <AppProvider>
      <Router>
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:p-2 focus:bg-blue-600 focus:text-white">
          Skip to main content
        </a>
        <NavBar />
        <div id="main" className="min-h-screen pb-12">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/landing" element={<Landing />} />
            <Route path="/shelters" element={<ShelterLocator />} />
            <Route path="/routes" element={<EvacuationRoutes />} />
            <Route path="/alerts" element={<AlertsDashboard />} />
            <Route path="/report" element={<CommunityReporting />} />
          </Routes>
        </div>
        <Footer />
        <SOSButton onActivate={handleSOS} />
      </Router>
    </AppProvider>
  )
}

export default App
