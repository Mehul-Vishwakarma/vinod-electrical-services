/*
  Vinod Electrical Services — Local Schedule Storage Management Utility
  Device-local schedule book. Data stays in this browser's localStorage and is
  never sent to a server. Do not seed it with sample customers or fake jobs.
*/

export type ScheduleStatus = 'Pending' | 'Scheduled' | 'Completed' | 'Cancelled';

export interface ScheduleItem {
  id: string;
  createdAt: string; // ISO string
  customerName: string;
  phone: string;
  locality: string;
  propertyType?: 'home' | 'shop' | 'project';
  service: string;
  details?: string;
  preferredDate?: string;
  preferredTime?: string;
  preferredContact: 'Call' | 'WhatsApp' | string;
  status: ScheduleStatus;
  notes?: string;
}

const STORAGE_KEY = 'vkv_schedules_v1';
export const SCHEDULE_EVENT = 'vkv-schedules-updated';

const isScheduleItem = (value: unknown): value is ScheduleItem => {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === 'string' &&
    typeof item.customerName === 'string' &&
    typeof item.phone === 'string' &&
    typeof item.service === 'string'
  );
};

export const getSchedules = (): ScheduleItem[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    // Old builds seeded fake "Rajesh / Amit / Priya" sample rows. Drop them.
    return parsed.filter(
      (item) => isScheduleItem(item) && !item.id.startsWith('sch-sample-')
    );
  } catch (err) {
    console.error('Failed to parse schedules from localStorage:', err);
    return [];
  }
};

export const saveSchedules = (items: ScheduleItem[]): void => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent(SCHEDULE_EVENT, { detail: items }));
  } catch (err) {
    console.error('Failed to save schedules to localStorage:', err);
  }
};

export const addSchedule = (newItem: Omit<ScheduleItem, 'id' | 'createdAt' | 'status'> & { status?: ScheduleStatus }): ScheduleItem => {
  const current = getSchedules();
  const item: ScheduleItem = {
    ...newItem,
    id: 'sch-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
    createdAt: new Date().toISOString(),
    status: newItem.status || 'Pending',
    notes: newItem.notes || ''
  };
  const updated = [item, ...current];
  saveSchedules(updated);
  return item;
};

export const updateScheduleStatus = (id: string, status: ScheduleStatus): void => {
  const current = getSchedules();
  const updated = current.map(item => item.id === id ? { ...item, status } : item);
  saveSchedules(updated);
};

export const updateScheduleNotes = (id: string, notes: string): void => {
  const current = getSchedules();
  const updated = current.map(item => item.id === id ? { ...item, notes } : item);
  saveSchedules(updated);
};

export const deleteSchedule = (id: string): void => {
  const current = getSchedules();
  const updated = current.filter(item => item.id !== id);
  saveSchedules(updated);
};

export const clearAllSchedules = (): void => {
  saveSchedules([]);
};
