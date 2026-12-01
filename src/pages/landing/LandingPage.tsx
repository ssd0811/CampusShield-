import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Shield,
  AlertTriangle,
  Radio,
  MapPin,
  Camera,
  Activity,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  Users,
  Clock,
  Layers,
  ChevronRight,
  Eye,
  FileText,
  X
} from 'lucide-react';
import { unifiedStore, UnifiedIncident } from '../../services/unifiedIncidentService';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [incidents, setIncidents] = useState<UnifiedIncident[]>([]);
  const [showSosModal, setShowSosModal] = useState(false);

  useEffect(() => {
    const load = () => setIncidents(unifiedStore.getAll());
    load();
    return unifiedStore.subscribe(load);
  }, []);

  const totalIncidents = incidents.length;
  const activeIncidents = incidents.filter((i) => i.status !== 'RESOLVED').length;
  const resolvedIncidents = incidents.filter((i) => i.status === 'RESOLVED').length;

  const handleEnterStudent = () => {
    localStorage.setItem('campusshield_student_session', 'std_sdmcet_student');
    sessionStorage.setItem('campusshield_student_session', 'std_sdmcet_student');
    navigate('/dashboard');
  };

  const handleEnterSecurity = () => {
    const officer = {
      id: 'SEC-SDMCET-01',
      name: 'SDMCET Security Control Room',
      badgeNumber: 'SEC-SDMCET',
      role: 'Campus Security Desk',
      phone: '0836-2447465',
      unit: 'SDMCET Dhavalagiri Security',
    };
    localStorage.setItem('campusshield_security_officer', JSON.stringify(officer));
    navigate('/security/dashboard');
  };

  const handleEnterAdmin = () => {
    navigate('/admin');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-rose-500/30 selection:text-rose-200">
      {/* Top Emergency Ticker Bar */}
      <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-rose-950 border-b border-rose-900/40 py-2 px-4 text-xs font-medium text-slate-300 flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span className="font-semibold text-emerald-400">Campus Safety Network: OPERATIONAL</span>
            <span className="hidden sm:inline text-slate-400">•</span>
            <span className="hidden sm:inline text-slate-400">Response units stationed at 5 sectors</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowSosModal(true)}
              className="text-rose-400 hover:text-rose-300 font-bold flex items-center gap-1 transition"
            >
              <PhoneCall className="w-3.5 h-3.5 animate-pulse" />
              Campus Emergency Hotlines
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-600 to-rose-500 flex items-center justify-center shadow-lg shadow-rose-600/30">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-xl tracking-tight text-white">
                  Campus<span className="text-rose-500">Shield</span>
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded-full">
                  Unified System
                </span>
              </div>
              <p className="text-[11px] text-slate-400">Campus Emergency & Incident Management</p>
            </div>
          </div>

          {/* Nav links to the 3 portals */}
          <div className="hidden md:flex items-center gap-2">
            <button
              onClick={handleEnterStudent}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80 transition flex items-center gap-1.5"
            >
              🎓 Student Portal
            </button>
            <button
              onClick={handleEnterSecurity}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80 transition flex items-center gap-1.5"
            >
              🛡️ Security Console
            </button>
            <button
              onClick={handleEnterAdmin}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-800/80 transition flex items-center gap-1.5"
            >
              💼 Admin Command
            </button>
          </div>

          {/* Quick SOS Action */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowSosModal(true)}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white text-xs font-bold shadow-lg shadow-rose-600/25 flex items-center gap-2 transition transform active:scale-95"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Emergency SOS</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-16 lg:py-24 border-b border-slate-800/60 bg-gradient-to-b from-slate-900/50 via-slate-950 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-slate-300 text-xs font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <span>Full-Stack Emergency Ecosystem Active</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
              Rapid Campus Safety,{' '}
              <span className="bg-gradient-to-r from-rose-400 via-rose-500 to-amber-400 bg-clip-text text-transparent">
                Instantly Connected.
              </span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-slate-400 leading-relaxed max-w-2xl">
              CampusShield bridges <strong>Students</strong>, <strong>Security Staff</strong>, and{' '}
              <strong>Administrators</strong> into one seamless, real-time command loop. Report emergencies in seconds,
              dispatch responders with GPS accuracy, and monitor live status updates till resolved.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={handleEnterStudent}
                className="px-6 py-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-sm shadow-xl shadow-rose-600/30 flex items-center gap-2.5 transition transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <span>Report an Incident as Student</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={handleEnterSecurity}
                className="px-6 py-3.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm border border-slate-700 shadow-lg flex items-center gap-2.5 transition transform hover:-translate-y-0.5"
              >
                <span>Security Officer Console</span>
                <Radio className="w-4 h-4 text-blue-400" />
              </button>
            </div>
          </div>

          {/* Live Telemetry Ticker Cards */}
          <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
              <div className="text-xs font-medium text-slate-400">Total Recorded</div>
              <div className="text-2xl font-black text-white mt-1">{totalIncidents}</div>
              <div className="text-[11px] text-slate-500 mt-1">Synchronized across database</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
              <div className="text-xs font-medium text-slate-400">Active Responses</div>
              <div className="text-2xl font-black text-rose-400 mt-1">{activeIncidents}</div>
              <div className="text-[11px] text-slate-500 mt-1">In progress & field-dispatched</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
              <div className="text-xs font-medium text-slate-400">Resolved Today</div>
              <div className="text-2xl font-black text-emerald-400 mt-1">{resolvedIncidents}</div>
              <div className="text-[11px] text-slate-500 mt-1">Hazard cleared & confirmed</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 backdrop-blur-sm">
              <div className="text-xs font-medium text-slate-400">Average Response</div>
              <div className="text-2xl font-black text-amber-400 mt-1">4.2 min</div>
              <div className="text-[11px] text-slate-500 mt-1">Rapid patrol SLA standard</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Core Portals Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-bold uppercase tracking-widest text-rose-500">
            INTEGRATED ARCHITECTURE
          </span>
          <h2 className="text-3xl font-extrabold text-white tracking-tight mt-2">
            Explore All 3 Operational Modules
          </h2>
          <p className="text-sm text-slate-400 mt-3 leading-relaxed">
            Select any role below to test the full incident response lifecycle. Data updates synchronise live between all portals.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {/* Card 1: Student Module */}
          <div className="group rounded-3xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between hover:border-rose-500/50 hover:bg-slate-900/90 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-rose-500/10">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 mb-6 group-hover:scale-110 transition-transform">
                <span className="text-2xl">🎓</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-white group-hover:text-rose-400 transition-colors">
                  Student Portal
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                  REPORT & TRACK
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Students can report safety concerns, fires, medical crises, or electrical hazards with auto GPS coordinates and photo evidence in under 60 seconds.
              </p>

              <div className="space-y-2.5 text-xs text-slate-300 border-t border-slate-800 pt-5 mb-6">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                  <span>5-Step Guided Incident Wizard</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                  <span>Precise GPS Geolocation & Landmark tag</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                  <span>Live Status Timeline (Reported → Resolved)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-rose-500 flex-shrink-0" />
                  <span>Direct Emergency Calling & Notifications</span>
                </div>
              </div>
            </div>

            <div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 mb-4 text-[11px] text-slate-400">
                Portal Access: <strong className="text-slate-200">SDMCET Student</strong> (student@sdmcet.ac.in)
              </div>
              <button
                onClick={handleEnterStudent}
                className="w-full py-3 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-lg shadow-rose-600/20 flex items-center justify-center gap-2 transition"
              >
                <span>Launch Student Portal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 2: Security Module */}
          <div className="group rounded-3xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between hover:border-blue-500/50 hover:bg-slate-900/90 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-blue-500/10">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 mb-6 group-hover:scale-110 transition-transform">
                <span className="text-2xl">🛡️</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                  Security Console
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                  FIELD RESPONSE
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Equips security personnel with active dispatch alerts, on-scene hazard triage, priority queueing, and rapid 1-click status updates.
              </p>

              <div className="space-y-2.5 text-xs text-slate-300 border-t border-slate-800 pt-5 mb-6">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                  <span>Real-Time Alert Feed & Siren Signals</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                  <span>1-Click Incident Accept & Dispatch</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                  <span>Interactive On-Scene Hazard Resolution</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-500 flex-shrink-0" />
                  <span>Field Log Recording & Student Calling</span>
                </div>
              </div>
            </div>

            <div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 mb-4 text-[11px] text-slate-400">
                Security Desk: <strong className="text-slate-200">SDMCET Security Control</strong> (0836-2447465)
              </div>
              <button
                onClick={handleEnterSecurity}
                className="w-full py-3 px-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 transition"
              >
                <span>Launch Security Portal</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Card 3: Admin Module */}
          <div className="group rounded-3xl bg-slate-900/60 border border-slate-800 p-6 sm:p-8 flex flex-col justify-between hover:border-amber-500/50 hover:bg-slate-900/90 transition-all duration-300 shadow-xl hover:shadow-2xl hover:shadow-amber-500/10">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-6 group-hover:scale-110 transition-transform">
                <span className="text-2xl">💼</span>
              </div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                  Admin Command
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  EOC OPERATIONS
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed mb-6">
                Central Emergency Operations Center (EOC). Complete visibility over campus incidents, officer unit assignments, user accounts, and SLA performance charts.
              </p>

              <div className="space-y-2.5 text-xs text-slate-300 border-t border-slate-800 pt-5 mb-6">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  <span>Campus-wide Incidents Table & Modals</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  <span>Officer Unit Assignment & Dispatch</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  <span>User Management (Students & Security)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
                  <span>Visual Safety Trends & Recharts Analytics</span>
                </div>
              </div>
            </div>

            <div>
              <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 mb-4 text-[11px] text-slate-400">
                Principal & EOC: <strong className="text-slate-200">Dr. I. Shridhar</strong> (SDMCET Dharwad)
              </div>
              <button
                onClick={handleEnterAdmin}
                className="w-full py-3 px-4 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow-lg shadow-amber-600/20 flex items-center justify-center gap-2 transition"
              >
                <span>Launch Admin Command</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* System Workflow Showcase */}
      <section className="py-16 border-t border-slate-800/60 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
              END-TO-END WORKFLOW
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
              How CampusShield Resolves Emergencies
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
            {[
              {
                step: '01',
                title: 'Student Reports',
                desc: 'Selects category, takes photo, auto-detects GPS position.',
                icon: '📱',
              },
              {
                step: '02',
                title: 'Instant Triage',
                desc: 'System ranks priority and pushes real-time alert to dispatch.',
                icon: '⚡',
              },
              {
                step: '03',
                title: 'Patrol Assigned',
                desc: 'Admin or system assigns nearest available security officer.',
                icon: '👮',
              },
              {
                step: '04',
                title: 'On-Scene Action',
                desc: 'Officer accepts, arrives on scene, establishes safety perimeter.',
                icon: '🚔',
              },
              {
                step: '05',
                title: 'Hazard Resolved',
                desc: 'Resolution logged; student & dispatch notified with all-clear.',
                icon: '✅',
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-slate-900 border border-slate-800 text-left relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl">{item.icon}</span>
                    <span className="text-xs font-mono font-bold text-slate-500">
                      STEP {item.step}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-1.5">{item.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Emergency Contacts Directory Footer */}
      <footer className="mt-auto border-t border-slate-800 bg-slate-950 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-rose-600 flex items-center justify-center text-white font-bold text-sm">
              🛡️
            </div>
            <div>
              <span className="text-sm font-bold text-white">CampusShield System</span>
              <p className="text-xs text-slate-500">Dedicated to student safety, rapid dispatch, and transparent incident management.</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-400">
            <button onClick={handleEnterStudent} className="hover:text-white transition">Student Portal</button>
            <button onClick={handleEnterSecurity} className="hover:text-white transition">Security Console</button>
            <button onClick={handleEnterAdmin} className="hover:text-white transition">Admin Center</button>
            <button onClick={() => setShowSosModal(true)} className="text-rose-400 font-semibold hover:text-rose-300 transition">
              Emergency Hotlines
            </button>
          </div>
        </div>
      </footer>

      {/* Emergency SOS Modal */}
      {showSosModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-rose-500/30 rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl relative">
            <button
              onClick={() => setShowSosModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center text-2xl font-bold">
                🚨
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Campus Emergency Hotlines</h3>
                <p className="text-xs text-slate-400">Available 24/7 for immediate dispatch</p>
              </div>
            </div>

            <div className="space-y-3 mt-6">
              {[
                { label: 'SDMCET Campus Security & Control Desk', phone: '0836-2447465', ext: 'Ext. 112 / Main Office', urgent: true },
                { label: 'SDM Medical Hospital & 24/7 Trauma Care', phone: '+91 836 247 7777', ext: 'Emergency Sattur' },
                { label: 'Karnataka Women Helpline & Anti-Ragging', phone: '1091', ext: 'Toll-Free 1800-180-5522' },
                { label: 'National Tele-MANAS Student Mental Health', phone: '14416', ext: '24/7 Free Helpline' },
              ].map((c, i) => (
                <a
                  key={i}
                  href={`tel:${c.phone}`}
                  className={`flex items-center justify-between p-3.5 rounded-xl border text-xs font-semibold transition ${
                    c.urgent
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-300 hover:bg-rose-500/20'
                      : 'bg-slate-850 border-slate-800 text-slate-200 hover:bg-slate-800'
                  }`}
                >
                  <div>
                    <div>{c.label}</div>
                    <div className="text-[11px] opacity-75 font-normal">{c.ext}</div>
                  </div>
                  <div className="font-mono text-sm">{c.phone}</div>
                </a>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 text-center">
              <button
                onClick={() => {
                  setShowSosModal(false);
                  handleEnterStudent();
                }}
                className="text-xs text-rose-400 hover:underline font-semibold"
              >
                Or submit a digital incident report via the Student Portal →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
