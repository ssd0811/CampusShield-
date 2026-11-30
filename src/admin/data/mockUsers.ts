import { User, SecurityOfficer } from '../types/user';

export const INITIAL_SECURITY_OFFICERS: SecurityOfficer[] = [
  {
    id: 'SEC-101',
    name: 'Insp. Vikram Singh',
    badgeNumber: 'CS-041',
    rank: 'Inspector / Quick Reaction Team Lead',
    phone: '+91 98765 41001',
    email: 'vikram.singh@campusshield.edu',
    status: 'Responding',
    assignedZone: 'Zone 1 - Ramanujan Science Complex',
    activeIncidents: 2
  },
  {
    id: 'SEC-102',
    name: 'Officer Rahul Sharma',
    badgeNumber: 'CS-892',
    rank: 'Senior Patrol Specialist',
    phone: '+91 98765 89200',
    email: 'rahul.sharma@campusshield.edu',
    status: 'On Patrol',
    assignedZone: 'Zone 2 - Aryabhata Block & North Gates',
    activeIncidents: 1
  },
  {
    id: 'SEC-103',
    name: 'Officer Sunita Deshmukh',
    badgeNumber: 'CS-108',
    rank: 'Women Safety Squad In-charge',
    phone: '+91 98765 10800',
    email: 'sunita.deshmukh@campusshield.edu',
    status: 'Available',
    assignedZone: 'Zone 3 - Hostel Block & Dining Hall',
    activeIncidents: 1
  },
  {
    id: 'SEC-104',
    name: 'Dr. Amit Kulkarni',
    badgeNumber: 'MED-104',
    rank: 'Campus Medical Officer / EMT Lead',
    phone: '+91 98765 10201',
    email: 'amit.kulkarni@campusshield.edu',
    status: 'Responding',
    assignedZone: 'Zone 4 - Campus Health Centre & Dispensary',
    activeIncidents: 1
  },
  {
    id: 'SEC-105',
    name: 'Officer Maya Patel',
    badgeNumber: 'CS-095',
    rank: 'Patrol Officer',
    phone: '+91 98765 09500',
    email: 'maya.patel@campusshield.edu',
    status: 'Available',
    assignedZone: 'Zone 5 - Perimeter Gates & Parking Deck',
    activeIncidents: 0
  },
  {
    id: 'SEC-106',
    name: 'Officer Gurpreet Singh',
    badgeNumber: 'CS-073',
    rank: 'Night Patrol Specialist',
    phone: '+91 98765 07300',
    email: 'gurpreet.singh@campusshield.edu',
    status: 'Off Duty',
    assignedZone: 'Zone 6 - South Gate & Sports Pavilion',
    activeIncidents: 0
  }
];

export const INITIAL_USERS: User[] = [
  {
    id: 'USR-STU-01',
    name: 'Aarav Sharma',
    email: 'aarav.student@campus.edu.in',
    role: 'Student',
    department: 'Computer Science & Engineering',
    phone: '+91 98765 43210',
    status: 'Active',
    lastActive: '2026-10-02T16:20:00Z',
    joinedDate: '2024-08-01'
  },
  {
    id: 'USR-STU-02',
    name: 'Priya Patel',
    email: 'priya.patel@campus.edu.in',
    role: 'Student',
    department: 'Electrical Engineering',
    phone: '+91 98765 67890',
    status: 'Active',
    lastActive: '2026-10-03T11:05:00Z',
    joinedDate: '2024-08-01'
  },
  {
    id: 'USR-STU-03',
    name: 'Ananya Iyer',
    email: 'ananya.iyer@campus.edu.in',
    role: 'Student',
    department: 'Biotechnology & Biochemical Engg',
    phone: '+91 98765 11990',
    status: 'Active',
    lastActive: '2026-10-03T19:30:00Z',
    joinedDate: '2025-08-01'
  },
  {
    id: 'USR-SEC-01',
    name: 'Insp. Vikram Singh',
    email: 'vikram.singh@campusshield.edu',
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
    email: 'rahul.sharma@campusshield.edu',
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
    name: 'Prof. Rajesh K. Verma',
    email: 'admin@campusshield.edu',
    role: 'Admin',
    department: 'Office of the Chief Proctor',
    phone: '+91 (011) 2659-1000',
    status: 'Active',
    lastActive: '2026-10-03T20:55:00Z',
    joinedDate: '2020-07-01'
  }
];
