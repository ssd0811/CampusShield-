import { User, SecurityOfficer } from '../types/user';

// Only official SDMCET Dharwad institutional accounts — no mock or invented personnel.
export const INITIAL_SECURITY_OFFICERS: SecurityOfficer[] = [
  {
    id: 'SEC-SDMCET-01',
    name: 'SDMCET Campus Security Control Room',
    badgeNumber: 'SEC-SDMCET',
    rank: 'Campus Security Desk',
    phone: '0836-2447465',
    email: 'security@sdmcet.ac.in',
    status: 'Available',
    assignedZone: 'Dhavalagiri Main Campus, SDMCET Dharwad',
    activeIncidents: 0
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'USR-ADM-01',
    name: 'Dr. I. Shridhar',
    email: 'principal@sdmcet.ac.in',
    role: 'Admin',
    department: 'Office of the Principal, SDMCET Dharwad',
    phone: '0836-2447465',
    status: 'Active',
    joinedDate: '2024-01-01'
  },
  {
    id: 'USR-SEC-01',
    name: 'SDMCET Campus Security Control Room',
    email: 'security@sdmcet.ac.in',
    role: 'Security',
    badgeNumber: 'SEC-SDMCET',
    department: 'Campus Security, SDMCET Dharwad',
    phone: '0836-2447465',
    status: 'Active',
    joinedDate: '2024-01-01'
  }
];
