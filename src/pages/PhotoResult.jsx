import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

const PhotoResult = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { photo, employee } = location.state || {}

  if (!photo) {
    return (
      <div className="photo-wrapper center-content">
        <div className="photo-card">
          <h2 className="photo-title">No photo captured</h2>
          <button
            onClick={() => navigate('/list')}
            className="photo-btn primary-btn"
          >
            Back to List
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="photo-wrapper">
      <div className="photo-container">
        <div className="photo-card">
          <h1 className="photo-heading">Captured Photo</h1>

          <p className="employee-text">
            Employee: {employee?.name}
          </p>

          <img
            src={photo}
            alt="Captured"
            className="photo-image"
          />

          <div className="photo-buttons">
            <button
              onClick={() => navigate(`/details/${employee?.id}`)}
              className="photo-btn primary-btn"
            >
              Back to Details
            </button>

            <button
              onClick={() => navigate('/list')}
              className="photo-btn secondary-btn"
            >
              Go to List
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PhotoResult