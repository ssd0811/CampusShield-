import React, { useState } from "react";
import SecuritySidebar from "./SecuritySidebar";
import "./SecuritySettings.css";

export const SecuritySettings: React.FC = () => {
  const [soundAlerts, setSoundAlerts] = useState(true);
  const [radioChannel, setRadioChannel] = useState("channel-4");
  const [gpsTracking, setGpsTracking] = useState(true);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="settings-page">
      <SecuritySidebar activeTab="settings" />

      <main className="settings-main" style={{ padding: "32px", maxWidth: "800px", width: "100%" }}>
        <header className="settings-header" style={{ marginBottom: "28px" }}>
          <div>
            <p className="settings-eyebrow" style={{ fontSize: "11px", fontWeight: 800, color: "#64748b" }}>
              TERMINAL CONFIGURATION
            </p>
            <h1 style={{ fontSize: "26px", fontWeight: 800, color: "#0f172a", margin: "4px 0" }}>
              Security Settings
            </h1>
            <p style={{ fontSize: "14px", color: "#64748b" }}>
              Configure radio broadcast frequencies, audio alarm thresholds, and responder telemetry.
            </p>
          </div>
        </header>

        {saved && (
          <div style={{ background: "#ecfdf5", border: "1px solid #a7f3d0", color: "#065f46", padding: "12px 18px", borderRadius: "8px", marginBottom: "20px", fontWeight: 600 }}>
            ✓ Responder preferences saved successfully.
          </div>
        )}

        <form onSubmit={handleSave} style={{ background: "#ffffff", borderRadius: "16px", border: "1px solid #e2e8f0", padding: "28px", display: "flex", flexDirection: "column", gap: "20px" }}>
          <div>
            <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
              <div>
                <strong style={{ fontSize: "14px", color: "#0f172a" }}>Emergency Siren Audio Alerts</strong>
                <p style={{ fontSize: "12px", color: "#64748b", margin: "2px 0 0 0" }}>
                  Play audible tone when Critical or High priority incidents are logged.
                </p>
              </div>
              <input
                type="checkbox"
                checked={soundAlerts}
                onChange={(e) => setSoundAlerts(e.target.checked)}
                style={{ width: "18px", height: "18px" }}
              />
            </label>
          </div>

          <div style={{ borderTop: "1px solid #f1f5f9", paddingTop: "16px" }}>
            <label style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }}>
              <div>
                <strong style={{ fontSize: "14px", color: "#0f172a" }}>Live Responder GPS Telemetry</strong>
                <p style={{ fontSize: "12px", color: "#64748b", margin: "2px 0 0 0" }}>
                  Broadcast your patrol unit location to Campus Dispatch for optimal incident routing.
                </p>
              </div>
              <input
                type="checkbox"
                checked={gpsTracking}
                onChange={(e) => setGpsTracking(e.target.checked)}
                style={{ width: "18px", height: "18px" }}
              />
            </label>
          </div>

          <div style={{ borderTop: "1px solid #f1f5f9", paddingTop: "16px" }}>
            <label style={{ display: "block", marginBottom: "6px" }}>
              <strong style={{ fontSize: "14px", color: "#0f172a" }}>Primary Radio Channel</strong>
              <p style={{ fontSize: "12px", color: "#64748b", margin: "2px 0 8px 0" }}>
                Select operational UHF frequency band for direct dispatch voice link.
              </p>
            </label>
            <select
              value={radioChannel}
              onChange={(e) => setRadioChannel(e.target.value)}
              style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #cbd5e1", fontSize: "14px" }}
            >
              <option value="channel-1">Channel 1 - Central Campus Command (462.5625 MHz)</option>
              <option value="channel-2">Channel 2 - South Residential & Dorms (462.5875 MHz)</option>
              <option value="channel-4">Channel 4 - Science & Lab Emergency Fast-Net (462.6375 MHz)</option>
              <option value="channel-8">Channel 8 - Medical & EMS Coordination (467.5625 MHz)</option>
            </select>
          </div>

          <div style={{ borderTop: "1px solid #f1f5f9", paddingTop: "16px" }}>
            <button
              type="submit"
              style={{ padding: "10px 24px", background: "#0f172a", color: "#fff", border: "none", borderRadius: "8px", fontWeight: 700, fontSize: "14px", cursor: "pointer" }}
            >
              Save Configuration
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default SecuritySettings;
