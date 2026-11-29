import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { unifiedStore } from "../services/unifiedIncidentService";

interface SecuritySidebarProps {
  activeTab?: string;
}

export const SecuritySidebar: React.FC<SecuritySidebarProps> = () => {
  const navigate = useNavigate();
  const [openCount, setOpenCount] = useState(0);

  useEffect(() => {
    const update = () => {
      const all = unifiedStore.getAll();
      const count = all.filter((i) => i.status !== "RESOLVED").length;
      setOpenCount(count);
    };
    update();
    return unifiedStore.subscribe(update);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("campusshield_security_officer");
    navigate("/login?role=security");
  };

  return (
    <aside className="security-sidebar">
      <div className="sidebar-logo" onClick={() => navigate("/security/dashboard")} style={{ cursor: "pointer" }}>
        <div className="logo-shield">🛡️</div>
        <div>
          <h2>CampusShield</h2>
          <span>Security Portal</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        <NavLink
          to="/security/dashboard"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <span>⌂</span>
          Dashboard
        </NavLink>

        <NavLink
          to="/security/incidents"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <span>🚨</span>
          Incidents
          {openCount > 0 && <span className="nav-badge">{openCount}</span>}
        </NavLink>

        <NavLink
          to="/security/notifications"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <span>🔔</span>
          Notifications
          <span className="nav-badge notification">2</span>
        </NavLink>

        <NavLink
          to="/security/profile"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <span>👤</span>
          Profile
        </NavLink>
      </nav>

      <div className="sidebar-bottom">
        <NavLink
          to="/security/settings"
          className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
        >
          <span>⚙️</span>
          Settings
        </NavLink>

        <button
          onClick={handleLogout}
          className="nav-item logout"
          style={{ background: "none", border: "none", width: "100%", textAlign: "left", cursor: "pointer", color: "inherit", font: "inherit" }}
        >
          <span>↪</span>
          Logout
        </button>
      </div>
    </aside>
  );
};

export default SecuritySidebar;
