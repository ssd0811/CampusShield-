import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { unifiedStore, UnifiedIncident } from "../services/unifiedIncidentService";
import SecuritySidebar from "./SecuritySidebar";
import "./SecurityDashboard.css";

export const SecurityDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [incidents, setIncidents] = useState<UnifiedIncident[]>([]);
  const [isOnDuty, setIsOnDuty] = useState(true);
  const [officerName, setOfficerName] = useState("SDMCET Security Control");
  const [badgeNumber, setBadgeNumber] = useState("CS-892");

  useEffect(() => {
    const rawOfficer = localStorage.getItem("campusshield_security_officer");
    if (rawOfficer) {
      try {
        const parsed = JSON.parse(rawOfficer);
        if (parsed.name) setOfficerName(parsed.name);
        if (parsed.badgeNumber) setBadgeNumber(parsed.badgeNumber);
      } catch (e) {
        console.error(e);
      }
    }

    const loadData = () => {
      setIncidents(unifiedStore.getAll());
    };
    loadData();
    return unifiedStore.subscribe(loadData);
  }, []);

  const newCount = incidents.filter((i) => i.status === "REPORTED" || i.status === "RECEIVED").length;
  const activeCount = incidents.filter((i) => i.status === "ASSIGNED" || i.status === "IN PROGRESS").length;
  const resolvedCount = incidents.filter((i) => i.status === "RESOLVED").length;

  const urgentAlerts = incidents
    .filter((i) => i.status !== "RESOLVED")
    .sort((a, b) => {
      const pMap: Record<string, number> = { Critical: 4, High: 3, Medium: 2, Low: 1 };
      return (pMap[b.priority] || 0) - (pMap[a.priority] || 0);
    })
    .slice(0, 3);

  const getPriorityClass = (priority: string) => {
    switch (priority.toLowerCase()) {
      case "critical":
        return "critical";
      case "high":
        return "high";
      case "medium":
        return "medium";
      default:
        return "low";
    }
  };

  const getCategoryIcon = (category: string) => {
    if (category.toLowerCase().includes("fire")) return "🔥";
    if (category.toLowerCase().includes("medical")) return "🏥";
    if (category.toLowerCase().includes("electric")) return "⚡";
    if (category.toLowerCase().includes("leak") || category.toLowerCase().includes("water")) return "💧";
    return "🚨";
  };

  const toggleDuty = () => {
    setIsOnDuty(!isOnDuty);
  };

  return (
    <div className="security-dashboard">
      <SecuritySidebar activeTab="dashboard" />

      {/* Main Content */}
      <main className="dashboard-main">
        {/* Header */}
        <header className="dashboard-header">
          <div>
            <p className="dashboard-date">
              {new Date().toLocaleDateString("en-US", {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric",
              }).toUpperCase()}
            </p>
            <h1>Good afternoon, Officer {officerName.split(" ")[0]} 👋</h1>
            <p className="header-subtitle">
              Campus Emergency Grid is active. Ready to respond to all dispatch calls.
            </p>
          </div>

          <div className="header-actions">
            <button
              className="notification-button"
              onClick={() => navigate("/security/notifications")}
              title="Notifications"
            >
              🔔
              {newCount > 0 && <span></span>}
            </button>

            <div
              className="officer-profile"
              onClick={() => navigate("/security/profile")}
              style={{ cursor: "pointer" }}
            >
              <div className="officer-avatar">RS</div>
              <div>
                <strong>{officerName}</strong>
                <small>Badge #{badgeNumber}</small>
              </div>
            </div>
          </div>
        </header>

        {/* Duty Status */}
        <div className="duty-status">
          <div className="status-left">
            <span
              className="online-dot"
              style={{ background: isOnDuty ? "#10b981" : "#f59e0b" }}
            ></span>
            <div>
              <strong>{isOnDuty ? "You are On Duty" : "Standby / Off Duty"}</strong>
              <p>
                {isOnDuty
                  ? "Available to receive direct student emergency dispatches"
                  : "Notifications muted for tactical rest break"}
              </p>
            </div>
          </div>

          <button
            className="status-button"
            onClick={toggleDuty}
            style={{ cursor: "pointer" }}
          >
            {isOnDuty ? "On Duty ▾" : "Off Duty ▾"}
          </button>
        </div>

        {/* Statistics */}
        <section className="stats-grid">
          <div className="stat-card" onClick={() => navigate("/security/incidents")} style={{ cursor: "pointer" }}>
            <div className="stat-icon new-icon">🚨</div>
            <div>
              <span>New Incidents</span>
              <strong>{String(newCount).padStart(2, "0")}</strong>
            </div>
            <small className="stat-change">Needs response</small>
          </div>

          <div className="stat-card" onClick={() => navigate("/security/incidents")} style={{ cursor: "pointer" }}>
            <div className="stat-icon active-icon">◷</div>
            <div>
              <span>In Progress</span>
              <strong>{String(activeCount).padStart(2, "0")}</strong>
            </div>
            <small className="stat-change">Currently active</small>
          </div>

          <div className="stat-card" onClick={() => navigate("/security/incidents")} style={{ cursor: "pointer" }}>
            <div className="stat-icon resolved-icon">✓</div>
            <div>
              <span>Resolved</span>
              <strong>{String(resolvedCount).padStart(2, "0")}</strong>
            </div>
            <small className="stat-change">Total secured</small>
          </div>
        </section>

        {/* Content Grid */}
        <div className="dashboard-content">
          {/* Emergency Alerts */}
          <section className="incidents-section">
            <div className="section-heading">
              <div>
                <h2>Active Emergency Alerts</h2>
                <p>Prioritized incidents requiring field coordination</p>
              </div>
              <button className="view-all" onClick={() => navigate("/security/incidents")}>
                View all ({incidents.length}) →
              </button>
            </div>

            {urgentAlerts.length === 0 ? (
              <div style={{ padding: "32px", textAlign: "center", background: "#fff", borderRadius: "12px", border: "1px dashed #e2e8f0" }}>
                <p style={{ color: "#64748b", fontWeight: 600 }}>All campus sectors clear. No active alerts.</p>
              </div>
            ) : (
              urgentAlerts.map((incident) => (
                <div key={incident.id} className={`emergency-card ${getPriorityClass(incident.priority)}`}>
                  <div className="incident-top">
                    <div className="incident-type">
                      <div className="incident-icon">{getCategoryIcon(incident.category)}</div>
                      <div>
                        <span className={`priority ${getPriorityClass(incident.priority)}-text`}>
                          {incident.priority.toUpperCase()}
                        </span>
                        <h3>{incident.category || incident.title}</h3>
                      </div>
                    </div>
                    <span className="incident-time">{incident.id}</span>
                  </div>

                  <p className="incident-description">{incident.title}</p>
                  <p style={{ fontSize: "12px", color: "#64748b", margin: "4px 0 10px 0" }}>
                    {incident.description.slice(0, 100)}...
                  </p>

                  <div className="incident-location">
                    <span>📍</span>
                    <span>{incident.location.buildingOrArea} • {incident.location.roomOrArea}</span>
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "12px" }}>
                    <span style={{ fontSize: "11px", fontWeight: 700, padding: "3px 8px", borderRadius: "6px", background: "#f1f5f9", color: "#334155" }}>
                      STATUS: {incident.status}
                    </span>
                    <button
                      className="incident-button"
                      onClick={() => navigate(`/security/incidents/${incident.id}`)}
                    >
                      View Incident →
                    </button>
                  </div>
                </div>
              ))
            )}
          </section>

          {/* Right Column */}
          <aside className="dashboard-right">
            {/* Campus Overview */}
            <section className="overview-card">
              <div className="section-heading">
                <div>
                  <h2>Campus Overview</h2>
                  <p>Command center telemetry</p>
                </div>
              </div>

              <div className="campus-status">
                <div className="campus-status-icon">✓</div>
                <div>
                  <strong>Campus Perimeter Monitored</strong>
                  <p>All emergency gates operational</p>
                </div>
              </div>

              <div className="overview-row">
                <span>Response Officers</span>
                <strong>14 Active Units</strong>
              </div>

              <div className="overview-row">
                <span>Open Incidents</span>
                <strong>{newCount + activeCount} Pending</strong>
              </div>

              <div className="overview-row">
                <span>Dispatch Channel</span>
                <strong>Channel 4 (Primary)</strong>
              </div>
            </section>

            {/* Quick Actions */}
            <section className="activity-card" style={{ marginTop: "20px" }}>
              <div className="section-heading">
                <div>
                  <h2>Recent Log Activity</h2>
                  <p>Field dispatches & resolutions</p>
                </div>
              </div>

              {incidents.slice(0, 3).map((item, idx) => (
                <div key={item.id} className="activity-item">
                  <span
                    className={`activity-dot ${
                      item.status === "RESOLVED"
                        ? "green"
                        : item.priority === "Critical"
                        ? "red"
                        : "orange"
                    }`}
                  ></span>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.location.buildingOrArea}</p>
                    <small>{item.status} • {item.id}</small>
                  </div>
                </div>
              ))}
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default SecurityDashboard;
