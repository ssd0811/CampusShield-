import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SecurityLogin.css";

export const SecurityLogin: React.FC = () => {
  const navigate = useNavigate();
  const [securityId, setSecurityId] = useState("SEC-8821");
  const [password, setPassword] = useState("Security@2026");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!securityId.trim() || !password) {
      setError("Please enter your security badge ID and password.");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      // Save authenticated officer in storage
      const officer = {
        id: "SEC-102",
        name: "Officer Rahul Sharma",
        badgeNumber: securityId || "CS-892",
        role: "Security Officer",
        phone: "+1 (555) 911-0402",
        unit: "Rapid Response Unit 1",
        rank: "Senior Campus Patrol Specialist",
        department: "Campus Safety & Security",
        shift: "Day Watch (08:00 - 18:00)",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
        onDuty: true,
      };

      localStorage.setItem("campusshield_security_officer", JSON.stringify(officer));
      setIsLoading(false);
      navigate("/security/dashboard");
    }, 400);
  };

  const handleDemoFill = () => {
    setSecurityId("SEC-8821");
    setPassword("Security@2026");
    setError(null);
  };

  return (
    <div className="security-login-page">
      {/* Left Side - Branding */}
      <section className="security-brand-panel">
        <div className="brand-content">
          <div className="security-logo">
            <div className="shield-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 3L19 6V11C19 15.5 16.1 19.3 12 21C7.9 19.3 5 15.5 5 11V6L12 3Z" />
                <path d="M9 12L11 14L15 10" />
              </svg>
            </div>
            <div>
              <h1>CampusShield</h1>
              <span>Security Operations Portal</span>
            </div>
          </div>

          <div className="brand-message">
            <span className="eyebrow">FIELD RESPONSE CONSOLE</span>
            <h2>
              Keeping our campus
              <span> safe, together.</span>
            </h2>
            <p>
              Receive instant emergency dispatches, triage reported hazards,
              coordinate on-scene containment, and protect student life.
            </p>
          </div>

          <div className="security-status">
            <span className="status-dot"></span>
            <div>
              <strong>Security Grid: Active</strong>
              <p>Telemetry & Radio Dispatch Online</p>
            </div>
          </div>
        </div>

        <div className="brand-footer">
          <span>CampusShield Security Core</span>
          <span>•</span>
          <span>Authorized Personnel Only</span>
        </div>
      </section>

      {/* Right Side - Login */}
      <section className="security-form-panel">
        <div className="login-container">
          <div className="mobile-logo">
            <div className="mobile-shield">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 3L19 6V11C19 15.5 16.1 19.3 12 21C7.9 19.3 5 15.5 5 11V6L12 3Z" />
                <path d="M9 12L11 14L15 10" />
              </svg>
            </div>
            <strong>CampusShield Security</strong>
          </div>

          <div className="form-header">
            <h2>Officer Authentication</h2>
            <p>Enter your badge ID credentials to access your response queue.</p>
          </div>

          {error && (
            <div style={{ background: '#fef2f2', border: '1px solid #fecaca', color: '#b91c1c', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', marginBottom: '16px' }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="badgeId">Officer Badge ID / Email</label>
              <div className="input-wrap">
                <span className="input-icon">👮</span>
                <input
                  id="badgeId"
                  type="text"
                  placeholder="e.g. SEC-8821 or officer@campus.edu"
                  value={securityId}
                  onChange={(e) => setSecurityId(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="pass">Security Passcode</label>
              <div className="input-wrap">
                <span className="input-icon">🔒</span>
                <input
                  id="pass"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter secret passcode"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="toggle-visibility"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
            </div>

            <div className="form-row-remember">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Keep officer terminal active</span>
              </label>
            </div>

            <button type="submit" className="login-submit-btn" disabled={isLoading}>
              {isLoading ? "Authenticating Officer..." : "Sign In to Response Queue →"}
            </button>

            <button
              type="button"
              onClick={handleDemoFill}
              style={{
                width: '100%',
                marginTop: '12px',
                padding: '10px',
                background: '#f1f5f9',
                border: '1px dashed #cbd5e1',
                borderRadius: '8px',
                fontSize: '12px',
                fontWeight: 600,
                color: '#475569',
                cursor: 'pointer',
              }}
            >
              Fill Demo Officer Credentials (SEC-8821)
            </button>

            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <button
                type="button"
                onClick={() => navigate('/')}
                style={{ background: 'none', border: 'none', color: '#64748b', fontSize: '13px', cursor: 'pointer', textDecoration: 'underline' }}
              >
                ← Return to CampusShield Home
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default SecurityLogin;
