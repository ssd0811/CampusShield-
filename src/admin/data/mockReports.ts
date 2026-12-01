import { AnalyticsOverview, IncidentTrendPoint, CategoryMetric, PriorityMetric, OfficerPerformance } from '../types/report';

// Zeroed initial analytics — live metrics are computed dynamically from reported SDMCET incidents.
export const INITIAL_ANALYTICS: AnalyticsOverview = {
  totalIncidents: 0,
  totalIncidentsChange: 'No prior baseline',
  resolutionRate: 0,
  resolutionRateChange: 'Live tracking',
  avgResolutionTime: '0 mins',
  avgResolutionTimeMinutes: 0,
  avgFirstResponseTime: '0 mins',
  activeDispatches: 0
};

export const TREND_DATA_14_DAYS: IncidentTrendPoint[] = [];

export const CATEGORY_METRICS: CategoryMetric[] = [];

export const PRIORITY_METRICS: PriorityMetric[] = [
  { name: 'Critical', count: 0, color: '#dc2626' },
  { name: 'High', count: 0, color: '#ea580c' },
  { name: 'Medium', count: 0, color: '#d97706' },
  { name: 'Low', count: 0, color: '#16a34a' }
];

export const STATUS_METRICS = [
  { name: 'Resolved', count: 0, color: '#10b981' },
  { name: 'In Progress', count: 0, color: '#2563eb' },
  { name: 'Pending', count: 0, color: '#f59e0b' }
];

export const OFFICER_PERFORMANCE_DATA: OfficerPerformance[] = [];
