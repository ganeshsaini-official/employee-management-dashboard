import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchEmployees } from "../services/api";
import { useAuth } from "../context/AuthContext";

const List = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { logout } = useAuth();

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const data = await fetchEmployees();
      setEmployees(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Failed to load employees");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="list-loading">
        <div className="list-loader"></div>
      </div>
    );
  }

  return (
    <div className="list-page">

      {/* Header */}
      <div className="list-header">
        <div className="list-header-content">
          <h1 className="list-title">
            Employee Directory
          </h1>

          <div className="header-buttons">
            <button
              className="btn-chart"
              onClick={() => navigate("/chart")}
            >
              View Chart
            </button>

            <button
              className="btn-map"
              onClick={() => navigate("/map")}
            >
              View Map
            </button>

            <button
              className="btn-logout"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="list-container">

        {error && (
          <div className="list-error">
            {error}
          </div>
        )}

        <div className="employee-grid">
          {employees.map((emp) => (
            <div
              key={emp.id}
              onClick={() => navigate(`/details/${emp.id}`)}
              className="employee-card"
            >
              <h3>{emp.name}</h3>
              <p>Position: {emp.position}</p>
              <p>City: {emp.city}</p>
              <p>Extension: {emp.extension}</p>

              <p className="salary">
                Salary: ${emp.salary?.toLocaleString()}
              </p>
              <p className="joining-date">
                Joined: {emp.joiningDate}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default List;