import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { unifiedStore, UnifiedIncident } from "../services/unifiedIncidentService";
import SecuritySidebar from "./SecuritySidebar";
import "./IncidentDetails.css";
import "./IncidentResponse.css";

export const IncidentDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [incident, setIncident] = useState<UnifiedIncident | null>(null);
  const [fieldNote, setFieldNote] = useState("");
  const [resolutionNote, setResolutionNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResolveModal, setShowResolveModal] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);

  useEffect(() => {
    const loadIncident = () => {
      if (!id) return;
      const found = unifiedStore.getById(id);
      setIncident(found || null);
    };
    loadIncident();
    return unifiedStore.subscribe(loadIncident);
  }, [id]);

  if (!incident) {
    return (
      <div className="incident-details-page">
        <SecuritySidebar activeTab="incidents" />
        <main className="incident-details-main" style={{ padding: "40px", textAlign: "center" }}>
          <h2>Incident Not Found</h2>
          <p>The requested incident ID "{id}" could not be located.</p>
          <button
            onClick={() => navigate("/security/incidents")}
            style={{ marginTop: "16px", padding: "8px 16px", background: "#0f172a", color: "#fff", borderRadius: "8px", border: "none", cursor: "pointer" }}
          >
            ← Return to Incidents
          </button>
        </main>
      </div>
    );
  }

  const officerName = "SDMCET Security Control Room";
  const badgeNumber = "CS-892";

  const showNotification = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(null), 4000);
  };

  const handleAccept = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      unifiedStore.assignSecurity(
        incident.id,
        {
          id: "SEC-102",
          name: officerName,
          badgeNumber: badgeNumber,
          phone: "0836-2447465",
        },
        "Officer Sharma acknowledged dispatch and is en route to scene."
      );
      setIsSubmitting(false);
      showNotification(`Incident ${incident.id} accepted. You are assigned as primary responder.`);
    }, 300);
  };

  const handleOnScene = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      unifiedStore.updateStatus(
        incident.id,
        "IN PROGRESS",
        `${officerName} arrived on scene. Perimeter assessed. Actively managing hazard.`,
        officerName
      );
      setIsSubmitting(false);
      showNotification(`Incident status updated to IN PROGRESS (On Scene).`);
    }, 300);
  };

  const handleResolve = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      unifiedStore.updateStatus(
        incident.id,
        "RESOLVED",
        resolutionNote.trim() || "Area secured, hazard cleared, and verified safe by on-scene officer.",
        officerName
      );
      setIsSubmitting(false);
      setShowResolveModal(false);
      setResolutionNote("");
      showNotification(`Incident ${incident.id} has been marked RESOLVED.`);
    }, 300);
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fieldNote.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      const all = unifiedStore.getAll();
      const idx = all.findIndex((i) => i.id === incident.id);
      if (idx !== -1) {
        const cur = all[idx];
        const newNotes = [...(cur.notes || []), `[${new Date().toLocaleTimeString()}] ${officerName}: ${fieldNote.trim()}`];
        all[idx] = { ...cur, notes: newNotes, updatedAt: new Date().toISOString() };
        unifiedStore.saveAll(all);
      }
      setFieldNote("");
      setIsSubmitting(false);
      showNotification("Field log entry recorded.");
    }, 200);
  };

  const isResolved = incident.status === "RESOLVED";
  const isNew = incident.status === "REPORTED" || incident.status === "RECEIVED";

  return (
    <div className="incident-details-page">
      <SecuritySidebar activeTab="incidents" />

      {/* Main Container */}
      <main className="incident-details-main">
        {/* Topbar */}
        <div className="details-topbar">
          <button className="back-button" onClick={() => navigate("/security/incidents")}>
            ← <span>Back to Incidents</span>
          </button>
          <span className="incident-id">Incident #{incident.id}</span>
        </div>

        {feedbackMsg && (
          <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", color: "#065f46", padding: "12px 18px", borderRadius: "8px", margin: "16px 0", fontWeight: 600, fontSize: "14px" }}>
            ✓ {feedbackMsg}
          </div>
        )}

        {/* Details Grid */}
        <div className="details-grid">
          {/* Left Column: Details */}
          <section className="details-left">
            {/* Incident Header Card */}
            <div className="incident-header-card">
              <div className="incident-heading">
                <div className="large-incident-icon">🚨</div>
                <div>
                  <div className="detail-priority" style={{ color: incident.priority === "Critical" ? "#dc2626" : "#f59e0b" }}>
                    {incident.priority.toUpperCase()} PRIORITY • {incident.category}
                  </div>
                  <h1 style={{ fontSize: "20px", fontWeight: 800, color: "#0f172a", margin: "4px 0" }}>
                    {incident.title}
                  </h1>
                  <span style={{ fontSize: "12px", color: "#64748b" }}>
                    Reported on {new Date(incident.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>

              <div style={{ marginTop: "16px", padding: "12px", background: "#f8fafc", borderRadius: "8px" }}>
                <strong style={{ fontSize: "13px", color: "#1e293b" }}>Incident Description:</strong>
                <p style={{ fontSize: "14px", color: "#334155", margin: "6px 0 0 0", lineHeight: 1.5 }}>
                  {incident.description}
                </p>
              </div>
            </div>

            {/* Location & Coordinates */}
            <div className="incident-header-card" style={{ marginTop: "16px" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, margin: "0 0 12px 0", color: "#0f172a" }}>
                📍 Location & GPS Coordinates
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", fontSize: "13px" }}>
                <div>
                  <span style={{ color: "#64748b" }}>Building / Area:</span>
                  <p style={{ fontWeight: 600, color: "#0f172a", margin: "2px 0" }}>{incident.location.buildingOrArea}</p>
                </div>
                <div>
                  <span style={{ color: "#64748b" }}>Specific Room / Landmark:</span>
                  <p style={{ fontWeight: 600, color: "#0f172a", margin: "2px 0" }}>{incident.location.roomOrArea || incident.location.landmarkDetails || "N/A"}</p>
                </div>
                <div>
                  <span style={{ color: "#64748b" }}>GPS Coordinates:</span>
                  <p style={{ fontWeight: 600, color: "#0f172a", margin: "2px 0" }}>
                    {incident.location.latitude && incident.location.longitude
                      ? `${incident.location.latitude.toFixed(4)}, ${incident.location.longitude.toFixed(4)}`
                      : "Campus Sector Geofence"}
                  </p>
                </div>
                <div>
                  <span style={{ color: "#64748b" }}>Detection Method:</span>
                  <p style={{ fontWeight: 600, color: "#0f172a", margin: "2px 0" }}>
                    {incident.location.isAutoDetected ? "🛰️ GPS Auto-detected" : "✍️ Student Manual Entry"}
                  </p>
                </div>
              </div>
            </div>

            {/* Reporter Information */}
            <div className="incident-header-card" style={{ marginTop: "16px" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, margin: "0 0 12px 0", color: "#0f172a" }}>
                👤 Reporting Party Details
              </h3>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", fontSize: "13px" }}>
                <div>
                  <span style={{ color: "#64748b" }}>Student Name:</span>
                  <p style={{ fontWeight: 600, color: "#0f172a", margin: "2px 0" }}>{incident.studentName}</p>
                </div>
                <div>
                  <span style={{ color: "#64748b" }}>Contact Phone:</span>
                  <p style={{ fontWeight: 600, color: "#0f172a", margin: "2px 0" }}>
                    <a href={`tel:${incident.studentPhone}`} style={{ color: "#2563eb", textDecoration: "none" }}>
                      📞 {incident.studentPhone || "Not provided"}
                    </a>
                  </p>
                </div>
                <div>
                  <span style={{ color: "#64748b" }}>Email:</span>
                  <p style={{ fontWeight: 600, color: "#0f172a", margin: "2px 0" }}>{incident.studentEmail}</p>
                </div>
                <div>
                  <span style={{ color: "#64748b" }}>Student ID:</span>
                  <p style={{ fontWeight: 600, color: "#0f172a", margin: "2px 0" }}>{incident.studentId}</p>
                </div>
              </div>
            </div>

            {/* Evidence Photos */}
            {((incident.evidence && incident.evidence.length > 0) || incident.imageUrl) && (
              <div className="incident-header-card" style={{ marginTop: "16px" }}>
                <h3 style={{ fontSize: "15px", fontWeight: 700, margin: "0 0 12px 0", color: "#0f172a" }}>
                  📷 Attached Evidence & Media
                </h3>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                  {incident.evidence?.map((item) => (
                    <div key={item.id} style={{ borderRadius: "8px", overflow: "hidden", border: "1px solid #e2e8f0" }}>
                      <img
                        src={item.previewUrl}
                        alt={item.name}
                        style={{ width: "180px", height: "130px", objectFit: "cover" }}
                      />
                      <div style={{ padding: "4px 8px", fontSize: "11px", color: "#64748b", background: "#f8fafc" }}>
                        {item.name}
                      </div>
                    </div>
                  ))}
                  {!incident.evidence?.length && incident.imageUrl && (
                    <img
                      src={incident.imageUrl}
                      alt="Incident evidence"
                      style={{ width: "240px", height: "150px", objectFit: "cover", borderRadius: "8px" }}
                    />
                  )}
                </div>
              </div>
            )}

            {/* Field Notes & Dispatch History */}
            <div className="incident-header-card" style={{ marginTop: "16px" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, margin: "0 0 12px 0", color: "#0f172a" }}>
                📝 Field Activity Log & Officer Notes
              </h3>
              {(!incident.notes || incident.notes.length === 0) ? (
                <p style={{ fontSize: "13px", color: "#94a3b8" }}>No field notes logged yet.</p>
              ) : (
                <ul style={{ paddingLeft: "18px", fontSize: "13px", color: "#334155", margin: "0 0 16px 0", lineHeight: 1.6 }}>
                  {incident.notes.map((note, i) => (
                    <li key={i}>{note}</li>
                  ))}
                </ul>
              )}

              {!isResolved && (
                <form onSubmit={handleAddNote} style={{ display: "flex", gap: "8px", marginTop: "12px" }}>
                  <input
                    type="text"
                    placeholder="Enter quick field observation or dispatch update..."
                    value={fieldNote}
                    onChange={(e) => setFieldNote(e.target.value)}
                    style={{ flex: 1, padding: "8px 12px", borderRadius: "6px", border: "1px solid #cbd5e1", fontSize: "13px" }}
                  />
                  <button
                    type="submit"
                    disabled={isSubmitting || !fieldNote.trim()}
                    style={{ padding: "8px 16px", background: "#334155", color: "#fff", border: "none", borderRadius: "6px", fontWeight: 600, fontSize: "13px", cursor: "pointer" }}
                  >
                    Add Note
                  </button>
                </form>
              )}
            </div>
          </section>

          {/* Right Column: Interactive Response Console */}
          <aside className="details-right">
            <div className="response-panel" style={{ background: "#ffffff", borderRadius: "14px", border: "1px solid #e2e8f0", padding: "20px" }}>
              <div style={{ borderBottom: "1px solid #e2e8f0", paddingBottom: "14px", marginBottom: "16px" }}>
                <span style={{ fontSize: "11px", fontWeight: 800, letterSpacing: "1px", color: "#64748b" }}>
                  TACTICAL RESPONSE CONSOLE
                </span>
                <h2 style={{ fontSize: "18px", fontWeight: 800, margin: "4px 0", color: "#0f172a" }}>
                  Status: {incident.status}
                </h2>
                <div style={{ fontSize: "12px", color: "#64748b" }}>
                  Assigned Unit: <strong>{incident.assignedTo?.name || "Unassigned"}</strong>
                </div>
              </div>

              {/* Step Flow */}
              <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "24px" }}>
                {/* Step 1: Reported */}
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <div style={{ width: "28px", height: "28px", borderRadius: "50%", background: "#10b981", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", fontSize: "13px" }}>
                    ✓
                  </div>
                  <div>
                    <strong style={{ fontSize: "14px", color: "#0f172a" }}>Incident Reported</strong>
                    <p style={{ fontSize: "12px", color: "#64748b", margin: "2px 0 0 0" }}>
                      Triage completed & alert dispatched to security.
                    </p>
                  </div>
                </div>

                {/* Step 2: Accept Incident */}
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: incident.status !== "REPORTED" && incident.status !== "RECEIVED" ? "#10b981" : "#f59e0b",
                      color: "#fff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                      fontSize: "13px",
                    }}
                  >
                    {incident.status !== "REPORTED" && incident.status !== "RECEIVED" ? "✓" : "2"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <strong style={{ fontSize: "14px", color: "#0f172a" }}>Accept Incident Dispatch</strong>
                    <p style={{ fontSize: "12px", color: "#64748b", margin: "2px 0 6px 0" }}>
                      {incident.assignedTo ? `Assigned to ${incident.assignedTo.name}` : "Awaiting responder assignment"}
                    </p>

                    {isNew && (
                      <button
                        onClick={handleAccept}
                        disabled={isSubmitting}
                        style={{
                          width: "100%",
                          padding: "10px",
                          background: "#2563eb",
                          color: "#fff",
                          border: "none",
                          borderRadius: "8px",
                          fontWeight: 700,
                          fontSize: "13px",
                          cursor: "pointer",
                        }}
                      >
                        {isSubmitting ? "Accepting..." : "⚡ Accept & Dispatch Self"}
                      </button>
                    )}
                  </div>
                </div>

                {/* Step 3: Arrived On Scene */}
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: incident.status === "IN PROGRESS" || incident.status === "RESOLVED" ? "#10b981" : "#e2e8f0",
                      color: incident.status === "IN PROGRESS" || incident.status === "RESOLVED" ? "#fff" : "#64748b",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                      fontSize: "13px",
                    }}
                  >
                    {incident.status === "RESOLVED" ? "✓" : "3"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <strong style={{ fontSize: "14px", color: "#0f172a" }}>On Scene & Mitigating</strong>
                    <p style={{ fontSize: "12px", color: "#64748b", margin: "2px 0 6px 0" }}>
                      Officer actively controlling hazard area.
                    </p>

                    {incident.status === "ASSIGNED" && (
                      <button
                        onClick={handleOnScene}
                        disabled={isSubmitting}
                        style={{
                          width: "100%",
                          padding: "10px",
                          background: "#0891b2",
                          color: "#fff",
                          border: "none",
                          borderRadius: "8px",
                          fontWeight: 700,
                          fontSize: "13px",
                          cursor: "pointer",
                        }}
                      >
                        {isSubmitting ? "Updating..." : "📍 Confirm Arrived On Scene"}
                      </button>
                    )}
                  </div>
                </div>

                {/* Step 4: Resolve */}
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: isResolved ? "#10b981" : "#e2e8f0",
                      color: isResolved ? "#fff" : "#64748b",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: "bold",
                      fontSize: "13px",
                    }}
                  >
                    {isResolved ? "✓" : "4"}
                  </div>
                  <div style={{ flex: 1 }}>
                    <strong style={{ fontSize: "14px", color: "#0f172a" }}>Resolved & Secured</strong>
                    <p style={{ fontSize: "12px", color: "#64748b", margin: "2px 0 6px 0" }}>
                      {isResolved
                        ? `Resolved at ${new Date(incident.resolvedAt || incident.updatedAt).toLocaleTimeString()}`
                        : "Confirm hazard eliminated before resolution"}
                    </p>

                    {!isResolved && (
                      <button
                        onClick={() => setShowResolveModal(true)}
                        style={{
                          width: "100%",
                          padding: "10px",
                          background: "#16a34a",
                          color: "#fff",
                          border: "none",
                          borderRadius: "8px",
                          fontWeight: 700,
                          fontSize: "13px",
                          cursor: "pointer",
                        }}
                      >
                        ✓ Mark Incident as Resolved
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Fast Calling Buttons */}
              <div style={{ paddingTop: "14px", borderTop: "1px solid #e2e8f0", display: "flex", flexDirection: "column", gap: "8px" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#64748b" }}>QUICK RADIO & DISPATCH</span>
                <a
                  href={`tel:${incident.studentPhone}`}
                  style={{
                    display: "block",
                    textAlign: "center",
                    padding: "8px",
                    background: "#f1f5f9",
                    color: "#0f172a",
                    borderRadius: "6px",
                    fontSize: "12px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  📞 Call Student ({incident.studentName})
                </a>
                <button
                  onClick={() => alert("Connecting to Campus Emergency Dispatch Channel 4...")}
                  style={{
                    padding: "8px",
                    background: "#0f172a",
                    color: "#fff",
                    borderRadius: "6px",
                    fontSize: "12px",
                    fontWeight: 600,
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  📻 Patch to Dispatch Command
                </button>
              </div>
            </div>
          </aside>
        </div>

        {/* Resolution Modal */}
        {showResolveModal && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(15, 23, 42, 0.6)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 999,
              padding: "20px",
            }}
          >
            <div style={{ background: "#fff", borderRadius: "14px", maxWidth: "480px", width: "100%", padding: "24px", boxShadow: "0 20px 40px rgba(0,0,0,0.2)" }}>
              <h3 style={{ fontSize: "18px", fontWeight: 800, margin: "0 0 8px 0", color: "#0f172a" }}>
                Confirm Incident Resolution
              </h3>
              <p style={{ fontSize: "13px", color: "#64748b", margin: "0 0 16px 0" }}>
                Please provide final clearance remarks. The reporting student and campus administrators will be notified immediately.
              </p>

              <form onSubmit={handleResolve}>
                <textarea
                  rows={4}
                  placeholder="e.g. Electrical wiring isolated, safety cover replaced by facilities team. Stairwell inspected and reopened."
                  value={resolutionNote}
                  onChange={(e) => setResolutionNote(e.target.value)}
                  style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "13px", outline: "none", marginBottom: "16px" }}
                  required
                />

                <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                  <button
                    type="button"
                    onClick={() => setShowResolveModal(false)}
                    style={{ padding: "8px 16px", borderRadius: "8px", border: "1px solid #cbd5e1", background: "#fff", color: "#475569", fontWeight: 600, cursor: "pointer" }}
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    style={{ padding: "8px 20px", borderRadius: "8px", border: "none", background: "#16a34a", color: "#fff", fontWeight: 700, cursor: "pointer" }}
                  >
                    {isSubmitting ? "Submitting..." : "Confirm & Resolve Incident"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default IncidentDetails;
