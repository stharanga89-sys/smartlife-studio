// Mock data types and services for SmartLife Studio

export interface Event {
  id: string;
  name: string;
  date: string;
  status: 'planning' | 'active' | 'completed';
}

export interface Guest {
  id: string;
  name: string;
  email: string;
  status: 'invited' | 'confirmed' | 'declined';
  eventId: string;
}

export interface Credential {
  id: string;
  guestId: string;
  type: 'vip' | 'general' | 'staff';
  status: 'issued' | 'pending' | 'revoked';
}

export interface Automation {
  id: string;
  name: string;
  trigger: string;
  action: string;
  status: 'active' | 'paused';
}

export const mockEvents: Event[] = [
  { id: '1', name: 'Tech Summit 2026', date: '2026-09-15', status: 'planning' },
  { id: '2', name: 'Design Conference', date: '2026-10-20', status: 'planning' },
];

export const mockGuests: Guest[] = [
  { id: '1', name: 'Alice Smith', email: 'alice@example.com', status: 'confirmed', eventId: '1' },
  { id: '2', name: 'Bob Jones', email: 'bob@example.com', status: 'invited', eventId: '1' },
];

export const mockCredentials: Credential[] = [
  { id: '1', guestId: '1', type: 'vip', status: 'issued' },
];

export const mockAutomations: Automation[] = [
  { id: '1', name: 'Send VIP Invites', trigger: 'Event Created', action: 'Email', status: 'active' },
];

export const dataService = {
  getEvents: async () => { return await Promise.resolve(mockEvents); },
  getGuests: async () => { return await Promise.resolve(mockGuests); },
  getCredentials: async () => { return await Promise.resolve(mockCredentials); },
  getAutomations: async () => { return await Promise.resolve(mockAutomations); },
};