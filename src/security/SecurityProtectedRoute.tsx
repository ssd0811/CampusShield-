import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

export const SecurityProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const rawOfficer = localStorage.getItem('campusshield_security_officer');

  if (!rawOfficer) {
    return <Navigate to="/login?role=security" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default SecurityProtectedRoute;
