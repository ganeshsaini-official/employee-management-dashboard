import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'
import L from 'leaflet'
import { fetchEmployees } from '../services/api'
import 'leaflet/dist/leaflet.css'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
})

const cityCoordinates = {
  Mumbai: [19.0760, 72.8777],
  Delhi: [28.6139, 77.2090],
  Bangalore: [12.9716, 77.5946],
  Hyderabad: [17.3850, 78.4867],
  Ahmedabad: [23.0225, 72.5714],
  Chennai: [13.0827, 80.2707],
  Kolkata: [22.5726, 88.3639],
  Pune: [18.5204, 73.8567],
  Jaipur: [26.9124, 75.7873],
  Lucknow: [26.8467, 80.9462],
}

const MapPage = () => {
  const [employees, setEmployees] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    loadEmployees()
  }, [])

  const loadEmployees = async () => {
    try {
      const data = await fetchEmployees()
      const employeesWithLocation = data.map(emp => ({
        ...emp,
        coordinates: cityCoordinates[emp.city] || [20.5937, 78.9629]
      }))
      setEmployees(employeesWithLocation)
    } catch (error) {
      console.error('Error loading employees:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="map-loading">
        <div className="map-loader"></div>
      </div>
    )
  }

  return (
    <div className="map-page">
      <div className="map-card">

        <div className="map-header">
          <div>
            <h1>Employee Locations Map</h1>
            <p>Cities where employees are located</p>
          </div>

          <button
            className="map-back-btn"
            onClick={() => navigate('/list')}
          >
            Back to List
          </button>
        </div>

        <div className="map-container">
          <MapContainer
            center={[20.5937, 78.9629]}
            zoom={5}
            className="leaflet-map"
          >
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution="&copy; OpenStreetMap contributors"
            />

            {employees.map((emp, index) =>
              emp.coordinates && (
                <Marker key={index} position={emp.coordinates}>
                  <Popup>
                    <div className="popup-content">
                      <h3>{emp.employee_name}</h3>
                      <p>Age: {emp.employee_age}</p>
                      <p>Salary: ${emp.employee_salary?.toLocaleString()}</p>
                      <p>City: {emp.city || 'Unknown'}</p>
                    </div>
                  </Popup>
                </Marker>
              )
            )}
          </MapContainer>
        </div>

        <div className="city-section">
          <h2>Employees by City</h2>

          <div className="city-grid">
            {Object.entries(
              employees.reduce((acc, emp) => {
                const city = emp.city || 'Unknown'
                acc[city] = (acc[city] || 0) + 1
                return acc
              }, {})
            ).map(([city, count]) => (
              <div key={city} className="city-card">
                <p className="city-name">{city}</p>
                <p className="city-count">
                  {count} employee{count > 1 ? 's' : ''}
                </p>
              </div>
            ))}
          </div>

        </div>

      </div>
    </div>
  )
}

export default MapPage