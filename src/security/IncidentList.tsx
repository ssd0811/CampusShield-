import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { unifiedStore, UnifiedIncident, normalizeStatusToSecurity } from "../services/unifiedIncidentService";
import SecuritySidebar from "./SecuritySidebar";
import "./IncidentList.css";

export const IncidentList: React.FC = () => {
  const navigate = useNavigate();
  const [incidents, setIncidents] = useState<UnifiedIncident[]>([]);
  const [filter, setFilter] = useState<string>("all");
  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    const loadData = () => {
      setIncidents(unifiedStore.getAll());
    };
    loadData();
    return unifiedStore.subscribe(loadData);
  }, []);

  const getCategoryIcon = (category: string) => {
    if (category.toLowerCase().includes("fire")) return "🔥";
    if (category.toLowerCase().includes("medical")) return "🏥";
    if (category.toLowerCase().includes("electric")) return "⚡";
    if (category.toLowerCase().includes("leak") || category.toLowerCase().includes("water")) return "💧";
    return "🚨";
  };

  const filteredIncidents = incidents.filter((inc) => {
    const matchesSearch =
      inc.title.toLowerCase().includes(search.toLowerCase()) ||
      inc.id.toLowerCase().includes(search.toLowerCase()) ||
      inc.category.toLowerCase().includes(search.toLowerCase()) ||
      inc.location.buildingOrArea.toLowerCase().includes(search.toLowerCase()) ||
      inc.studentName.toLowerCase().includes(search.toLowerCase());

    if (!matchesSearch) return false;

    if (filter === "all") return true;
    if (filter === "critical") return inc.priority.toLowerCase() === "critical";
    if (filter === "high") return inc.priority.toLowerCase() === "high";
    if (filter === "new") return inc.status === "REPORTED" || inc.status === "RECEIVED";
    if (filter === "in_progress") return inc.status === "ASSIGNED" || inc.status === "IN PROGRESS";
    if (filter === "resolved") return inc.status === "RESOLVED";
    return true;
  });

  return (
    <div className="incident-list-page">
      <SecuritySidebar activeTab="incidents" />

      {/* Main Content */}
      <main className="incident-main">
        {/* Header */}
        <header className="incident-header">
          <div>
            <p className="incident-eyebrow">FIELD OPERATIONS</p>
            <h1>Campus Incidents Queue</h1>
            <p className="incident-subtitle">
              Monitor, triage, and respond to live emergencies across all campus buildings.
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <span style={{ fontSize: "12px", background: "#f1f5f9", padding: "6px 12px", borderRadius: "8px", fontWeight: 600, color: "#334155" }}>
              Total: {incidents.length} | Open: {incidents.filter((i) => i.status !== "RESOLVED").length}
            </span>
          </div>
        </header>

        {/* Filter Controls & Search */}
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "12px", margin: "20px 0" }}>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {[
              { id: "all", label: `All (${incidents.length})` },
              { id: "critical", label: "Critical" },
              { id: "high", label: "High" },
              { id: "new", label: "New / Reported" },
              { id: "in_progress", label: "In Progress" },
              { id: "resolved", label: "Resolved" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                style={{
                  padding: "8px 14px",
                  borderRadius: "8px",
                  border: filter === tab.id ? "1px solid #1e293b" : "1px solid #e2e8f0",
                  background: filter === tab.id ? "#1e293b" : "#ffffff",
                  color: filter === tab.id ? "#ffffff" : "#475569",
                  fontWeight: 600,
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ position: "relative", minWidth: "260px" }}>
            <input
              type="text"
              placeholder="Search by ID, keyword, building..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                width: "100%",
                padding: "8px 12px 8px 32px",
                borderRadius: "8px",
                border: "1px solid #cbd5e1",
                fontSize: "13px",
                outline: "none",
              }}
            />
            <span style={{ position: "absolute", left: "10px", top: "8px", color: "#94a3b8" }}>🔍</span>
          </div>
        </div>

        {/* Incidents Grid */}
        <div className="incident-grid" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "16px" }}>
          {filteredIncidents.length === 0 ? (
            <div style={{ gridColumn: "1 / -1", padding: "48px", textAlign: "center", background: "#fff", borderRadius: "12px", border: "1px dashed #cbd5e1" }}>
              <p style={{ color: "#64748b", fontWeight: 600, fontSize: "15px" }}>No incidents match the selected filter.</p>
            </div>
          ) : (
            filteredIncidents.map((incident) => {
              const secStatus = normalizeStatusToSecurity(incident.status);
              return (
                <div
                  key={incident.id}
                  className="incident-card"
                  onClick={() => navigate(`/security/incidents/${incident.id}`)}
                  style={{
                    background: "#ffffff",
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    padding: "18px",
                    cursor: "pointer",
                    transition: "transform 0.15s, box-shadow 0.15s",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 20px -4px rgba(0,0,0,0.08)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "none";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
                      <span style={{ fontSize: "12px", fontWeight: 700, color: "#64748b" }}>
                        {incident.id}
                      </span>
                      <span
                        style={{
                          fontSize: "11px",
                          fontWeight: 700,
                          padding: "3px 8px",
                          borderRadius: "6px",
                          textTransform: "uppercase",
                          background:
                            incident.priority === "Critical"
                              ? "#fee2e2"
                              : incident.priority === "High"
                              ? "#ffedd5"
                              : "#e0f2fe",
                          color:
                            incident.priority === "Critical"
                              ? "#dc2626"
                              : incident.priority === "High"
                              ? "#c2410c"
                              : "#0369a1",
                        }}
                      >
                        {incident.priority}
                      </span>
                    </div>

                    <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", marginBottom: "10px" }}>
                      <span style={{ fontSize: "24px" }}>{getCategoryIcon(incident.category)}</span>
                      <div>
                        <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#0f172a", margin: "0 0 4px 0", lineHeight: 1.3 }}>
                          {incident.title}
                        </h3>
                        <span style={{ fontSize: "12px", color: "#64748b" }}>
                          {incident.category}
                        </span>
                      </div>
                    </div>

                    <p style={{ fontSize: "13px", color: "#475569", lineHeight: 1.4, margin: "0 0 12px 0" }}>
                      {incident.description.slice(0, 110)}...
                    </p>

                    <div style={{ fontSize: "12px", color: "#334155", display: "flex", alignItems: "center", gap: "6px", marginBottom: "8px" }}>
                      <span>📍</span>
                      <strong style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                        {incident.location.buildingOrArea}
                      </strong>
                    </div>

                    <div style={{ fontSize: "11px", color: "#64748b" }}>
                      Reporter: {incident.studentName} ({incident.studentPhone || "No phone"})
                    </div>
                  </div>

                  <div style={{ marginTop: "14px", paddingTop: "12px", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 700,
                        padding: "4px 8px",
                        borderRadius: "6px",
                        background:
                          incident.status === "RESOLVED"
                            ? "#dcfce7"
                            : incident.status === "IN PROGRESS" || incident.status === "ASSIGNED"
                            ? "#e0e7ff"
                            : "#fef3c7",
                        color:
                          incident.status === "RESOLVED"
                            ? "#15803d"
                            : incident.status === "IN PROGRESS" || incident.status === "ASSIGNED"
                            ? "#4338ca"
                            : "#b45309",
                      }}
                    >
                      {incident.status}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/security/incidents/${incident.id}`);
                      }}
                      style={{
                        padding: "6px 12px",
                        background: "#0f172a",
                        color: "#fff",
                        border: "none",
                        borderRadius: "6px",
                        fontSize: "12px",
                        fontWeight: 600,
                        cursor: "pointer",
                      }}
                    >
                      Respond →
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </main>
    </div>
  );
};

export default IncidentList;
