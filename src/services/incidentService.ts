import { Incident, CreateIncidentDTO } from '../types/incident';
import { Student } from '../types/auth';
import { unifiedStore, toStudentIncident } from './unifiedIncidentService';

export const incidentService = {
  async getStudentIncidents(studentId: string): Promise<Incident[]> {
    await new Promise((r) => setTimeout(r, 200));
    return unifiedStore.getStudentIncidents(studentId);
  },

  async getIncidentById(incidentId: string, studentId?: string): Promise<Incident | null> {
    await new Promise((r) => setTimeout(r, 150));
    const found = unifiedStore.getById(incidentId);
    if (!found) return null;
    return toStudentIncident(found);
  },

  async createIncident(dto: CreateIncidentDTO, student: Student): Promise<Incident> {
    await new Promise((r) => setTimeout(r, 400));
    const created = unifiedStore.createFromStudent(dto, student);
    return toStudentIncident(created);
  },

  async getAllIncidents(): Promise<Incident[]> {
    await new Promise((r) => setTimeout(r, 150));
    return unifiedStore.getAll().map(toStudentIncident);
  },
};
