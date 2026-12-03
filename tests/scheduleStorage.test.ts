import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  SCHEDULE_EVENT,
  addSchedule,
  clearAllSchedules,
  deleteSchedule,
  getSchedules,
  saveSchedules,
  updateScheduleNotes,
  updateScheduleStatus,
  type ScheduleItem
} from '../src/utils/scheduleStorage';

const STORAGE_KEY = 'rkv_schedules_v1';

const makeItem = (overrides: Partial<ScheduleItem> = {}): ScheduleItem => ({
  id: 'sch-1',
  createdAt: '2026-01-01T00:00:00.000Z',
  customerName: 'Ravi Kumar',
  phone: '9752399005',
  locality: 'Kotma Road',
  propertyType: 'home',
  service: 'Fan repair',
  preferredContact: 'WhatsApp',
  status: 'Pending',
  notes: '',
  ...overrides
});

const readStored = (): unknown => JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null');

const captureEvents = () => {
  const listener = vi.fn();
  window.addEventListener(SCHEDULE_EVENT, listener);
  return {
    listener,
    stop: () => window.removeEventListener(SCHEDULE_EVENT, listener)
  };
};

beforeEach(() => {
  window.localStorage.clear();
});

describe('getSchedules', () => {
  it('returns an empty list when nothing has been stored', () => {
    expect(getSchedules()).toEqual([]);
  });

  it('logs and recovers from corrupt JSON', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    window.localStorage.setItem(STORAGE_KEY, '{ this is not json');
    expect(getSchedules()).toEqual([]);
    expect(error).toHaveBeenCalledWith(expect.stringContaining('Failed to parse'), expect.any(Error));
  });

  it('ignores values that are not arrays', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items: [] }));
    expect(getSchedules()).toEqual([]);
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify('schedules'));
    expect(getSchedules()).toEqual([]);
  });

  it('drops legacy seeded sample rows and malformed entries', () => {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([
        makeItem({ id: 'sch-sample-1' }),
        null,
        'row',
        { id: 42, customerName: 'X', phone: '1', service: 'Y' },
        { id: 'sch-9', customerName: 'No phone', service: 'Fan' },
        makeItem({ id: 'sch-2' })
      ])
    );
    expect(getSchedules().map((item) => item.id)).toEqual(['sch-2']);
  });

  it('accepts a record that only satisfies the minimum storage contract', () => {
    // `locality` is required by the TypeScript interface but not validated on
    // read, so a partial legacy row still reaches the admin UI.
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify([{ id: 'sch-legacy', customerName: 'A', phone: '9752399005', service: 'Fan' }])
    );
    expect(getSchedules()).toHaveLength(1);
  });
});

describe('saveSchedules', () => {
  it('persists the items and broadcasts them', () => {
    const events = captureEvents();
    const items = [makeItem({ id: 'sch-a' }), makeItem({ id: 'sch-b' })];
    saveSchedules(items);
    expect(readStored()).toEqual(items);
    expect(events.listener).toHaveBeenCalledTimes(1);
    const event = events.listener.mock.calls[0][0] as CustomEvent<ScheduleItem[]>;
    expect(event.detail).toEqual(items);
    events.stop();
  });

  it('logs storage failures instead of throwing or broadcasting', () => {
    const events = captureEvents();
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });

    expect(() => saveSchedules([makeItem()])).not.toThrow();
    expect(error).toHaveBeenCalledWith(expect.stringContaining('Failed to save'), expect.any(Error));
    expect(events.listener).not.toHaveBeenCalled();
    events.stop();
  });
});

describe('addSchedule', () => {
  it('builds a deterministic id, timestamp, status and note', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-02-01T10:00:00.000Z'));
    vi.spyOn(Math, 'random').mockReturnValue(0.999);

    const item = addSchedule({
      customerName: 'Ravi Kumar',
      phone: '9752399005',
      locality: 'Kotma Road',
      service: 'Fan repair',
      preferredContact: 'WhatsApp'
    });

    expect(item.id).toBe(`sch-${Date.now()}-999`);
    expect(item.createdAt).toBe(new Date().toISOString());
    expect(item.status).toBe('Pending');
    expect(item.notes).toBe('');
  });

  it('prepends the newest record and keeps existing ones', () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([makeItem({ id: 'sch-old' })]));
    const added = addSchedule({
      customerName: 'New Customer',
      phone: '9000000000',
      locality: 'Gandhi Chowk',
      service: 'Wiring',
      preferredContact: 'Call'
    });
    expect(getSchedules().map((item) => item.id)).toEqual([added.id, 'sch-old']);
  });

  it('respects an explicit status and notes', () => {
    const item = addSchedule({
      customerName: 'Ravi',
      phone: '9752399005',
      locality: 'Kotma Road',
      service: 'MCB',
      preferredContact: 'WhatsApp',
      status: 'Scheduled',
      notes: 'Bring 16A MCB'
    });
    expect(item.status).toBe('Scheduled');
    expect(item.notes).toBe('Bring 16A MCB');
    expect(getSchedules()[0]).toEqual(item);
  });
});

describe('updateScheduleStatus', () => {
  it('updates only the matching record and persists it', () => {
    const target = makeItem({ id: 'sch-target' });
    const other = makeItem({ id: 'sch-other', service: 'Wiring' });
    saveSchedules([target, other]);

    updateScheduleStatus('sch-target', 'Completed');

    const stored = getSchedules();
    expect(stored[0].status).toBe('Completed');
    expect(stored[1]).toEqual(other);
  });

  it('is a no-op for an unknown id', () => {
    const item = makeItem();
    saveSchedules([item]);
    updateScheduleStatus('sch-missing', 'Cancelled');
    expect(getSchedules()).toEqual([item]);
  });
});

describe('updateScheduleNotes', () => {
  it('replaces notes for one record only', () => {
    saveSchedules([makeItem({ id: 'sch-1' }), makeItem({ id: 'sch-2' })]);
    updateScheduleNotes('sch-2', 'Customer will call back');
    expect(getSchedules().map((item) => item.notes)).toEqual(['', 'Customer will call back']);
  });
});

describe('deleteSchedule', () => {
  it('removes only the requested record', () => {
    saveSchedules([makeItem({ id: 'sch-1' }), makeItem({ id: 'sch-2' })]);
    deleteSchedule('sch-1');
    expect(getSchedules().map((item) => item.id)).toEqual(['sch-2']);
  });

  it('leaves the list untouched for an unknown id', () => {
    saveSchedules([makeItem({ id: 'sch-1' })]);
    deleteSchedule('sch-missing');
    expect(getSchedules()).toHaveLength(1);
  });
});

describe('clearAllSchedules', () => {
  it('empties storage and broadcasts an empty list', () => {
    const events = captureEvents();
    saveSchedules([makeItem()]);
    clearAllSchedules();

    expect(readStored()).toEqual([]);
    const last = events.listener.mock.calls.at(-1)?.[0] as CustomEvent<ScheduleItem[]>;
    expect(last.detail).toEqual([]);
    expect(getSchedules()).toEqual([]);
    events.stop();
  });
});
