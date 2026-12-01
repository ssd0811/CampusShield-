import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { RotateCcw, Home, ChevronUp, ChevronDown } from 'lucide-react';
import { unifiedStore } from '../../services/unifiedIncidentService';

export const RoleSwitcher: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);

  const currentPath = location.pathname;

  let currentRole = 'Portal Selector';
  if (currentPath.startsWith('/admin')) {
    currentRole = 'Administrator';
  } else if (currentPath.startsWith('/security')) {
    currentRole = 'Security Officer';
  } else if (
    currentPath.startsWith('/dashboard') ||
    currentPath.startsWith('/report') ||
    currentPath.startsWith('/incidents') ||
    currentPath.startsWith('/notifications') ||
    currentPath.startsWith('/profile')
  ) {
    currentRole = 'Student';
  } else if (currentPath === '/' || currentPath === '/login') {
    currentRole = 'Login Gateway';
  } else if (currentPath === '/overview') {
    currentRole = 'System Overview';
  }

  const handleSwitchToStudent = () => {
    // Ensure student session exists
    localStorage.setItem('campusshield_student_session', 'std_sdmcet_student');
    sessionStorage.setItem('campusshield_student_session', 'std_sdmcet_student');
    navigate('/dashboard');
  };

  const handleSwitchToSecurity = () => {
    const officer = {
      id: "SEC-SDMCET-01",
      name: "SDMCET Security Control Room",
      badgeNumber: "SEC-SDMCET",
      role: "Campus Security Desk",
      phone: "0836-2447465",
      unit: "SDMCET Dhavalagiri Security",
    };
    localStorage.setItem("campusshield_security_officer", JSON.stringify(officer));
    navigate('/security/dashboard');
  };

  const handleSwitchToAdmin = () => {
    localStorage.setItem('campusshield_admin_user_sdmcet_v1', JSON.stringify({
      id: 'USR-ADM-01',
      name: 'Dr. I. Shridhar',
      email: 'principal@sdmcet.ac.in',
      role: 'Principal & EOC Director',
      badgeNumber: 'ADM-001',
      department: 'Office of the Principal, SDMCET Dharwad',
      phone: '0836-2447465',
      status: 'Active',
      permissions: ['ALL'],
      lastLogin: new Date().toISOString(),
    }));
    navigate('/admin');
  };

  const handleResetData = () => {
    unifiedStore.resetDefaults();
    setResetNotice(true);
    setTimeout(() => setResetNotice(false), 2500);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end print:hidden">
      {resetNotice && (
        <div className="mb-2 px-3 py-1.5 rounded-lg bg-emerald-500 text-white text-xs font-semibold shadow-lg shadow-emerald-500/20 animate-bounce">
          ✓ Default incident dataset restored!
        </div>
      )}

      {/* Expanded Menu */}
      {isExpanded && (
        <div className="mb-2 w-72 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 shadow-2xl p-3 text-slate-100 flex flex-col gap-2">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800 px-1">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              Switch Active Role
            </span>
            <button
              onClick={handleResetData}
              title="Reset mock incidents to initial clean dataset"
              className="text-[11px] text-slate-400 hover:text-rose-400 flex items-center gap-1 transition"
            >
              <RotateCcw className="w-3 h-3" />
              Reset Data
            </button>
          </div>

          {/* Student */}
          <button
            onClick={handleSwitchToStudent}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition ${
              currentRole === 'Student'
                ? 'bg-rose-600 text-white font-semibold shadow-md shadow-rose-600/30'
                : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <div className="w-6 h-6 rounded-lg bg-rose-500/20 text-rose-400 flex items-center justify-center font-bold">
              🎓
            </div>
            <div className="text-left flex-1">
              <div className="font-semibold">Student Portal</div>
              <div className="text-[10px] opacity-75">SDMCET Student (student@sdmcet.ac.in)</div>
            </div>
          </button>

          {/* Security */}
          <button
            onClick={handleSwitchToSecurity}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition ${
              currentRole === 'Security Officer'
                ? 'bg-blue-600 text-white font-semibold shadow-md shadow-blue-600/30'
                : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <div className="w-6 h-6 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold">
              🛡️
            </div>
            <div className="text-left flex-1">
              <div className="font-semibold">Security Officer</div>
              <div className="text-[10px] opacity-75">SDMCET Security Control (0836-2447465)</div>
            </div>
          </button>

          {/* Admin */}
          <button
            onClick={handleSwitchToAdmin}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition ${
              currentRole === 'Administrator'
                ? 'bg-amber-600 text-white font-semibold shadow-md shadow-amber-600/30'
                : 'hover:bg-slate-800 text-slate-300'
            }`}
          >
            <div className="w-6 h-6 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
              💼
            </div>
            <div className="text-left flex-1">
              <div className="font-semibold">Administrator EOC</div>
              <div className="text-[10px] opacity-75">Dr. I. Shridhar (Principal SDMCET)</div>
            </div>
          </button>

          {/* Login Gateway Link */}
          <button
            onClick={() => navigate('/login')}
            className="w-full flex items-center gap-2 px-3 py-1.5 mt-1 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-800/60 transition"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Return to Login Gateway</span>
          </button>
        </div>
      )}

      {/* Floating Pill Toggle Button */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-full bg-slate-900/90 hover:bg-slate-850 text-white border border-slate-700/80 shadow-2xl backdrop-blur-lg hover:scale-105 active:scale-95 transition group"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-rose-500" />
        </span>

        <span className="text-xs font-semibold">
          Role: <span className="text-rose-400">{currentRole}</span>
        </span>

        {isExpanded ? (
          <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-white transition" />
        ) : (
          <ChevronUp className="w-4 h-4 text-slate-400 group-hover:text-white transition" />
        )}
      </button>
    </div>
  );
};

export default RoleSwitcher;
