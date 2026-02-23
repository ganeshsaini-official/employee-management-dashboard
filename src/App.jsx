import { Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import List from './pages/List'
import Details from './pages/Details'
import PhotoResult from './pages/PhotoResult'
import BarChartPage from './pages/BarChartPage'
import MapPage from './pages/MapPage'

function App() {
  return (
    <AuthProvider>
      <div className="min-h-screen">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
          
          <Route element={<ProtectedRoute />}>
            <Route path="/list" element={<List />} />
            <Route path="/details/:id" element={<Details />} />
            <Route path="/photo-result" element={<PhotoResult />} />
            <Route path="/chart" element={<BarChartPage />} />
            <Route path="/map" element={<MapPage />} />
          </Route>
        </Routes>
      </div>
    </AuthProvider>
  )
}

export default App