import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { unifiedStore, UnifiedIncident } from "../services/unifiedIncidentService";
import SecuritySidebar from "./SecuritySidebar";
import "./SecurityNotifications.css";

export const SecurityNotifications: React.FC = () => {
  const navigate = useNavigate();
  const [incidents, setIncidents] = useState<UnifiedIncident[]>([]);
  const [markedAllRead, setMarkedAllRead] = useState(false);

  useEffect(() => {
    const load = () => setIncidents(unifiedStore.getAll());
    load();
    return unifiedStore.subscribe(load);
  }, []);

  const alerts = incidents.slice(0, 5).map((inc, i) => ({
    id: `notif_${inc.id}_${i}`,
    incidentId: inc.id,
    title: `${inc.priority.toUpperCase()} Alert: ${inc.title}`,
    description: `Reported at ${inc.location.buildingOrArea} by ${inc.studentName}. Status: ${inc.status}`,
    time: inc.createdAt,
    unread: !markedAllRead && (inc.status === "REPORTED" || inc.status === "IN PROGRESS"),
    priority: inc.priority,
  }));

  return (
    <div className="notifications-page">
      <SecuritySidebar activeTab="notifications" />

      <main className="notifications-main">
        <header className="notifications-header">
          <div>
            <p className="notifications-eyebrow">DISPATCH CENTER</p>
            <h1>Security Telemetry & Alerts</h1>
            <p className="notifications-subtitle">
              Live automated broadcasts, assigned incidents, and student emergency signals.
            </p>
          </div>

          <button
            className="mark-read-button"
            onClick={() => setMarkedAllRead(true)}
            style={{ cursor: "pointer" }}
          >
            Mark all as read
          </button>
        </header>

        <div className="notifications-list" style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "12px" }}>
          {alerts.map((alert) => (
            <div
              key={alert.id}
              onClick={() => navigate(`/security/incidents/${alert.incidentId}`)}
              style={{
                background: alert.unread ? "#eff6ff" : "#ffffff",
                border: alert.unread ? "1px solid #bfdbfe" : "1px solid #e2e8f0",
                borderRadius: "12px",
                padding: "16px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <span style={{ fontSize: "22px" }}>
                  {alert.priority === "Critical" ? "🚨" : alert.priority === "High" ? "⚡" : "🔔"}
                </span>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <strong style={{ fontSize: "14px", color: "#0f172a" }}>{alert.title}</strong>
                    {alert.unread && (
                      <span style={{ background: "#2563eb", color: "#fff", fontSize: "10px", fontWeight: 700, padding: "2px 6px", borderRadius: "4px" }}>
                        NEW
                      </span>
                    )}
                  </div>
                  <p style={{ fontSize: "13px", color: "#475569", margin: "3px 0 0 0" }}>
                    {alert.description}
                  </p>
                </div>
              </div>

              <div style={{ textAlign: "right" }}>
                <span style={{ fontSize: "12px", color: "#94a3b8" }}>{new Date(alert.time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                <span style={{ display: "block", fontSize: "12px", color: "#2563eb", fontWeight: 600, marginTop: "4px" }}>
                  View →
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default SecurityNotifications;
