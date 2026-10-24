/*
  Vinod Electrical Services — Local Schedule Storage Management Utility
  Persists customer booking enquiries and schedule items in localStorage.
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

// Helper to get initial demo schedules if empty so Vinod ji sees examples immediately
const getSampleSchedules = (): ScheduleItem[] => {
  const now = new Date();
  const yesterday = new Date(now.getTime() - 86400000);
  const tomorrow = new Date(now.getTime() + 86400000);

  return [
    {
      id: 'sch-sample-1',
      createdAt: tomorrow.toISOString(),
      customerName: 'Rajesh Sharma',
      phone: '9827012345',
      locality: 'Kotma Road, Shahdol',
      propertyType: 'home',
      service: 'Complete house wiring inspection',
      details: 'New house switchboard fitting and main MCB installation required.',
      preferredDate: tomorrow.toISOString().split('T')[0],
      preferredTime: '10:00 AM - 12:00 PM',
      preferredContact: 'Call',
      status: 'Scheduled',
      notes: 'Agreed time tomorrow morning. Take 16A MCB box along.'
    },
    {
      id: 'sch-sample-2',
      createdAt: now.toISOString(),
      customerName: 'Amit Soni',
      phone: '9425123456',
      locality: 'Gandhi Chowk, Shahdol',
      propertyType: 'shop',
      service: 'LED, sensor light or fitting',
      details: 'Shop display lights flickering and 2 ceiling lights need replacement.',
      preferredDate: now.toISOString().split('T')[0],
      preferredTime: '04:00 PM - 06:00 PM',
      preferredContact: 'WhatsApp',
      status: 'Pending',
      notes: 'New enquiry from website.'
    },
    {
      id: 'sch-sample-3',
      createdAt: yesterday.toISOString(),
      customerName: 'Priya Verma',
      phone: '9179876543',
      locality: 'Burhar Road, Shahdol',
      propertyType: 'home',
      service: 'Geyser installation or repair',
      details: 'Geyser fitting in main bathroom.',
      preferredDate: yesterday.toISOString().split('T')[0],
      preferredTime: '02:00 PM',
      preferredContact: 'Call',
      status: 'Completed',
      notes: 'Geyser fitted and tested properly. Payment received.'
    }
  ];
};

export const getSchedules = (): ScheduleItem[] => {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const sample = getSampleSchedules();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sample));
      return sample;
    }
    return JSON.parse(raw);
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
