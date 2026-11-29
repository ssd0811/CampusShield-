import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

// Providers
import { AuthProvider } from './context/AuthContext';
import { IncidentProvider } from './context/IncidentContext';
import { NotificationProvider } from './context/NotificationContext';
import { AuthProvider as AdminAuthProvider } from './admin/context/AuthContext';
import { ToastProvider as AdminToastProvider } from './admin/context/ToastContext';

// Common Components & Protected Routes
import { ProtectedRoute } from './components/common/ProtectedRoute';
import { SecurityProtectedRoute } from './security/SecurityProtectedRoute';
import { StudentLayout } from './components/layout/StudentLayout';
import { RoleSwitcher } from './components/common/RoleSwitcher';

// Authentication & Entry
import { UnifiedLoginPage } from './pages/auth/UnifiedLoginPage';
import { SignupPage } from './pages/auth/SignupPage';

// System Overview (Optional Tour)
import { LandingPage } from './pages/landing/LandingPage';

// Student Portal Pages
import { DashboardPage } from './pages/dashboard/DashboardPage';
import { ReportIncidentPage } from './pages/report/ReportIncidentPage';
import { MyIncidentsPage } from './pages/incidents/MyIncidentsPage';
import { IncidentDetailsPage } from './pages/incidents/IncidentDetailsPage';
import { NotificationsPage } from './pages/notifications/NotificationsPage';
import { ProfilePage } from './pages/profile/ProfilePage';

// Security Portal Pages
import { SecurityDashboard } from './security/SecurityDashboard';
import { IncidentList as SecurityIncidentList } from './security/IncidentList';
import { IncidentDetails as SecurityIncidentDetails } from './security/IncidentDetails';
import { SecurityNotifications } from './security/SecurityNotifications';
import { SecurityProfile } from './security/SecurityProfile';
import { SecuritySettings } from './security/SecuritySettings';

// Admin Portal Pages & Components
import { AdminLayout } from './admin/components/layout/AdminLayout';
import { ProtectedRoute as AdminProtectedRoute } from './admin/components/common/ProtectedRoute';
import { DashboardPage as AdminDashboardPage } from './admin/pages/Dashboard/DashboardPage';
import { IncidentsPage as AdminIncidentsPage } from './admin/pages/Incidents/IncidentsPage';
import { UsersPage as AdminUsersPage } from './admin/pages/Users/UsersPage';
import { PrioritiesPage as AdminPrioritiesPage } from './admin/pages/Priorities/PrioritiesPage';
import { ReportsPage as AdminReportsPage } from './admin/pages/Reports/ReportsPage';
import { NotFoundPage as AdminNotFoundPage } from './admin/pages/NotFound/NotFoundPage';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <NotificationProvider>
          <IncidentProvider>
            <AdminAuthProvider>
              <AdminToastProvider>
                <Routes>
                  {/* STARTING GATEWAY: Unified Login & Role Entry */}
                  <Route path="/" element={<UnifiedLoginPage />} />
                  <Route path="/login" element={<UnifiedLoginPage />} />
                  <Route path="/signup" element={<SignupPage />} />

                  {/* System Architecture & Overview */}
                  <Route path="/overview" element={<LandingPage />} />

                  {/* Protected Student Portal Routes */}
                  <Route
                    element={
                      <ProtectedRoute>
                        <StudentLayout />
                      </ProtectedRoute>
                    }
                  >
                    <Route path="/dashboard" element={<DashboardPage />} />
                    <Route path="/report" element={<ReportIncidentPage />} />
                    <Route path="/incidents" element={<MyIncidentsPage />} />
                    <Route path="/incidents/:id" element={<IncidentDetailsPage />} />
                    <Route path="/notifications" element={<NotificationsPage />} />
                    <Route path="/profile" element={<ProfilePage />} />
                  </Route>

                  {/* Security Portal Routes */}
                  <Route path="/security/login" element={<Navigate to="/login?role=security" replace />} />
                  <Route path="/security" element={<Navigate to="/security/dashboard" replace />} />
                  <Route
                    path="/security/dashboard"
                    element={
                      <SecurityProtectedRoute>
                        <SecurityDashboard />
                      </SecurityProtectedRoute>
                    }
                  />
                  <Route
                    path="/security/incidents"
                    element={
                      <SecurityProtectedRoute>
                        <SecurityIncidentList />
                      </SecurityProtectedRoute>
                    }
                  />
                  <Route
                    path="/security/incidents/:id"
                    element={
                      <SecurityProtectedRoute>
                        <SecurityIncidentDetails />
                      </SecurityProtectedRoute>
                    }
                  />
                  <Route
                    path="/security/notifications"
                    element={
                      <SecurityProtectedRoute>
                        <SecurityNotifications />
                      </SecurityProtectedRoute>
                    }
                  />
                  <Route
                    path="/security/profile"
                    element={
                      <SecurityProtectedRoute>
                        <SecurityProfile />
                      </SecurityProtectedRoute>
                    }
                  />
                  <Route
                    path="/security/settings"
                    element={
                      <SecurityProtectedRoute>
                        <SecuritySettings />
                      </SecurityProtectedRoute>
                    }
                  />

                  {/* Admin Portal Routes */}
                  <Route path="/admin/login" element={<Navigate to="/login?role=admin" replace />} />
                  <Route
                    element={
                      <AdminProtectedRoute />
                    }
                  >
                    <Route element={<AdminLayout />}>
                      <Route path="/admin" element={<AdminDashboardPage />} />
                      <Route path="/admin/dashboard" element={<Navigate to="/admin" replace />} />
                      <Route path="/admin/incidents" element={<AdminIncidentsPage />} />
                      <Route path="/admin/users" element={<AdminUsersPage />} />
                      <Route path="/admin/priorities" element={<AdminPrioritiesPage />} />
                      <Route path="/admin/reports" element={<AdminReportsPage />} />
                      <Route path="/admin/*" element={<AdminNotFoundPage />} />
                    </Route>
                  </Route>

                  {/* Catch-all Fallback */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>

                {/* Global Role Switcher for Seamless Multi-User Demonstration */}
                <RoleSwitcher />
              </AdminToastProvider>
            </AdminAuthProvider>
          </IncidentProvider>
        </NotificationProvider>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
