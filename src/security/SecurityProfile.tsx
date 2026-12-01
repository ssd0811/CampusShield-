import React, { useState, useEffect } from "react";
import SecuritySidebar from "./SecuritySidebar";
import "./SecurityProfile.css";

export const SecurityProfile: React.FC = () => {
  const [officer, setOfficer] = useState({
    name: "SDMCET Campus Security Control Room",
    badgeNumber: "SEC-SDMCET",
    role: "Campus Security Desk",
    department: "SDMCET Dharwad Campus Safety & Security",
    shift: "24/7 Campus Surveillance & Patrol",
    phone: "0836-2447465",
    email: "security@sdmcet.ac.in",
    radioChannel: "SDMCET Security Control Channel",
    certifications: ["Campus Emergency Response", "First Aid & Fire Safety", "3-Tier Hostel Security"],
    assignedSector: "Dhavalagiri Main Campus, SDMCET Dharwad",
  });

  const [isOnDuty, setIsOnDuty] = useState(true);

  return (
    <div className="profile-page">
      <SecuritySidebar activeTab="profile" />

      <main className="profile-main" style={{ padding: "32px", maxWidth: "900px", width: "100%" }}>
        <header className="profile-header" style={{ marginBottom: "28px" }}>
          <div>
            <p className="profile-eyebrow" style={{ fontSize: "11px", fontWeight: 800, color: "#64748b" }}>
              PERSONNEL RECORD
            </p>
            <h1 style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", margin: "4px 0" }}>
              Officer Profile
            </h1>
            <p style={{ fontSize: "14px", color: "#64748b" }}>
              Active tactical responder profile, duty telemetry, and qualifications.
            </p>
          </div>
        </header>

        {/* Profile Card */}
        <div style={{ background: "#ffffff", borderRadius: "16px", border: "1px solid #e2e8f0", padding: "28px", boxShadow: "0 4px 12px rgba(0,0,0,0.03)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "20px", borderBottom: "1px solid #f1f5f9", paddingBottom: "24px" }}>
            <div style={{ width: "80px", height: "80px", borderRadius: "16px", background: "#0f172a", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "28px", fontWeight: 800 }}>
              RS
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <h2 style={{ fontSize: "22px", fontWeight: 800, color: "#0f172a", margin: 0 }}>
                  {officer.name}
                </h2>
                <span style={{ background: "#e0f2fe", color: "#0369a1", fontSize: "11px", fontWeight: 700, padding: "3px 8px", borderRadius: "6px" }}>
                  BADGE #{officer.badgeNumber}
                </span>
              </div>
              <p style={{ fontSize: "14px", color: "#64748b", margin: "4px 0" }}>
                {officer.role} • {officer.department}
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginTop: "6px" }}>
                <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: isOnDuty ? "#10b981" : "#f59e0b" }}></span>
                <span style={{ fontSize: "13px", fontWeight: 600, color: isOnDuty ? "#047857" : "#b45309" }}>
                  {isOnDuty ? "Active On Duty" : "Standby / Rest Break"}
                </span>
                <button
                  onClick={() => setIsOnDuty(!isOnDuty)}
                  style={{ marginLeft: "10px", padding: "4px 10px", borderRadius: "6px", border: "1px solid #cbd5e1", background: "#f8fafc", fontSize: "12px", cursor: "pointer" }}
                >
                  Toggle Duty Status
                </button>
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px", marginTop: "24px" }}>
            <div>
              <span style={{ fontSize: "12px", color: "#64748b" }}>Contact Phone:</span>
              <p style={{ fontSize: "14px", fontWeight: 600, color: "#0f172a", margin: "2px 0" }}>{officer.phone}</p>
            </div>
            <div>
              <span style={{ fontSize: "12px", color: "#64748b" }}>Email:</span>
              <p style={{ fontSize: "14px", fontWeight: 600, color: "#0f172a", margin: "2px 0" }}>{officer.email}</p>
            </div>
            <div>
              <span style={{ fontSize: "12px", color: "#64748b" }}>Current Shift:</span>
              <p style={{ fontSize: "14px", fontWeight: 600, color: "#0f172a", margin: "2px 0" }}>{officer.shift}</p>
            </div>
            <div>
              <span style={{ fontSize: "12px", color: "#64748b" }}>Assigned Sector:</span>
              <p style={{ fontSize: "14px", fontWeight: 600, color: "#0f172a", margin: "2px 0" }}>{officer.assignedSector}</p>
            </div>
            <div>
              <span style={{ fontSize: "12px", color: "#64748b" }}>Tactical Radio Channel:</span>
              <p style={{ fontSize: "14px", fontWeight: 600, color: "#0f172a", margin: "2px 0" }}>{officer.radioChannel}</p>
            </div>
            <div>
              <span style={{ fontSize: "12px", color: "#64748b" }}>Active Certifications:</span>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "4px" }}>
                {officer.certifications.map((cert, i) => (
                  <span key={i} style={{ background: "#f1f5f9", color: "#334155", fontSize: "11px", fontWeight: 600, padding: "2px 8px", borderRadius: "4px" }}>
                    ✓ {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default SecurityProfile;
