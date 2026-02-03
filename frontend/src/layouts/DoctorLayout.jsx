import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../lib/AuthContext.jsx";
import { useEffect } from "react";
import "./DoctorLayout.css";

export function DoctorLayout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    // Redirect if not a doctor
    useEffect(() => {
        if (!user || user.role !== "doctor") {
            navigate("/doctor-login");
        }
    }, [user, navigate]);

    if (!user) return null; // Avoid flickering

    return (
        <div className="doctor-layout">
            {/* Sidebar */}
            <aside className="doctor-sidebar">
                <div className="doctor-brand">
                    <div className="doctor-brand-mark" aria-hidden="true" />
                    <div className="doctor-brand-text">SympAI Doctor</div>
                </div>

                <nav className="doctor-nav">
                    <NavLink to="/doctor" className={({ isActive }) => `doctor-nav-item ${isActive ? "active" : ""}`} end>
                        <div className="doctor-nav-icon">📊</div>
                        Dashboard
                    </NavLink>
                    <NavLink to="/doctor-chats" className={({ isActive }) => `doctor-nav-item ${isActive ? "active" : ""}`}>
                        <div className="doctor-nav-icon">💬</div>
                        Patient Chats
                    </NavLink>
                    <div className="doctor-nav-item" style={{ opacity: 0.5, cursor: "not-allowed" }} title="Coming Soon">
                        <div className="doctor-nav-icon">📅</div>
                        Appointments
                    </div>
                    <div className="doctor-nav-item" style={{ opacity: 0.5, cursor: "not-allowed" }} title="Coming Soon">
                        <div className="doctor-nav-icon">👥</div>
                        Patients List
                    </div>
                </nav>

                <div className="doctor-sidebar-footer">
                    <div className="doctor-profile-preview" onClick={() => navigate("/profile")}>
                        <div className="doctor-avatar-small">
                            {(user.name || "D").charAt(0).toUpperCase()}
                        </div>
                        <div className="doctor-info-small">
                            <div className="doctor-name-small">{user.name || "Doctor"}</div>
                            <div className="doctor-role-small">Specialist</div>
                        </div>
                    </div>
                    <button
                        onClick={() => {
                            logout();
                            navigate("/");
                        }}
                        style={{
                            marginTop: '12px',
                            width: '100%',
                            padding: '8px',
                            border: '1px solid #fee2e2',
                            background: '#fef2f2',
                            color: '#ef4444',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: '600'
                        }}
                    >
                        Sign Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="doctor-main">
                {/* Optional Header per page can go here or inside pages */}
                <div className="doctor-content-scrollable">
                    <Outlet />
                </div>
            </main>
        </div>
    );
}
