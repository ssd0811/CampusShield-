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

export const UNIFIED_STORAGE_KEY = 'campusshield_unified_incidents_sdmcet_clean_v1';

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

const INITIAL_UNIFIED_INCIDENTS: UnifiedIncident[] = [];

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
        localStorage.removeItem('campusshield_unified_incidents_v4');
        localStorage.removeItem('campusshield_unified_incidents_sdmcet_v1');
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
