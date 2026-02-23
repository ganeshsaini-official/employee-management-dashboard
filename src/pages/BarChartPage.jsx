import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts'
import { fetchEmployees } from '../services/api'

const BarChartPage = () => {
  const [chartData, setChartData] = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    loadChartData()
  }, [])

  const loadChartData = async () => {
    try {
      const data = await fetchEmployees()

      if (!Array.isArray(data)) {
        setChartData([])
        return
      }

      const firstTen = data.slice(0, 10).map(emp => ({
        name: emp.name ? emp.name.split(' ')[0] : 'N/A',
        salary: emp.salary ? Math.round(emp.salary / 1000) : 0,
        fullName: emp.name || 'Unknown'
      }))

      setChartData(firstTen)

    } catch (error) {
      setChartData([])
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="chart-loading">
        <div className="chart-loader"></div>
      </div>
    )
  }

  return (
    <div className="chart-page">
      <div className="chart-container-box">

        <div className="chart-header">
          <h1>Employee Salary Chart</h1>
          <button
            onClick={() => navigate('/list')}
            className="back-btn"
          >
            Back to List
          </button>
        </div>

        <p className="chart-subtitle">
          First 10 Employees - Salary in Thousands ($K)
        </p>

        <div className="chart-wrapper">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis
                label={{
                  value: 'Salary ($K)',
                  angle: -90,
                  position: 'insideLeft'
                }}
              />
              <Tooltip
                formatter={(value) => [`$${value}K`, 'Salary']}
                labelFormatter={(label) => `Employee: ${label}`}
              />
              <Legend />
              <Bar
                dataKey="salary"
                fill="#3b82f6"
                name="Salary (in $K)"
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="employee-mini-grid">
          {chartData.map((emp, index) => (
            <div key={index} className="mini-card">
              <p className="mini-name">{emp.name}</p>
              <p className="mini-salary">${emp.salary}K</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default BarChartPage