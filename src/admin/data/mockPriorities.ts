import { PriorityConfig } from '../types/priority';

export const INITIAL_PRIORITIES: PriorityConfig[] = [
  {
    id: 'prio-crit',
    level: 'Critical',
    label: 'Critical - Level 1 Priority',
    description: 'Imminent threat to life safety, severe injury, active fire, or hazardous lab spill requiring immediate SDMCET campus containment.',
    responseTimeSLA: '< 5 Minutes',
    responseTargetMinutes: 5,
    color: '#dc2626',
    badgeBg: 'bg-red-50 text-red-700 border-red-200',
    badgeText: 'text-red-700',
    borderClass: 'border-l-4 border-l-red-600',
    escalationRule: 'Alert SDMCET Security Control Room (0836-2447465), SDM Medical Hospital Sattur (+91 836 247 7777), and Police/Emergency 112 immediately.',
    activeIncidentsCount: 0
  },
  {
    id: 'prio-high',
    level: 'High',
    label: 'High - Level 2 Priority',
    description: 'Significant safety risk, major facility failure (power outage, water leakage), unauthorized campus access, or medical emergency requiring first aid.',
    responseTimeSLA: '< 15 Minutes',
    responseTargetMinutes: 15,
    color: '#ea580c',
    badgeBg: 'bg-orange-50 text-orange-700 border-orange-200',
    badgeText: 'text-orange-700',
    borderClass: 'border-l-4 border-l-orange-500',
    escalationRule: 'Direct dispatch to SDMCET Security Supervisor and Campus Maintenance Office if unassigned after 8 minutes.',
    activeIncidentsCount: 0
  },
  {
    id: 'prio-med',
    level: 'Medium',
    label: 'Medium - Level 3 Priority',
    description: 'Property theft, suspicious activity, minor plumbing/electrical issues, or non-urgent campus safety hazard.',
    responseTimeSLA: '< 45 Minutes',
    responseTargetMinutes: 45,
    color: '#d97706',
    badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
    badgeText: 'text-amber-700',
    borderClass: 'border-l-4 border-l-amber-500',
    escalationRule: 'Routed to standard SDMCET patrol queue. Escalates to High if unacknowledged after 60 minutes.',
    activeIncidentsCount: 0
  },
  {
    id: 'prio-low',
    level: 'Low',
    label: 'Low - Level 4 Priority',
    description: 'Lost and found items, parking issues, minor maintenance inquiries, or general campus facility feedback.',
    responseTimeSLA: '< 2 Hours',
    responseTargetMinutes: 120,
    color: '#16a34a',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    badgeText: 'text-emerald-700',
    borderClass: 'border-l-4 border-l-emerald-500',
    escalationRule: 'Assigned to SDMCET Campus Estate Office within regular college operating hours (9:00 AM - 5:00 PM).',
    activeIncidentsCount: 0
  }
];
