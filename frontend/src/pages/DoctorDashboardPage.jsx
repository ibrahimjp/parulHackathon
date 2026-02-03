import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../lib/api";
import { useAuth } from "../lib/AuthContext";
import "./DoctorDashboardPage.css";

export function DoctorDashboardPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalPatients: 12,
    todayAppointments: 4,
    pendingReports: 3,
    rating: 4.8
  });

  // Mock data for UI demo (replace with API calls later)
  const recentPatients = [
    { id: 1, name: "Rahul Sharma", severity: "High", condition: "Severe Migraine", time: "2m ago" },
    { id: 2, name: "Priya Patel", severity: "Medium", condition: "Viral Fever", time: "15m ago" },
    { id: 3, name: "Amit Kumar", severity: "Low", condition: "General Fatigue", time: "1h ago" },
    { id: 4, name: "Sneha Reddy", severity: "Medium", condition: "Cough & Cold", time: "2h ago" },
  ];

  const appointments = [
    { id: 1, name: "Vikram Singh", time: "10:00 AM", type: "Video Consultation" },
    { id: 2, name: "Anjali Gupta", time: "11:30 AM", type: "Follow up" },
    { id: 3, name: "Rohan Das", time: "02:00 PM", type: "Report Review" },
  ];

  useEffect(() => {
    // Simulate API fetch
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  const getSeverityClass = (severity) => {
    switch (severity.toLowerCase()) {
      case 'high': return 'severity-high';
      case 'medium': return 'severity-medium';
      case 'low': return 'severity-low';
      default: return 'severity-low';
    }
  };

  return (
    <div className="dd-container">
      <header className="dd-header">
        <h1 className="dd-welcome">Welcome back, Dr. {user?.name?.split(' ')[0] || "Doctor"} 👋</h1>
        <div className="dd-date">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
      </header>

      {/* Stats Grid */}
      <section className="dd-stats-grid">
        <div className="dd-stat-card">
          <div className="dd-stat-icon-wrapper" style={{ background: '#e0f2fe', color: '#0284c7' }}>
            👥
          </div>
          <div className="dd-stat-value">{stats.totalPatients}</div>
          <div className="dd-stat-label">Total Patients</div>
        </div>
        <div className="dd-stat-card">
          <div className="dd-stat-icon-wrapper" style={{ background: '#dcfce7', color: '#16a34a' }}>
            📅
          </div>
          <div className="dd-stat-value">{stats.todayAppointments}</div>
          <div className="dd-stat-label">Appointments Today</div>
        </div>
        <div className="dd-stat-card">
          <div className="dd-stat-icon-wrapper" style={{ background: '#ffedd5', color: '#ea580c' }}>
            📝
          </div>
          <div className="dd-stat-value">{stats.pendingReports}</div>
          <div className="dd-stat-label">Pending Reports</div>
        </div>
        <div className="dd-stat-card">
          <div className="dd-stat-icon-wrapper" style={{ background: '#fae8ff', color: '#d946ef' }}>
            ⭐
          </div>
          <div className="dd-stat-value">{stats.rating}</div>
          <div className="dd-stat-label">Patient Rating</div>
        </div>
      </section>

      <div className="dd-content-grid">
        {/* Recent Patients */}
        <div className="dd-section">
          <div className="dd-section-header">
            <h3 className="dd-section-title">Recent Patient Inquiries</h3>
            <Link to="/doctor-chats" className="dd-section-action">View all</Link>
          </div>

          <div className="dd-patient-list">
            {recentPatients.map(patient => (
              <div key={patient.id} className="dd-patient-card" onClick={() => navigate('/doctor-chats')}>
                <div className="dd-patient-info">
                  <div className="dd-patient-avatar">
                    {patient.name.charAt(0)}
                  </div>
                  <div className="dd-patient-details">
                    <h4>{patient.name}</h4>
                    <p>{patient.condition} • {patient.time}</p>
                  </div>
                </div>
                <div className={`dd-severity-tag ${getSeverityClass(patient.severity)}`}>
                  {patient.severity} Priority
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Appointments */}
        <div className="dd-section">
          <div className="dd-section-header">
            <h3 className="dd-section-title">Today's Schedule</h3>
            <span className="dd-section-action">Calendar</span>
          </div>

          <div className="dd-appointments-list">
            {appointments.length > 0 ? (
              appointments.map(apt => (
                <div key={apt.id} className="dd-patient-card" style={{ cursor: 'default' }}>
                  <div className="dd-patient-info">
                    <div className="dd-appointment-time">{apt.time}</div>
                    <div className="dd-patient-details">
                      <h4>{apt.name}</h4>
                      <p>{apt.type}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="dd-empty-state">No appointments today</div>
            )}
          </div>

          <div style={{ marginTop: 'auto', paddingTop: '24px' }}>
            <button
              style={{
                width: '100%',
                padding: '12px',
                background: '#2ca6a4',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontWeight: '700',
                cursor: 'pointer'
              }}
              onClick={() => alert('Start Consultation Flow (Demo)')}
            >
              Start Instant Consultation
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
