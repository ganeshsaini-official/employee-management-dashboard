import React, { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Webcam from 'react-webcam'
import { fetchEmployees } from '../services/api'

const Details = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [employee, setEmployee] = useState(null)
  const [loading, setLoading] = useState(true)
  const [showCamera, setShowCamera] = useState(false)
  const webcamRef = useRef(null)

  useEffect(() => {
    loadEmployee()
  }, [id])

  const loadEmployee = async () => {
    try {
      const data = await fetchEmployees()
      const emp = data.find(e => e.id.toString() === id)
      setEmployee(emp)
    } catch (error) {
      console.error('Error loading employee:', error)
    } finally {
      setLoading(false)
    }
  }

  const capturePhoto = () => {
    const imageSrc = webcamRef.current.getScreenshot()
    navigate('/photo-result', { state: { photo: imageSrc, employee } })
  }

  if (loading) {
    return (
      <div className="details-loading">
        <div className="details-loader"></div>
      </div>
    )
  }

  if (!employee) {
    return (
      <div className="details-loading">
        <div className="not-found-box">
          <h2>Employee not found</h2>
          <button onClick={() => navigate('/list')}>
            Back to List
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="details-page">
      <div className="details-card">

        <button
          className="back-link"
          onClick={() => navigate('/list')}
        >
          ← Back to List
        </button>

        <h1 className="details-title">Employee Details</h1>

        <div className="details-info">

          <div className="info-row">
            <label>Name</label>
            <p>{employee.name}</p>
          </div>

          <div className="info-row">
            <label>Position</label>
            <p>{employee.position} years</p>
          </div>

          <div className="info-row">
            <label>Salary</label>
            <p className="salary">
              ${employee.salary?.toLocaleString()}
            </p>
          </div>

          <div className="info-row">
            <label>City</label>
            <p>{employee.city || 'Not specified'}</p>
          </div>

          <div className="info-row">
            <label>Extension</label>
            <p>{employee.extension || 'Not specified'}</p>
          </div>
        </div>

        {!showCamera ? (
          <button
            className="capture-btn"
            onClick={() => setShowCamera(true)}
          >
            Capture Photo
          </button>
        ) : (
          <div className="camera-section">
            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              className="webcam-view"
            />

            <div className="camera-buttons">
              <button className="take-btn" onClick={capturePhoto}>
                Take Photo
              </button>

              <button
                className="cancel-btn"
                onClick={() => setShowCamera(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default Details