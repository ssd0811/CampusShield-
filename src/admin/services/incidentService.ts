import { Incident, IncidentPriority, IncidentStatus } from '../types/incident';
import { unifiedStore, toAdminIncident, normalizeStatusToStudent } from '../../services/unifiedIncidentService';

export const incidentService = {
  getIncidents: async (): Promise<Incident[]> => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    return unifiedStore.getAdminIncidents();
  },

  getIncidentById: async (id: string): Promise<Incident | null> => {
    await new Promise((resolve) => setTimeout(resolve, 150));
    const found = unifiedStore.getById(id);
    return found ? toAdminIncident(found) : null;
  },

  assignSecurity: async (
    incidentId: string,
    officer: { id: string; name: string; badgeNumber: string; phone: string },
    note?: string
  ): Promise<Incident> => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    const updated = unifiedStore.assignSecurity(incidentId, officer, note);
    return toAdminIncident(updated);
  },

  updatePriority: async (
    incidentId: string,
    priority: IncidentPriority,
    reason?: string
  ): Promise<Incident> => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const updated = unifiedStore.updatePriority(incidentId, priority, reason);
    return toAdminIncident(updated);
  },

  updateStatus: async (
    incidentId: string,
    status: IncidentStatus,
    resolutionNote?: string
  ): Promise<Incident> => {
    await new Promise((resolve) => setTimeout(resolve, 250));
    const studentStatus = normalizeStatusToStudent(status);
    const updated = unifiedStore.updateStatus(incidentId, studentStatus, resolutionNote, 'Admin Dispatcher');
    return toAdminIncident(updated);
  },

  resetDefaults: (): void => {
    unifiedStore.resetDefaults();
  }
};
