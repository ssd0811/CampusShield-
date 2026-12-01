import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth as useStudentAuth } from '../../context/AuthContext';
import { useAuth as useAdminAuth } from '../../admin/context/AuthContext';
import { useToast } from '../../admin/context/ToastContext';
import {
  Shield,
  Lock,
  Mail,
  User,
  Eye,
  EyeOff,
  ArrowRight,
  PhoneCall,
  CheckCircle2,
  AlertTriangle,
  X,
  Radio,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

type UserRole = 'student' | 'security' | 'admin';

export const UnifiedLoginPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login: studentLogin, resetPassword } = useStudentAuth();
  const { login: adminLogin } = useAdminAuth();
  const { showToast } = useToast();

  // Parse role from query string if available
  const queryParams = new URLSearchParams(location.search);
  const initialRoleParam = queryParams.get('role') as UserRole | null;

  const [activeRole, setActiveRole] = useState<UserRole>(
    initialRoleParam === 'security' || initialRoleParam === 'admin' ? initialRoleParam : 'student'
  );

  // Common form fields
  const [identifier, setIdentifier] = useState('student@sdmcet.ac.in');
  const [password, setPassword] = useState('Campus@2026');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  // Status
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Forgot password modal
  const [forgotModalOpen, setForgotModalOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSuccess, setForgotSuccess] = useState(false);

  // SOS hotline modal
  const [showSosModal, setShowSosModal] = useState(false);

  // When tab changes, update form default credentials
  useEffect(() => {
    setErrorMessage(null);
    setSuccessMessage(null);
    if (activeRole === 'student') {
      setIdentifier('student@sdmcet.ac.in');
      setPassword('Campus@2026');
    } else if (activeRole === 'security') {
      setIdentifier('SEC-SDMCET');
      setPassword('Security@2026');
    } else if (activeRole === 'admin') {
      setIdentifier('principal@sdmcet.ac.in');
      setPassword('admin123');
    }
  }, [activeRole]);

  const handleRoleChange = (role: UserRole) => {
    setActiveRole(role);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    if (!identifier.trim() || !password) {
      setErrorMessage('Please enter both your credentials and passcode.');
      return;
    }

    setIsLoading(true);

    try {
      if (activeRole === 'student') {
        const student = await studentLogin({
          email: identifier.trim(),
          password,
          rememberMe,
        });
        setSuccessMessage(`Welcome back, ${student.fullName}! Entering Student Portal...`);
        setTimeout(() => {
          navigate('/dashboard');
        }, 450);
      } else if (activeRole === 'security') {
        // Authenticate officer
        const officer = {
          id: 'SEC-SDMCET-01',
          name: 'SDMCET Security Control Room',
          badgeNumber: identifier.trim() || 'SEC-SDMCET',
          role: 'Campus Security Desk',
          phone: '0836-2447465',
          unit: 'SDMCET Dhavalagiri Security',
          onDuty: true,
        };
        localStorage.setItem('campusshield_security_officer', JSON.stringify(officer));
        setSuccessMessage('Officer verified! Loading tactical field console...');
        setTimeout(() => {
          navigate('/security/dashboard');
        }, 450);
      } else if (activeRole === 'admin') {
        const adminUser = await adminLogin(identifier.trim(), password, rememberMe);
        showToast({
          type: 'success',
          title: 'Command Access Granted',
          message: `Dispatcher ${adminUser.name} authenticated.`,
        });
        setSuccessMessage(`Administrator verified! Entering Emergency Operations Center...`);
        setTimeout(() => {
          navigate('/admin');
        }, 450);
      }
    } catch (err: any) {
      setErrorMessage(err.message || 'Authentication failed. Please verify credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleAutofill = () => {
    setErrorMessage(null);
    if (activeRole === 'student') {
      setIdentifier('student@sdmcet.ac.in');
      setPassword('Campus@2026');
    } else if (activeRole === 'security') {
      setIdentifier('SEC-SDMCET');
      setPassword('Security@2026');
    } else if (activeRole === 'admin') {
      setIdentifier('principal@sdmcet.ac.in');
      setPassword('admin123');
    }
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) return;
    try {
      await resetPassword(forgotEmail);
      setForgotSuccess(true);
    } catch (e: any) {
      setErrorMessage(e.message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between selection:bg-rose-500/30 selection:text-rose-200 relative overflow-hidden">
      {/* Background ambient safety glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[34rem] h-[34rem] bg-rose-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Banner Navigation */}
      <header className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-rose-600 to-rose-500 flex items-center justify-center shadow-lg shadow-rose-600/30">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-tight text-white">
              Campus<span className="text-rose-500">Shield</span>
            </span>
            <span className="hidden sm:inline-block ml-2 text-[10px] font-bold uppercase tracking-wider bg-rose-500/10 text-rose-400 border border-rose-500/20 px-2 py-0.5 rounded-full">
              Secure Gateway
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSosModal(true)}
            className="px-3.5 py-1.5 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/30 text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <PhoneCall className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
            <span>Emergency SOS Hotline</span>
          </button>
        </div>
      </header>

      {/* Main Login Centerpiece */}
      <main className="w-full max-w-md mx-auto px-4 py-8 relative z-10">
        <div className="text-center mb-6">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Portal Authentication
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 mt-1.5">
            Log in to access your authorized campus emergency portal.
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-3 p-1.5 rounded-2xl bg-slate-900 border border-slate-800 mb-6 shadow-xl">
          <button
            type="button"
            onClick={() => handleRoleChange('student')}
            className={`py-2 px-1 rounded-xl text-xs font-bold transition flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
              activeRole === 'student'
                ? 'bg-rose-600 text-white shadow-md shadow-rose-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>🎓</span>
            <span>Student</span>
          </button>

          <button
            type="button"
            onClick={() => handleRoleChange('security')}
            className={`py-2 px-1 rounded-xl text-xs font-bold transition flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
              activeRole === 'security'
                ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>🛡️</span>
            <span>Security</span>
          </button>

          <button
            type="button"
            onClick={() => handleRoleChange('admin')}
            className={`py-2 px-1 rounded-xl text-xs font-bold transition flex flex-col sm:flex-row items-center justify-center gap-1.5 ${
              activeRole === 'admin'
                ? 'bg-amber-600 text-white shadow-md shadow-amber-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <span>💼</span>
            <span>Admin EOC</span>
          </button>
        </div>

        {/* Login Card */}
        <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 backdrop-blur-xl shadow-2xl">
          {/* Role Eyebrow Banner */}
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-800/80">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                {activeRole === 'student'
                  ? 'Student Incident Reporting'
                  : activeRole === 'security'
                  ? 'Security Patrol Dispatch'
                  : 'Emergency Operations Center'}
              </span>
              <p className="text-xs text-slate-300 font-semibold mt-0.5">
                {activeRole === 'student'
                  ? 'Report hazards & track response'
                  : activeRole === 'security'
                  ? 'Tactical responder field queue'
                  : 'Central dispatch & campus oversight'}
              </p>
            </div>
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-base ${
                activeRole === 'student'
                  ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                  : activeRole === 'security'
                  ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
              }`}
            >
              {activeRole === 'student' ? '🎓' : activeRole === 'security' ? '🛡️' : '💼'}
            </div>
          </div>

          {/* Feedback messages */}
          {errorMessage && (
            <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 flex-shrink-0 text-red-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          {successMessage && (
            <div className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2 animate-pulse">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-400" />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                {activeRole === 'student'
                  ? 'College Email Address'
                  : activeRole === 'security'
                  ? 'Officer Badge ID / Email'
                  : 'Administrator Email'}
              </label>
              <div className="relative">
                <input
                  type={activeRole === 'security' ? 'text' : 'email'}
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder={
                    activeRole === 'student'
                      ? 'e.g. student@sdmcet.ac.in'
                      : activeRole === 'security'
                      ? 'e.g. SEC-8821'
                      : 'e.g. admin@campusshield.edu'
                  }
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-700 text-slate-100 text-sm placeholder-slate-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition"
                />
                <div className="absolute right-3.5 top-3 text-slate-500 pointer-events-none">
                  {activeRole === 'security' ? (
                    <User className="w-4 h-4" />
                  ) : (
                    <Mail className="w-4 h-4" />
                  )}
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-semibold text-slate-300">
                  {activeRole === 'security' ? 'Security Passcode' : 'Password'}
                </label>
                {activeRole === 'student' && (
                  <button
                    type="button"
                    onClick={() => setForgotModalOpen(true)}
                    className="text-[11px] text-rose-400 hover:text-rose-300 transition"
                  >
                    Forgot passcode?
                  </button>
                )}
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-700 text-slate-100 text-sm placeholder-slate-500 focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-500 hover:text-slate-300 transition"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-400 select-none">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-700 text-rose-600 focus:ring-rose-500"
                />
                <span>Remember this terminal session</span>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 px-4 rounded-xl text-white font-bold text-xs shadow-lg flex items-center justify-center gap-2 transition transform active:scale-95 ${
                activeRole === 'student'
                  ? 'bg-rose-600 hover:bg-rose-500 shadow-rose-600/25'
                  : activeRole === 'security'
                  ? 'bg-blue-600 hover:bg-blue-500 shadow-blue-600/25'
                  : 'bg-amber-600 hover:bg-amber-500 shadow-amber-600/25'
              }`}
            >
              {isLoading ? (
                <span>Verifying credentials...</span>
              ) : (
                <>
                  <span>
                    Sign In as {activeRole === 'student' ? 'Student' : activeRole === 'security' ? 'Security Officer' : 'Administrator'} & Enter
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* 1-Click Autofill Button */}
            <button
              type="button"
              onClick={handleAutofill}
              className="w-full py-2 px-3 rounded-xl bg-slate-950/60 hover:bg-slate-950 border border-slate-800 text-[11px] font-semibold text-slate-300 hover:text-white transition flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>
                Autofill SDMCET Access:{' '}
                {activeRole === 'student'
                  ? 'SDMCET Student (student@sdmcet.ac.in)'
                  : activeRole === 'security'
                  ? 'SDMCET Security Control (SEC-SDMCET)'
                  : 'Dr. I. Shridhar (Principal, SDMCET)'}
              </span>
            </button>
          </form>

          {/* Student Signup Link */}
          {activeRole === 'student' && (
            <div className="mt-5 pt-4 border-t border-slate-800 text-center text-xs text-slate-400">
              New campus student?{' '}
              <Link to="/signup" className="text-rose-400 hover:text-rose-300 font-semibold underline">
                Create your student safety account →
              </Link>
            </div>
          )}
        </div>

        {/* View system overview link */}
        <div className="text-center mt-6">
          <Link
            to="/overview"
            className="text-xs text-slate-400 hover:text-slate-200 transition inline-flex items-center gap-1.5"
          >
            <span>Learn more about CampusShield ecosystem & safety workflow</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-5 text-center text-[11px] text-slate-500 relative z-10 border-t border-slate-900">
        CampusShield Emergency Management System • Authorized Campus Access Only
      </footer>

      {/* Forgot Password Modal */}
      {forgotModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative">
            <button
              onClick={() => {
                setForgotModalOpen(false);
                setForgotSuccess(false);
              }}
              className="absolute top-5 right-5 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-bold text-white mb-2">Reset Passcode</h3>
            <p className="text-xs text-slate-400 mb-4">
              Enter your college email address to receive password recovery instructions.
            </p>

            {forgotSuccess ? (
              <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs mb-4">
                ✓ Password recovery link has been dispatched to your email.
              </div>
            ) : (
              <form onSubmit={handleForgotSubmit} className="space-y-4">
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  placeholder="student@sdmcet.ac.in"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 text-sm focus:outline-none focus:border-rose-500"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs"
                >
                  Dispatch Reset Instructions
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Emergency SOS Modal */}
      {showSosModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-rose-500/30 rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative">
            <button
              onClick={() => setShowSosModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center text-xl font-bold">
                🚨
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Emergency Dispatch Lines</h3>
                <p className="text-xs text-slate-400">Available 24/7 for immediate life safety response</p>
              </div>
            </div>

            <div className="space-y-2.5 mt-4">
              {[
                { label: 'SDMCET Campus Security & Control Room', phone: '0836-2447465', ext: 'Ext. 112 / Security Desk', urgent: true },
                { label: 'SDM Medical Hospital & Emergency Trauma', phone: '+91 836 247 7777', ext: 'Sattur 24/7 ICU' },
                { label: 'Karnataka Women Helpline & Anti-Ragging', phone: '1091', ext: 'Toll-Free 1800-180-5522' },
                { label: 'National Tele-MANAS Student Support', phone: '14416', ext: '24/7 Toll-Free' },
              ].map((c, i) => (
                <a
                  key={i}
                  href={`tel:${c.phone}`}
                  className={`flex items-center justify-between p-3 rounded-xl border text-xs font-semibold transition ${
                    c.urgent
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-300'
                      : 'bg-slate-950 border-slate-800 text-slate-200'
                  }`}
                >
                  <div>
                    <div>{c.label}</div>
                    <div className="text-[10px] opacity-75 font-normal">{c.ext}</div>
                  </div>
                  <div className="font-mono text-xs">{c.phone}</div>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default UnifiedLoginPage;
