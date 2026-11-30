import { Student } from '../types/auth';
import { CreateIncidentDTO, EvidenceItem, Incident as StudentIncident, IncidentPriority, IncidentStatus, IncidentTimelineEvent } from '../types/incident';
import { Incident as AdminIncident, IncidentTimelineEvent as AdminTimelineEvent } from '../admin/types/incident';

export interface UnifiedIncident {
  id: string;
  title: string;
  category: string;
  type: string;
  description: string;
  priority: IncidentPriority;
  status: IncidentStatus; // 'REPORTED' | 'RECEIVED' | 'ASSIGNED' | 'IN PROGRESS' | 'RESOLVED'
  
  // Student / Reporter details
  studentId: string;
  studentName: string;
  studentEmail: string;
  studentPhone: string;
  reportedBy: {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: 'Student' | 'Faculty' | 'Staff' | 'Visitor';
  };

  // Location
  location: {
    building: string;
    roomOrArea: string;
    buildingOrArea: string;
    landmark?: string;
    landmarkDetails?: string;
    latitude: number | null;
    longitude: number | null;
    coordinates?: { lat: number; lng: number };
    isAutoDetected: boolean;
    accuracy?: number | null;
    detectedAt?: string;
  };

  // Evidence
  evidence: EvidenceItem[];
  imageUrl?: string;

  // Security assignment
  assignedTo?: {
    id?: string;
    name: string;
    badgeNumber?: string;
    phone?: string;
    unit?: string;
    assignedAt?: string;
  };
  assignedSecurity?: {
    id: string;
    name: string;
    badgeNumber: string;
    phone: string;
    assignedAt: string;
  };

  // Timeline & Notes
  timeline: IncidentTimelineEvent[];
  notes?: string[];

  // Resolution details
  resolutionDetails?: {
    resolvedAt: string;
    resolvedBy: string;
    resolutionNotes: string;
  };
  resolvedAt?: string;

  // Metadata
  createdAt: string;
  reportedAt: string;
  updatedAt: string;
}

export const UNIFIED_STORAGE_KEY = 'campusshield_unified_incidents_sdmcet_v1';

export function normalizeStatusToStudent(status: string): IncidentStatus {
  const s = status.toUpperCase().trim();
  if (s === 'PENDING' || s === 'REPORTED' || s === 'NEW') return 'REPORTED';
  if (s === 'RECEIVED' || s === 'TRIAGED') return 'RECEIVED';
  if (s === 'ASSIGNED' || s === 'ACCEPTED') return 'ASSIGNED';
  if (s === 'IN PROGRESS' || s === 'ON SCENE' || s === 'RESPONDING') return 'IN PROGRESS';
  if (s === 'RESOLVED' || s === 'CLOSED') return 'RESOLVED';
  return 'REPORTED';
}

export function normalizeStatusToAdmin(status: IncidentStatus | string): 'Pending' | 'In Progress' | 'Resolved' {
  const s = status.toUpperCase().trim();
  if (s === 'REPORTED' || s === 'RECEIVED' || s === 'PENDING' || s === 'NEW') return 'Pending';
  if (s === 'ASSIGNED' || s === 'IN PROGRESS' || s === 'ON SCENE' || s === 'ACCEPTED') return 'In Progress';
  if (s === 'RESOLVED' || s === 'CLOSED') return 'Resolved';
  return 'Pending';
}

export function normalizeStatusToSecurity(status: IncidentStatus | string): 'New' | 'Accepted' | 'On Scene' | 'Resolved' {
  const s = status.toUpperCase().trim();
  if (s === 'REPORTED' || s === 'RECEIVED' || s === 'PENDING' || s === 'NEW') return 'New';
  if (s === 'ASSIGNED') return 'Accepted';
  if (s === 'IN PROGRESS' || s === 'ON SCENE') return 'On Scene';
  if (s === 'RESOLVED') return 'Resolved';
  return 'New';
}

function createStudentTimeline(status: IncidentStatus, createdAt: string, assignedOfficerName?: string): IncidentTimelineEvent[] {
  const stages: IncidentStatus[] = ['REPORTED', 'RECEIVED', 'ASSIGNED', 'IN PROGRESS', 'RESOLVED'];
  const currentIndex = stages.indexOf(status);

  return [
    {
      status: 'REPORTED',
      label: 'Incident Reported',
      timestamp: createdAt,
      completed: currentIndex >= 0,
      isCurrent: status === 'REPORTED',
      notes: 'Initial emergency report submitted via CampusShield App.',
    },
    {
      status: 'RECEIVED',
      label: 'Received & Triaged',
      timestamp: currentIndex >= 1 ? createdAt : undefined,
      completed: currentIndex >= 1,
      isCurrent: status === 'RECEIVED',
      notes: 'Campus Security Control Room verified incident priority and coordinates.',
      actorName: 'Central Dispatch Command',
    },
    {
      status: 'ASSIGNED',
      label: 'Security Team Assigned',
      timestamp: currentIndex >= 2 ? createdAt : undefined,
      completed: currentIndex >= 2,
      isCurrent: status === 'ASSIGNED',
      notes: assignedOfficerName ? `Dispatched to ${assignedOfficerName}.` : 'Quick Reaction Team dispatched to campus location.',
      actorName: assignedOfficerName || 'Quick Reaction Team (QRT)',
    },
    {
      status: 'IN PROGRESS',
      label: 'Action In Progress',
      timestamp: currentIndex >= 3 ? createdAt : undefined,
      completed: currentIndex >= 3,
      isCurrent: status === 'IN PROGRESS',
      notes: 'Security personnel on scene. Safety perimeter cordoned off and response active.',
      actorName: assignedOfficerName || 'Patrol Unit',
    },
    {
      status: 'RESOLVED',
      label: 'Resolved & Secured',
      timestamp: currentIndex >= 4 ? createdAt : undefined,
      completed: currentIndex >= 4,
      isCurrent: status === 'RESOLVED',
      notes: 'Hazard neutralized. Site inspected and confirmed safe by campus proctorial board.',
      actorName: 'Chief Proctor Office',
    },
  ];
}

const INITIAL_UNIFIED_INCIDENTS: UnifiedIncident[] = [
  {
    id: 'CS-2026-0042',
    title: 'Exposed 440V live electrical wiring near CSE Block staircase 2nd floor',
    category: 'Electrical Hazard',
    type: 'Fire / Hazard',
    description: 'Observed sparking wires dangling from the 2nd floor staircase junction box near the CSE department and Computing Centre. Heavy student movement during afternoon lab changeover.',
    priority: 'Critical',
    status: 'IN PROGRESS',
    studentId: 'std_aarav_2026',
    studentName: 'Aarav Sharma',
    studentEmail: 'aarav.sharma@sdmcet.ac.in',
    studentPhone: '+91 98765 43210',
    reportedBy: {
      id: 'std_aarav_2026',
      name: 'Aarav Sharma',
      email: 'aarav.sharma@sdmcet.ac.in',
      phone: '+91 98765 43210',
      role: 'Student',
    },
    location: {
      building: 'CSE & Computer Center Block (Ground & 2nd Floor)',
      buildingOrArea: 'CSE & Computer Center Block (Ground & 2nd Floor)',
      roomOrArea: '2nd Floor Stairwell near Computing Centre',
      landmark: 'Adjacent to CSE Dept Staff Room & Server Lab',
      landmarkDetails: '2nd Floor Stairwell near CSE Dept Server Lab',
      latitude: 15.4211,
      longitude: 75.0031,
      coordinates: { lat: 15.4211, lng: 75.0031 },
      isAutoDetected: true,
      accuracy: 5,
      detectedAt: '2026-10-02T16:15:00Z',
    },
    evidence: [
      {
        id: 'ev_seed_1',
        name: 'electrical_sparking_lab.jpg',
        size: 1420000,
        type: 'image/jpeg',
        previewUrl: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=600&auto=format&fit=crop&q=80',
        uploadedAt: '2026-10-02T16:15:20Z',
      },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544724569-5f546fd6f2b5?w=600&auto=format&fit=crop&q=80',
    assignedTo: {
      id: 'SEC-102',
      name: 'Officer Rahul Sharma',
      badgeNumber: 'CS-892',
      phone: '+91 98765 89200',
      unit: 'SDMCET Campus QRT Patrol',
      assignedAt: '2026-10-02T16:22:00Z',
    },
    assignedSecurity: {
      id: 'SEC-102',
      name: 'Officer Rahul Sharma',
      badgeNumber: 'CS-892',
      phone: '+91 98765 89200',
      assignedAt: '2026-10-02T16:22:00Z',
    },
    timeline: createStudentTimeline('IN PROGRESS', '2026-10-02T16:15:00Z', 'Officer Rahul Sharma'),
    notes: [
      'Dispatched rapidly to prevent student contact.',
      'Campus electrical substation crew on site with Officer Sharma; main breaker isolated.',
    ],
    createdAt: '2026-10-02T16:15:00Z',
    reportedAt: '2026-10-02T16:15:00Z',
    updatedAt: '2026-10-02T16:40:00Z',
  },
  {
    id: 'CS-2026-0044',
    title: 'Chemical fume detected in Chemical Engineering Lab 1, Dhavalagiri Block',
    category: 'Fire',
    type: 'Fire / Hazard',
    description: 'Exothermic reaction during process control lab experiment caused concentrated fumes in Chemical Engineering Lab 204. Exhaust activated, students evacuated safely.',
    priority: 'Critical',
    status: 'REPORTED',
    studentId: 'std_aarav_2026',
    studentName: 'Aarav Sharma',
    studentEmail: 'aarav.sharma@sdmcet.ac.in',
    studentPhone: '+91 98765 43210',
    reportedBy: {
      id: 'std_aarav_2026',
      name: 'Aarav Sharma',
      email: 'aarav.sharma@sdmcet.ac.in',
      phone: '+91 98765 43210',
      role: 'Student',
    },
    location: {
      building: 'Chemical & Materials Science Block',
      buildingOrArea: 'Chemical & Materials Science Block',
      roomOrArea: 'Reaction Engg Lab 204 (2nd Floor)',
      landmark: 'Above Chemistry Lab & Near CAD Center',
      landmarkDetails: '2nd Floor Chemical Engg Wing, Room 204',
      latitude: 15.4215,
      longitude: 75.0028,
      coordinates: { lat: 15.4215, lng: 75.0028 },
      isAutoDetected: true,
      accuracy: 5,
    },
    evidence: [
      {
        id: 'ev_chem_smoke',
        name: 'smoke_lab_fumes.jpg',
        size: 1820000,
        type: 'image/jpeg',
        previewUrl: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=600&auto=format&fit=crop&q=80',
        uploadedAt: '2026-10-03T09:12:00Z',
      },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=600&auto=format&fit=crop&q=80',
    timeline: createStudentTimeline('REPORTED', '2026-10-03T09:12:00Z'),
    notes: ['Exhaust fume scrubbers initiated by lab attendant.'],
    createdAt: '2026-10-03T09:12:00Z',
    reportedAt: '2026-10-03T09:12:00Z',
    updatedAt: '2026-10-03T09:12:00Z',
  },
  {
    id: 'CS-2026-0038',
    title: 'Heat exhaustion and dehydration collapse at SDMCET Sports Ground',
    category: 'Medical Emergency',
    type: 'Medical Emergency',
    description: 'Student suffered severe dehydration while training on the SDMCET cricket/athletics ground. Campus dispensary EMT attended with emergency hydration.',
    priority: 'High',
    status: 'RESOLVED',
    studentId: 'std_aarav_2026',
    studentName: 'Aarav Sharma',
    studentEmail: 'aarav.sharma@sdmcet.ac.in',
    studentPhone: '+91 98765 43210',
    reportedBy: {
      id: 'std_aarav_2026',
      name: 'Aarav Sharma',
      email: 'aarav.sharma@sdmcet.ac.in',
      phone: '+91 98765 43210',
      role: 'Student',
    },
    location: {
      building: 'Indoor Sports Complex & Gymnasium',
      buildingOrArea: 'Indoor Sports Complex & Gymnasium',
      roomOrArea: 'Main Playground Pavillion',
      landmark: 'Near Open Lawn & Mango Grove Area',
      landmarkDetails: 'Main Playground Pavillion Shaded Bleachers',
      latitude: 15.4220,
      longitude: 75.0040,
      coordinates: { lat: 15.4220, lng: 75.0040 },
      isAutoDetected: true,
      accuracy: 8,
    },
    evidence: [],
    assignedTo: {
      id: 'SEC-104',
      name: 'Dr. Amit Kulkarni (Medical Officer)',
      unit: 'SDM Medical Hospital Emergency Unit',
      phone: '+91 836 247 7777',
      badgeNumber: 'MED-104',
      assignedAt: '2026-09-29T14:24:00Z',
    },
    assignedSecurity: {
      id: 'SEC-104',
      name: 'Dr. Amit Kulkarni (Medical Officer)',
      badgeNumber: 'MED-104',
      phone: '+91 836 247 7777',
      assignedAt: '2026-09-29T14:24:00Z',
    },
    resolutionDetails: {
      resolvedAt: '2026-09-29T15:10:00Z',
      resolvedBy: 'Dr. Amit Kulkarni',
      resolutionNotes: 'Patient treated with IV fluids and vitals stabilized at SDMCET Health Care Center. Escorted safely to hostel room.',
    },
    resolvedAt: '2026-09-29T15:10:00Z',
    timeline: createStudentTimeline('RESOLVED', '2026-09-29T14:20:00Z', 'Dr. Amit Kulkarni'),
    notes: ['Hydration fluids given. Vitals returned to normal.'],
    createdAt: '2026-09-29T14:20:00Z',
    reportedAt: '2026-09-29T14:20:00Z',
    updatedAt: '2026-09-29T15:10:00Z',
  },
  {
    id: 'CS-2026-0029',
    title: 'Water pipe leak in SDMCET Boys Hostel Block 1 corridor',
    category: 'Infrastructure Problem',
    type: 'Facility & Utility',
    description: 'High pressure plumbing pipeline crack near ground floor washrooms in Boys Hostel Block 1 (Dhavalagiri). Water accumulation in the common passageway.',
    priority: 'Medium',
    status: 'RESOLVED',
    studentId: 'std_aarav_2026',
    studentName: 'Aarav Sharma',
    studentEmail: 'aarav.sharma@sdmcet.ac.in',
    studentPhone: '+91 98765 43210',
    reportedBy: {
      id: 'std_aarav_2026',
      name: 'Aarav Sharma',
      email: 'aarav.sharma@sdmcet.ac.in',
      phone: '+91 98765 43210',
      role: 'Student',
    },
    location: {
      building: 'SDMCET Boys Hostel (Block 1 / Dhavalagiri)',
      buildingOrArea: 'SDMCET Boys Hostel (Block 1 / Dhavalagiri)',
      roomOrArea: 'Ground Floor Wing B Passageway',
      landmark: 'Near Hostel Mess & Dining Hall Entry',
      landmarkDetails: 'Ground Floor Passageway near Dining Hall',
      latitude: 15.4205,
      longitude: 75.0020,
      coordinates: { lat: 15.4205, lng: 75.0020 },
      isAutoDetected: false,
    },
    evidence: [
      {
        id: 'ev_seed_2',
        name: 'pipeline_burst_hostel.jpg',
        size: 980000,
        type: 'image/jpeg',
        previewUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80',
        uploadedAt: '2026-09-25T11:05:00Z',
      },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80',
    assignedTo: {
      id: 'FAC-404',
      name: 'Ramesh Kumar (Hostel Maintenance)',
      unit: 'SDMCET Estate & Facility Works',
      badgeNumber: 'FAC-404',
      phone: '0836-2447465',
    },
    resolutionDetails: {
      resolvedAt: '2026-09-25T13:30:00Z',
      resolvedBy: 'Estate Maintenance Team',
      resolutionNotes: 'Main overhead supply valve closed, joint repaired and sealed. Corridor mopped and dried.',
    },
    resolvedAt: '2026-09-25T13:30:00Z',
    timeline: createStudentTimeline('RESOLVED', '2026-09-25T11:00:00Z', 'Ramesh Kumar'),
    notes: ['Plumbing technician isolated line within 20 mins.'],
    createdAt: '2026-09-25T11:00:00Z',
    reportedAt: '2026-09-25T11:00:00Z',
    updatedAt: '2026-09-25T13:30:00Z',
  },
  {
    id: 'CS-2026-0045',
    title: 'Unauthorized vehicle entry attempt at SDMCET Main Gate (Kalaghatagi Road)',
    category: 'Security Issue',
    type: 'Security Threat',
    description: 'Unregistered four-wheeler attempted entry through Kalaghatagi Road main gate without SDMCET parking pass. Stopped at security checkpost.',
    priority: 'Medium',
    status: 'IN PROGRESS',
    studentId: 'std_priya_2026',
    studentName: 'Priya Kulkarni',
    studentEmail: 'priya.k@sdmcet.ac.in',
    studentPhone: '+91 98765 67890',
    reportedBy: {
      id: 'std_priya_2026',
      name: 'Priya Kulkarni',
      email: 'priya.k@sdmcet.ac.in',
      phone: '+91 98765 67890',
      role: 'Student',
    },
    location: {
      building: 'Main College Gate & Security Post (Kalaghatagi Road Entry)',
      buildingOrArea: 'Main College Gate & Security Post (Kalaghatagi Road Entry)',
      roomOrArea: 'Main Security Boom Barrier',
      landmark: 'Near Dhavalagiri Arch & Bus Bay',
      landmarkDetails: 'Kalaghatagi Road Main Gate Visitor Checkpoint',
      latitude: 15.4201,
      longitude: 75.0048,
      coordinates: { lat: 15.4201, lng: 75.0048 },
      isAutoDetected: true,
    },
    evidence: [],
    assignedTo: {
      id: 'SEC-102',
      name: 'Officer Rahul Sharma',
      badgeNumber: 'CS-892',
      phone: '+91 98765 89200',
      unit: 'SDMCET Main Gate Security Patrol',
      assignedAt: '2026-10-03T11:15:00Z',
    },
    assignedSecurity: {
      id: 'SEC-102',
      name: 'Officer Rahul Sharma',
      badgeNumber: 'CS-892',
      phone: '+91 98765 89200',
      assignedAt: '2026-10-03T11:15:00Z',
    },
    timeline: createStudentTimeline('IN PROGRESS', '2026-10-03T11:05:00Z', 'Officer Rahul Sharma'),
    notes: ['Gate security verified driver identity; visitor badge issued after registration.'],
    createdAt: '2026-10-03T11:05:00Z',
    reportedAt: '2026-10-03T11:05:00Z',
    updatedAt: '2026-10-03T11:20:00Z',
  },
  {
    id: 'CS-2026-0046',
    title: 'Pathway light trip on Girls Hostel road toward Central Library',
    category: 'Safety Concern',
    type: 'Security Threat',
    description: 'Post-dusk darkness along the walkway between Sharada Girls Hostel and Central Library due to tripped breaker. Campus safety escort patrol requested.',
    priority: 'High',
    status: 'REPORTED',
    studentId: 'std_ananya_2026',
    studentName: 'Ananya Hegde',
    studentEmail: 'ananya.h@sdmcet.ac.in',
    studentPhone: '+91 98765 11990',
    reportedBy: {
      id: 'std_ananya_2026',
      name: 'Ananya Hegde',
      email: 'ananya.h@sdmcet.ac.in',
      phone: '+91 98765 11990',
      role: 'Student',
    },
    location: {
      building: 'SDMCET Girls Hostel (Sharada & Nethravathi Blocks)',
      buildingOrArea: 'SDMCET Girls Hostel (Sharada & Nethravathi Blocks)',
      roomOrArea: 'Library Connecting Walkway',
      landmark: 'Near Central Library Lawn & Canteen Pathway',
      landmarkDetails: 'Connecting road from Sharada Girls Hostel to Library',
      latitude: 15.4218,
      longitude: 75.0025,
      coordinates: { lat: 15.4218, lng: 75.0025 },
      isAutoDetected: true,
    },
    evidence: [],
    timeline: createStudentTimeline('REPORTED', '2026-10-03T19:30:00Z'),
    notes: ['Women Safety Patrol mobile van alerted to station near library road.'],
    createdAt: '2026-10-03T19:30:00Z',
    reportedAt: '2026-10-03T19:30:00Z',
    updatedAt: '2026-10-03T19:30:00Z',
  },
];

let listeners: Array<() => void> = [];

function notifyListeners() {
  listeners.forEach((fn) => {
    try {
      fn();
    } catch (e) {
      console.error('Error notifying listener:', e);
    }
  });
  window.dispatchEvent(new Event('campusshield_data_updated'));
}

export const unifiedStore = {
  subscribe(fn: () => void): () => void {
    listeners.push(fn);
    return () => {
      listeners = listeners.filter((l) => l !== fn);
    };
  },

  getAll(): UnifiedIncident[] {
    try {
      const raw = localStorage.getItem(UNIFIED_STORAGE_KEY);
      if (!raw) {
        // Clean up any older versions
        localStorage.removeItem('campusshield_unified_incidents');
        localStorage.removeItem('campusshield_unified_incidents_v2');
        localStorage.removeItem('campusshield_unified_incidents_v3');
        localStorage.setItem(UNIFIED_STORAGE_KEY, JSON.stringify(INITIAL_UNIFIED_INCIDENTS));
        return INITIAL_UNIFIED_INCIDENTS;
      }
      return JSON.parse(raw);
    } catch {
      return INITIAL_UNIFIED_INCIDENTS;
    }
  },

  saveAll(incidents: UnifiedIncident[]): void {
    try {
      localStorage.setItem(UNIFIED_STORAGE_KEY, JSON.stringify(incidents));
      notifyListeners();
    } catch (e) {
      console.error('Failed to save unified incidents:', e);
    }
  },

  getById(id: string): UnifiedIncident | null {
    const all = this.getAll();
    return all.find((i) => i.id === id) || null;
  },

  getStudentIncidents(studentId: string): StudentIncident[] {
    const all = this.getAll();
    const studentItems = all.filter((i) => !studentId || i.studentId === studentId);
    return studentItems.map(toStudentIncident);
  },

  getAdminIncidents(): AdminIncident[] {
    const all = this.getAll();
    return all.map(toAdminIncident);
  },

  createFromStudent(dto: CreateIncidentDTO, student: Student): UnifiedIncident {
    const all = this.getAll();
    const nextNumber = all.length + 50;
    const incidentId = `CS-2026-${String(nextNumber).padStart(4, '0')}`;
    const nowIso = new Date().toISOString();

    const timeline = createStudentTimeline('REPORTED', nowIso);
    const firstImage = dto.evidence.length > 0 ? dto.evidence[0].previewUrl : undefined;

    const newIncident: UnifiedIncident = {
      id: incidentId,
      title: dto.title.trim(),
      category: dto.category,
      type: mapCategoryToAdminType(dto.category),
      description: dto.description.trim(),
      priority: dto.priority,
      status: 'REPORTED',
      studentId: student.id,
      studentName: student.fullName,
      studentEmail: student.email,
      studentPhone: student.phone,
      reportedBy: {
        id: student.id,
        name: student.fullName,
        email: student.email,
        phone: student.phone,
        role: 'Student',
      },
      location: {
        building: dto.location.buildingOrArea,
        buildingOrArea: dto.location.buildingOrArea,
        roomOrArea: dto.location.landmarkDetails || 'General Campus Area',
        landmark: dto.location.landmarkDetails,
        landmarkDetails: dto.location.landmarkDetails,
        latitude: dto.location.latitude,
        longitude: dto.location.longitude,
        coordinates: dto.location.latitude && dto.location.longitude 
          ? { lat: dto.location.latitude, lng: dto.location.longitude } 
          : undefined,
        isAutoDetected: dto.location.isAutoDetected,
        accuracy: dto.location.accuracy,
      },
      evidence: dto.evidence,
      imageUrl: firstImage,
      timeline,
      notes: [],
      createdAt: nowIso,
      reportedAt: nowIso,
      updatedAt: nowIso,
    };

    const updated = [newIncident, ...all];
    this.saveAll(updated);
    return newIncident;
  },

  assignSecurity(
    incidentId: string,
    officer: { id: string; name: string; badgeNumber: string; phone: string },
    note?: string
  ): UnifiedIncident {
    const all = this.getAll();
    const idx = all.findIndex((i) => i.id === incidentId);
    if (idx === -1) throw new Error('Incident not found');

    const cur = all[idx];
    const nowIso = new Date().toISOString();
    const newStatus: IncidentStatus = 'ASSIGNED';

    const updatedTimeline = cur.timeline.map((event) => {
      if (event.status === 'ASSIGNED') {
        return {
          ...event,
          completed: true,
          isCurrent: true,
          timestamp: nowIso,
          notes: `Assigned to ${officer.name} (${officer.badgeNumber}). ${note ? `Note: ${note}` : ''}`,
          actorName: officer.name,
        };
      }
      if (event.status === 'REPORTED' || event.status === 'RECEIVED') {
        return { ...event, completed: true, isCurrent: false };
      }
      return event;
    });

    const updatedIncident: UnifiedIncident = {
      ...cur,
      status: newStatus,
      assignedTo: {
        id: officer.id,
        name: officer.name,
        badgeNumber: officer.badgeNumber,
        phone: officer.phone,
        unit: 'Campus Safety Quick Reaction Team',
        assignedAt: nowIso,
      },
      assignedSecurity: {
        ...officer,
        assignedAt: nowIso,
      },
      updatedAt: nowIso,
      timeline: updatedTimeline,
      notes: note ? [...(cur.notes || []), note] : cur.notes,
    };

    all[idx] = updatedIncident;
    this.saveAll(all);
    return updatedIncident;
  },

  updateStatus(
    incidentId: string,
    status: IncidentStatus,
    resolutionNote?: string,
    actorName?: string
  ): UnifiedIncident {
    const all = this.getAll();
    const idx = all.findIndex((i) => i.id === incidentId);
    if (idx === -1) throw new Error('Incident not found');

    const cur = all[idx];
    const nowIso = new Date().toISOString();

    const stages: IncidentStatus[] = ['REPORTED', 'RECEIVED', 'ASSIGNED', 'IN PROGRESS', 'RESOLVED'];
    const currentIdx = stages.indexOf(status);

    const updatedTimeline = cur.timeline.map((event) => {
      const stageIdx = stages.indexOf(event.status);
      if (event.status === status) {
        return {
          ...event,
          completed: true,
          isCurrent: true,
          timestamp: nowIso,
          notes: resolutionNote || event.notes || `Status updated to ${status}`,
          actorName: actorName || event.actorName,
        };
      }
      if (stageIdx < currentIdx) {
        return { ...event, completed: true, isCurrent: false };
      }
      return { ...event, isCurrent: false };
    });

    const updatedIncident: UnifiedIncident = {
      ...cur,
      status,
      updatedAt: nowIso,
      resolvedAt: status === 'RESOLVED' ? nowIso : cur.resolvedAt,
      resolutionDetails: status === 'RESOLVED' ? {
        resolvedAt: nowIso,
        resolvedBy: actorName || 'Campus Proctorial Office',
        resolutionNotes: resolutionNote || 'All clear verified by responders.',
      } : cur.resolutionDetails,
      timeline: updatedTimeline,
      notes: resolutionNote ? [...(cur.notes || []), resolutionNote] : cur.notes,
    };

    all[idx] = updatedIncident;
    this.saveAll(all);
    return updatedIncident;
  },

  updatePriority(incidentId: string, priority: IncidentPriority, reason?: string): UnifiedIncident {
    const all = this.getAll();
    const idx = all.findIndex((i) => i.id === incidentId);
    if (idx === -1) throw new Error('Incident not found');

    const cur = all[idx];
    const nowIso = new Date().toISOString();

    const updatedIncident: UnifiedIncident = {
      ...cur,
      priority,
      updatedAt: nowIso,
      notes: reason ? [...(cur.notes || []), `Priority changed to ${priority}: ${reason}`] : cur.notes,
    };

    all[idx] = updatedIncident;
    this.saveAll(all);
    return updatedIncident;
  },

  resetDefaults(): void {
    localStorage.removeItem('campusshield_unified_incidents');
    localStorage.removeItem('campusshield_unified_incidents_v2');
    localStorage.removeItem('campusshield_unified_incidents_v3');
    localStorage.setItem(UNIFIED_STORAGE_KEY, JSON.stringify(INITIAL_UNIFIED_INCIDENTS));
    notifyListeners();
  },
};

function mapCategoryToAdminType(category: string): any {
  if (category.includes('Fire') || category.includes('Electrical')) return 'Fire / Hazard';
  if (category.includes('Medical')) return 'Medical Emergency';
  if (category.includes('Security') || category.includes('Safety')) return 'Security Threat';
  if (category.includes('Infrastructure') || category.includes('Water')) return 'Facility & Utility';
  return 'Suspicious Activity';
}

export function toStudentIncident(u: UnifiedIncident): StudentIncident {
  return {
    id: u.id,
    studentId: u.studentId,
    studentName: u.studentName,
    studentEmail: u.studentEmail,
    studentPhone: u.studentPhone,
    category: u.category as any,
    title: u.title,
    description: u.description,
    priority: u.priority,
    location: {
      latitude: u.location.latitude,
      longitude: u.location.longitude,
      accuracy: u.location.accuracy,
      buildingOrArea: u.location.buildingOrArea,
      landmarkDetails: u.location.landmarkDetails,
      isAutoDetected: u.location.isAutoDetected,
      detectedAt: u.location.detectedAt,
    },
    evidence: u.evidence || [],
    status: u.status,
    createdAt: u.createdAt,
    updatedAt: u.updatedAt,
    assignedTo: u.assignedTo
      ? {
          name: u.assignedTo.name,
          unit: u.assignedTo.unit || 'Campus Quick Reaction Team',
          phone: u.assignedTo.phone,
          badgeNumber: u.assignedTo.badgeNumber,
          assignedAt: u.assignedTo.assignedAt,
        }
      : undefined,
    resolutionDetails: u.resolutionDetails,
    timeline: u.timeline,
  };
}

export function toAdminIncident(u: UnifiedIncident): AdminIncident {
  const adminTimeline: AdminTimelineEvent[] = (u.timeline || []).map((t) => ({
    status: normalizeStatusToAdmin(t.status),
    timestamp: t.timestamp || u.createdAt,
    description: t.notes || t.label,
    actor: t.actorName || 'System',
  }));

  return {
    id: u.id,
    title: u.title,
    type: (u.type || 'Fire / Hazard') as any,
    description: u.description,
    location: {
      building: u.location.building,
      roomOrArea: u.location.roomOrArea,
      coordinates: u.location.coordinates,
      landmark: u.location.landmark,
    },
    priority: u.priority,
    status: normalizeStatusToAdmin(u.status),
    reportedBy: u.reportedBy,
    assignedSecurity: u.assignedSecurity,
    reportedAt: u.reportedAt || u.createdAt,
    updatedAt: u.updatedAt,
    resolvedAt: u.resolvedAt,
    imageUrl: u.imageUrl,
    timeline: adminTimeline,
    notes: u.notes,
  };
}
