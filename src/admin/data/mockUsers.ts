import { User, SecurityOfficer } from '../types/user';

export const INITIAL_SECURITY_OFFICERS: SecurityOfficer[] = [
  {
    id: 'SEC-101',
    name: 'Insp. Vikram Singh',
    badgeNumber: 'CS-041',
    rank: 'Inspector / Quick Reaction Team Lead',
    phone: '+91 98765 41001',
    email: 'vikram.singh@sdmcet.ac.in',
    status: 'Responding',
    assignedZone: 'Zone 1 - CSE & Computing Facility Block',
    activeIncidents: 2
  },
  {
    id: 'SEC-102',
    name: 'Officer Rahul Sharma',
    badgeNumber: 'CS-892',
    rank: 'Senior Patrol Specialist',
    phone: '+91 98765 89200',
    email: 'rahul.sharma@sdmcet.ac.in',
    status: 'On Patrol',
    assignedZone: 'Zone 2 - Electrical Sciences & Mechanical CAD Wing',
    activeIncidents: 1
  },
  {
    id: 'SEC-103',
    name: 'Officer Sunita Deshmukh',
    badgeNumber: 'CS-108',
    rank: 'Women Safety Squad In-charge',
    phone: '+91 98765 10800',
    email: 'sunita.deshmukh@sdmcet.ac.in',
    status: 'Available',
    assignedZone: 'Zone 3 - Sharada & Nethravathi Girls Hostel Complex',
    activeIncidents: 1
  },
  {
    id: 'SEC-104',
    name: 'Dr. Amit Kulkarni',
    badgeNumber: 'MED-104',
    rank: 'SDM Medical Center Liaison / EMT Lead',
    phone: '+91 836 247 7777',
    email: 'amit.kulkarni@sdmcet.ac.in',
    status: 'Responding',
    assignedZone: 'Zone 4 - SDMCET Health Care Center & Dispensary',
    activeIncidents: 1
  },
  {
    id: 'SEC-105',
    name: 'Officer Maya Patel',
    badgeNumber: 'CS-095',
    rank: 'Patrol Officer',
    phone: '+91 98765 09500',
    email: 'maya.patel@sdmcet.ac.in',
    status: 'Available',
    assignedZone: 'Zone 5 - Main Gate Kalaghatagi Road & Bus Bay',
    activeIncidents: 0
  },
  {
    id: 'SEC-106',
    name: 'Officer Gurpreet Singh',
    badgeNumber: 'CS-073',
    rank: 'Night Patrol Specialist',
    phone: '+91 98765 07300',
    email: 'gurpreet.singh@sdmcet.ac.in',
    status: 'Off Duty',
    assignedZone: 'Zone 6 - Boys Hostel Blocks & Sports Ground',
    activeIncidents: 0
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'USR-STU-01',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@sdmcet.ac.in',
    role: 'Student',
    studentId: '2SD21CS042',
    department: 'Computer Science & Engineering',
    phone: '+91 98765 43210',
    status: 'Active',
    lastActive: '2026-10-02T16:20:00Z',
    joinedDate: '2024-08-01'
  },
  {
    id: 'USR-STU-02',
    name: 'Priya Kulkarni',
    email: 'priya.k@sdmcet.ac.in',
    role: 'Student',
    studentId: '2SD21EC085',
    department: 'Electronics & Communication Engineering',
    phone: '+91 98765 67890',
    status: 'Active',
    lastActive: '2026-10-03T11:05:00Z',
    joinedDate: '2024-08-01'
  },
  {
    id: 'USR-STU-03',
    name: 'Ananya Hegde',
    email: 'ananya.h@sdmcet.ac.in',
    role: 'Student',
    studentId: '2SD22IS029',
    department: 'Information Science & Engineering',
    phone: '+91 98765 11990',
    status: 'Active',
    lastActive: '2026-10-03T19:30:00Z',
    joinedDate: '2025-08-01'
  },
  {
    id: 'USR-SEC-01',
    name: 'Insp. Vikram Singh',
    email: 'vikram.singh@sdmcet.ac.in',
    role: 'Security',
    badgeNumber: 'CS-041',
    department: 'Quick Reaction Team',
    phone: '+91 98765 41001',
    status: 'Active',
    lastActive: '2026-10-03T20:10:00Z',
    joinedDate: '2022-01-15'
  },
  {
    id: 'USR-SEC-02',
    name: 'Officer Rahul Sharma',
    email: 'rahul.sharma@sdmcet.ac.in',
    role: 'Security',
    badgeNumber: 'CS-892',
    department: 'Campus Patrol Division',
    phone: '+91 98765 89200',
    status: 'Active',
    lastActive: '2026-10-03T20:45:00Z',
    joinedDate: '2023-04-10'
  },
  {
    id: 'USR-ADM-01',
    name: 'Dr. I. Shridhar',
    email: 'principal@sdmcet.ac.in',
    role: 'Admin',
    department: 'Office of the Principal, SDMCET',
    phone: '0836-2447465',
    status: 'Active',
    lastActive: '2026-10-03T20:55:00Z',
    joinedDate: '2019-06-01'
  }
];
