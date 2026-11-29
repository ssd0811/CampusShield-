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

export const UNIFIED_STORAGE_KEY = 'campusshield_unified_incidents';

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
      notes: 'Initial emergency report submitted via CampusShield app.',
    },
    {
      status: 'RECEIVED',
      label: 'Received & Triaged',
      timestamp: currentIndex >= 1 ? createdAt : undefined,
      completed: currentIndex >= 1,
      isCurrent: status === 'RECEIVED',
      notes: 'Campus Safety Dispatch verified incident priority and location details.',
      actorName: 'Central Dispatch Command',
    },
    {
      status: 'ASSIGNED',
      label: 'Security Team Assigned',
      timestamp: currentIndex >= 2 ? createdAt : undefined,
      completed: currentIndex >= 2,
      isCurrent: status === 'ASSIGNED',
      notes: assignedOfficerName ? `Assigned to ${assignedOfficerName}.` : 'Rapid Response Unit dispatched to location.',
      actorName: assignedOfficerName || 'Rapid Response Patrol Unit',
    },
    {
      status: 'IN PROGRESS',
      label: 'Action In Progress',
      timestamp: currentIndex >= 3 ? createdAt : undefined,
      completed: currentIndex >= 3,
      isCurrent: status === 'IN PROGRESS',
      notes: 'Officers on scene. Safety perimeter established and response in progress.',
      actorName: assignedOfficerName || 'Patrol Unit',
    },
    {
      status: 'RESOLVED',
      label: 'Resolved & Secured',
      timestamp: currentIndex >= 4 ? createdAt : undefined,
      completed: currentIndex >= 4,
      isCurrent: status === 'RESOLVED',
      notes: 'Area secured and hazard cleared. All clear confirmed by responders.',
      actorName: 'Campus Safety Supervisor',
    },
  ];
}

const INITIAL_UNIFIED_INCIDENTS: UnifiedIncident[] = [
  {
    id: 'CS-2026-0042',
    title: 'Exposed live wiring in Science Complex staircase B',
    category: 'Electrical Hazard',
    type: 'Fire / Hazard',
    description: 'Noticed sparking wires dangling from the 2nd floor stairwell junction box near Science Block B. High student foot traffic during class switch.',
    priority: 'Critical',
    status: 'IN PROGRESS',
    studentId: 'std_alex_2026',
    studentName: 'Alex Vance',
    studentEmail: 'alex.student@campus.edu',
    studentPhone: '+1 (555) 234-5678',
    reportedBy: {
      id: 'std_alex_2026',
      name: 'Alex Vance',
      email: 'alex.student@campus.edu',
      phone: '+1 (555) 234-5678',
      role: 'Student',
    },
    location: {
      building: 'Science & Technology Complex - Block B',
      buildingOrArea: 'Science & Technology Complex - Block B',
      roomOrArea: 'North stairwell between 1st & 2nd floors',
      landmark: 'North stairwell adjacent to Room 214',
      landmarkDetails: 'North stairwell between 1st and 2nd floors, adjacent to Room 214',
      latitude: 37.7749,
      longitude: -122.4194,
      coordinates: { lat: 37.7749, lng: -122.4194 },
      isAutoDetected: true,
      accuracy: 8,
      detectedAt: '2026-10-02T16:15:00Z',
    },
    evidence: [
      {
        id: 'ev_seed_1',
        name: 'wiring_hazard.jpg',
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
      phone: '+1 (555) 911-0402',
      unit: 'Facilities & Emergency Response Unit',
      assignedAt: '2026-10-02T16:22:00Z',
    },
    assignedSecurity: {
      id: 'SEC-102',
      name: 'Officer Rahul Sharma',
      badgeNumber: 'CS-892',
      phone: '+1 (555) 911-0402',
      assignedAt: '2026-10-02T16:22:00Z',
    },
    timeline: createStudentTimeline('IN PROGRESS', '2026-10-02T16:15:00Z', 'Officer Rahul Sharma'),
    notes: [
      'Dispatched rapidly to prevent accidental contact.',
      'Electrician on-site with Officer Sharma; breaker isolated.',
    ],
    createdAt: '2026-10-02T16:15:00Z',
    reportedAt: '2026-10-02T16:15:00Z',
    updatedAt: '2026-10-02T16:40:00Z',
  },
  {
    id: 'CS-2026-0044',
    title: 'Fire & Thick Smoke Detected in Chemistry Lab 2',
    category: 'Fire',
    type: 'Fire / Hazard',
    description: 'Chemical reaction overflow created thick black smoke in Organic Lab 2. Fire alarm sounding, laboratory evacuated.',
    priority: 'Critical',
    status: 'REPORTED',
    studentId: 'std_alex_2026',
    studentName: 'Alex Vance',
    studentEmail: 'alex.student@campus.edu',
    studentPhone: '+1 (555) 234-5678',
    reportedBy: {
      id: 'std_alex_2026',
      name: 'Alex Vance',
      email: 'alex.student@campus.edu',
      phone: '+1 (555) 234-5678',
      role: 'Student',
    },
    location: {
      building: 'Main Science Block',
      buildingOrArea: 'Main Science Block',
      roomOrArea: 'Laboratory 2 (West Wing)',
      landmark: 'Next to Chemical Storage Locker',
      landmarkDetails: 'West Wing Chemistry Wing Room 204',
      latitude: 37.7751,
      longitude: -122.4189,
      coordinates: { lat: 37.7751, lng: -122.4189 },
      isAutoDetected: true,
      accuracy: 6,
    },
    evidence: [
      {
        id: 'ev_chem_smoke',
        name: 'smoke_lab.jpg',
        size: 1820000,
        type: 'image/jpeg',
        previewUrl: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=600&auto=format&fit=crop&q=80',
        uploadedAt: '2026-10-03T09:12:00Z',
      },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?w=600&auto=format&fit=crop&q=80',
    timeline: createStudentTimeline('REPORTED', '2026-10-03T09:12:00Z'),
    notes: ['Automated sprinkler check in progress.'],
    createdAt: '2026-10-03T09:12:00Z',
    reportedAt: '2026-10-03T09:12:00Z',
    updatedAt: '2026-10-03T09:12:00Z',
  },
  {
    id: 'CS-2026-0038',
    title: 'Student faintness / heat exhaustion near Gym Track',
    category: 'Medical Emergency',
    type: 'Medical Emergency',
    description: 'A student collapsed during afternoon sports practice on the west running track. Administered water; requested campus nurse dispatch.',
    priority: 'High',
    status: 'RESOLVED',
    studentId: 'std_alex_2026',
    studentName: 'Alex Vance',
    studentEmail: 'alex.student@campus.edu',
    studentPhone: '+1 (555) 234-5678',
    reportedBy: {
      id: 'std_alex_2026',
      name: 'Alex Vance',
      email: 'alex.student@campus.edu',
      phone: '+1 (555) 234-5678',
      role: 'Student',
    },
    location: {
      building: 'Athletics Complex & Gymnasium',
      buildingOrArea: 'Athletics Complex & Gymnasium',
      roomOrArea: 'West running track bleachers',
      landmark: 'West running track bleachers, shaded section',
      landmarkDetails: 'West running track bleachers, shaded section',
      latitude: 37.7758,
      longitude: -122.4182,
      coordinates: { lat: 37.7758, lng: -122.4182 },
      isAutoDetected: true,
      accuracy: 12,
    },
    evidence: [],
    assignedTo: {
      id: 'SEC-104',
      name: 'Paramedic Sarah Jenkins',
      unit: 'Campus Health Rapid Response',
      phone: '+1 (555) 911-0112',
      badgeNumber: 'MED-104',
      assignedAt: '2026-09-29T14:24:00Z',
    },
    assignedSecurity: {
      id: 'SEC-104',
      name: 'Paramedic Sarah Jenkins',
      badgeNumber: 'MED-104',
      phone: '+1 (555) 911-0112',
      assignedAt: '2026-09-29T14:24:00Z',
    },
    resolutionDetails: {
      resolvedAt: '2026-09-29T15:10:00Z',
      resolvedBy: 'Campus Health Team',
      resolutionNotes: 'Patient treated for dehydration, vitals stable, escorted safely to Campus Health Center.',
    },
    resolvedAt: '2026-09-29T15:10:00Z',
    timeline: createStudentTimeline('RESOLVED', '2026-09-29T14:20:00Z', 'Paramedic Sarah Jenkins'),
    notes: ['Hydration fluids given. Vitals returned to normal.'],
    createdAt: '2026-09-29T14:20:00Z',
    reportedAt: '2026-09-29T14:20:00Z',
    updatedAt: '2026-09-29T15:10:00Z',
  },
  {
    id: 'CS-2026-0029',
    title: 'Water pipe leak flooding basement corridor',
    category: 'Infrastructure Problem',
    type: 'Facility & Utility',
    description: 'High pressure water leak from ceiling line in Cedar Hall basement laundry corridor. Standing water accumulating quickly.',
    priority: 'Medium',
    status: 'RESOLVED',
    studentId: 'std_alex_2026',
    studentName: 'Alex Vance',
    studentEmail: 'alex.student@campus.edu',
    studentPhone: '+1 (555) 234-5678',
    reportedBy: {
      id: 'std_alex_2026',
      name: 'Alex Vance',
      email: 'alex.student@campus.edu',
      phone: '+1 (555) 234-5678',
      role: 'Student',
    },
    location: {
      building: 'Cedar Residence Hall (North Dorms)',
      buildingOrArea: 'Cedar Residence Hall (North Dorms)',
      roomOrArea: 'Basement corridor next to Laundry Room B',
      landmark: 'Basement level next to Laundry Room B',
      landmarkDetails: 'Basement level next to Laundry Room B',
      latitude: 37.7765,
      longitude: -122.417,
      coordinates: { lat: 37.7765, lng: -122.417 },
      isAutoDetected: false,
    },
    evidence: [
      {
        id: 'ev_seed_2',
        name: 'water_pipe_leak.jpg',
        size: 980000,
        type: 'image/jpeg',
        previewUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80',
        uploadedAt: '2026-09-25T11:05:00Z',
      },
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=600&auto=format&fit=crop&q=80',
    assignedTo: {
      id: 'FAC-404',
      name: 'James Martinez',
      unit: 'Facilities Maintenance Dispatch',
      badgeNumber: 'FAC-404',
    },
    resolutionDetails: {
      resolvedAt: '2026-09-25T13:30:00Z',
      resolvedBy: 'Facilities Plumbing Team',
      resolutionNotes: 'Main valve isolated, ruptured coupling replaced, wet-vac extraction completed.',
    },
    resolvedAt: '2026-09-25T13:30:00Z',
    timeline: createStudentTimeline('RESOLVED', '2026-09-25T11:00:00Z', 'James Martinez'),
    notes: ['Facilities plumber shut shutoff valve 4B at 11:22 AM.'],
    createdAt: '2026-09-25T11:00:00Z',
    reportedAt: '2026-09-25T11:00:00Z',
    updatedAt: '2026-09-25T13:30:00Z',
  },
  {
    id: 'CS-2026-0045',
    title: 'Suspicious individual loitering by Main Gate Entrance',
    category: 'Security Issue',
    type: 'Security Threat',
    description: 'Unauthorized person attempting to access student turnstiles without badge credentials.',
    priority: 'Medium',
    status: 'IN PROGRESS',
    studentId: 'std_demo_2',
    studentName: 'Priya Patel',
    studentEmail: 'priya.patel@campus.edu',
    studentPhone: '+1 (555) 789-0123',
    reportedBy: {
      id: 'std_demo_2',
      name: 'Priya Patel',
      email: 'priya.patel@campus.edu',
      phone: '+1 (555) 789-0123',
      role: 'Student',
    },
    location: {
      building: 'Campus Perimeter',
      buildingOrArea: 'Campus Perimeter',
      roomOrArea: 'Main Gate • North Turnstile',
      landmark: 'Visitor Checkpoint Station',
      landmarkDetails: 'Visitor Checkpoint Station',
      latitude: 37.7745,
      longitude: -122.421,
      coordinates: { lat: 37.7745, lng: -122.421 },
      isAutoDetected: true,
    },
    evidence: [],
    assignedTo: {
      id: 'SEC-102',
      name: 'Officer Rahul Sharma',
      badgeNumber: 'CS-892',
      phone: '+1 (555) 911-0402',
      unit: 'Campus Guard Post 1',
      assignedAt: '2026-10-03T11:15:00Z',
    },
    assignedSecurity: {
      id: 'SEC-102',
      name: 'Officer Rahul Sharma',
      badgeNumber: 'CS-892',
      phone: '+1 (555) 911-0402',
      assignedAt: '2026-10-03T11:15:00Z',
    },
    timeline: createStudentTimeline('IN PROGRESS', '2026-10-03T11:05:00Z', 'Officer Rahul Sharma'),
    notes: ['Gate guard intercepted individual; verifying visitor pass.'],
    createdAt: '2026-10-03T11:05:00Z',
    reportedAt: '2026-10-03T11:05:00Z',
    updatedAt: '2026-10-03T11:20:00Z',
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
  // Dispatch custom window event so multi-instance hooks catch it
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
    // Return all if reviewing as demo, or filter by student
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
        roomOrArea: dto.location.landmarkDetails || 'General Area',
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
        unit: 'Campus Safety Rapid Patrol',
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
          notes: resolutionNote || event.notes || `Status advanced to ${status}`,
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
        resolvedBy: actorName || 'Security Operations Center',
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
    localStorage.setItem(UNIFIED_STORAGE_KEY, JSON.stringify(INITIAL_UNIFIED_INCIDENTS));
    notifyListeners();
  },
};

function mapCategoryToAdminType(category: string): any {
  if (category.includes('Fire') || category.includes('Electrical')) return 'Fire / Hazard';
  if (category.includes('Medical')) return 'Medical Emergency';
  if (category.includes('Security')) return 'Security Threat';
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
          unit: u.assignedTo.unit || 'Campus Safety Response Unit',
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
