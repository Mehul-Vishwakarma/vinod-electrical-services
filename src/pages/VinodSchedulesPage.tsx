import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  getSchedules,
  addSchedule,
  updateScheduleStatus,
  updateScheduleNotes,
  deleteSchedule,
  clearAllSchedules,
  ScheduleItem,
  ScheduleStatus,
  SCHEDULE_EVENT
} from '../utils/scheduleStorage';
import { telHref, whatsappHref } from '../utils/phone';
import { config } from '../config';

export const VinodSchedulesPage: React.FC = () => {
  const { t } = useLanguage();
  const [schedules, setSchedules] = useState<ScheduleItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | ScheduleStatus>('All');
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [tempNotes, setTempNotes] = useState('');

  // Security Auth State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    return sessionStorage.getItem('vkv_admin_auth') === 'true';
  });
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [showChangePinModal, setShowChangePinModal] = useState(false);
  const [currentPinInput, setCurrentPinInput] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [confirmPinInput, setConfirmPinInput] = useState('');
  const [changePinMsg, setChangePinMsg] = useState<{ type: 'error' | 'success'; text: string } | null>(null);

  // Auto Logout Timer State (60 seconds / 1 minute inactivity timeout)
  const [timeLeft, setTimeLeft] = useState<number>(60);

  // Helper to get stored PIN (default 1616)
  const getStoredPin = (): string => {
    return localStorage.getItem('vkv_admin_pin') || '1616';
  };

  const handleLock = () => {
    sessionStorage.removeItem('vkv_admin_auth');
    setIsAuthenticated(false);
    setTimeLeft(60);
  };

  useEffect(() => {
    if (!isAuthenticated) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    const resetTimer = () => {
      setTimeLeft(60);
    };

    const events = ['mousemove', 'mousedown', 'keydown', 'touchstart', 'scroll', 'click'];
    events.forEach(evt => window.addEventListener(evt, resetTimer, { passive: true }));

    return () => {
      clearInterval(timer);
      events.forEach(evt => window.removeEventListener(evt, resetTimer));
    };
  }, [isAuthenticated]);

  useEffect(() => {
    if (isAuthenticated && timeLeft <= 0) {
      handleLock();
    }
  }, [isAuthenticated, timeLeft]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const correctPin = getStoredPin();
    if (pinInput.trim() === correctPin) {
      sessionStorage.setItem('vkv_admin_auth', 'true');
      setIsAuthenticated(true);
      setTimeLeft(60);
      setPinError('');
      setPinInput('');
    } else {
      setPinError(t('Incorrect PIN. Please try again.', 'गलत पिन! कृपया पुनः प्रयास करें।'));
    }
  };

  const handleChangePin = (e: React.FormEvent) => {
    e.preventDefault();
    const correctPin = getStoredPin();
    if (currentPinInput.trim() !== correctPin) {
      setChangePinMsg({ type: 'error', text: t('Current PIN is incorrect', 'वर्तमान पिन गलत है') });
      return;
    }
    if (newPinInput.length < 4) {
      setChangePinMsg({ type: 'error', text: t('New PIN must be at least 4 digits', 'नया पिन कम से कम 4 अंकों का होना चाहिए') });
      return;
    }
    if (newPinInput !== confirmPinInput) {
      setChangePinMsg({ type: 'error', text: t('New PINs do not match', 'नए पिन आपस में मेल नहीं खाते') });
      return;
    }

    localStorage.setItem('vkv_admin_pin', newPinInput.trim());
    setChangePinMsg({ type: 'success', text: t('PIN updated successfully!', 'पिन सफलतापूर्वक बदल दिया गया!') });
    setTimeout(() => {
      setShowChangePinModal(false);
      setCurrentPinInput('');
      setNewPinInput('');
      setConfirmPinInput('');
      setChangePinMsg(null);
    }, 1500);
  };

  // Modal for manual entry
  const [showAddModal, setShowAddModal] = useState(false);
  const [manualName, setManualName] = useState('');
  const [manualPhone, setManualPhone] = useState('');
  const [manualLocality, setManualLocality] = useState('');
  const [manualService, setManualService] = useState('Fan repair');
  const [manualProperty, setManualProperty] = useState<'home' | 'shop' | 'project'>('home');
  const [manualDate, setManualDate] = useState('');
  const [manualTime, setManualTime] = useState('Morning (9 AM - 1 PM)');
  const [manualNotes, setManualNotes] = useState('');

  const refreshSchedules = () => {
    setSchedules(getSchedules());
  };

  useEffect(() => {
    if (isAuthenticated) {
      refreshSchedules();

      const handleUpdate = () => refreshSchedules();
      window.addEventListener(SCHEDULE_EVENT, handleUpdate);
      window.addEventListener('storage', handleUpdate);

      return () => {
        window.removeEventListener(SCHEDULE_EVENT, handleUpdate);
        window.removeEventListener('storage', handleUpdate);
      };
    }
  }, [isAuthenticated]);

  const handleStatusChange = (id: string, newStatus: ScheduleStatus) => {
    updateScheduleStatus(id, newStatus);
    refreshSchedules();
  };

  const handleStartEditNotes = (item: ScheduleItem) => {
    setEditingNotesId(item.id);
    setTempNotes(item.notes || '');
  };

  const handleSaveNotes = (id: string) => {
    updateScheduleNotes(id, tempNotes);
    setEditingNotesId(null);
    refreshSchedules();
  };

  const handleDelete = (id: string) => {
    if (window.confirm(t('Are you sure you want to delete this schedule record?', 'क्या आप इस शेड्यूलिंग रिकॉर्ड को हटाना चाहते हैं?'))) {
      deleteSchedule(id);
      refreshSchedules();
    }
  };

  const handleClearAll = () => {
    if (window.confirm(t('Are you sure you want to clear ALL schedules?', 'क्या आप सभी शेड्यूल्स हटाना चाहते हैं?'))) {
      clearAllSchedules();
      refreshSchedules();
    }
  };

  const handleAddManualSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualName || !manualPhone) {
      alert(t('Please enter at least customer name and phone number', 'कृपया नाम और फोन नंबर दर्ज करें'));
      return;
    }

    addSchedule({
      customerName: manualName,
      phone: manualPhone,
      locality: manualLocality || 'Shahdol',
      propertyType: manualProperty,
      service: manualService,
      preferredDate: manualDate,
      preferredTime: manualTime,
      preferredContact: 'Call',
      status: 'Scheduled',
      notes: manualNotes
    });

    // Reset form & close
    setManualName('');
    setManualPhone('');
    setManualLocality('');
    setManualNotes('');
    setShowAddModal(false);
    refreshSchedules();
  };

  // Filtered items
  const filteredSchedules = schedules.filter(item => {
    const matchesSearch =
      item.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.phone.includes(searchQuery) ||
      item.locality.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.service.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'All' || item.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // Metrics
  const totalCount = schedules.length;
  const pendingCount = schedules.filter(s => s.status === 'Pending').length;
  const scheduledCount = schedules.filter(s => s.status === 'Scheduled').length;
  const completedCount = schedules.filter(s => s.status === 'Completed').length;

  // Unauthenticated PIN Lock Gate UI
  if (!isAuthenticated) {
    return (
      <main id="main" tabIndex={-1} style={{ background: 'var(--bg-main, #0B1C2C)', minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 16px' }}>
        <div style={{ background: '#ffffff', borderRadius: '20px', maxWidth: '440px', width: '100%', padding: '36px 28px', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)', textAlign: 'center', border: '2px solid #F4BD32' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#FEF3C7', color: '#D97706', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: '28px' }}>
            🔒
          </div>
          <h1 style={{ margin: '0 0 8px', fontSize: '22px', fontWeight: 800, color: '#0B1C2C' }}>
            {t('Admin Access Protection', 'एडमिन सुरक्षा लॉक')}
          </h1>
          <p style={{ color: '#475569', fontSize: '14px', lineHeight: '1.5', margin: '0 0 8px' }}>
            {t('This schedule book belongs to Vinod Kumar Vishwakarma. It is stored only in this browser — nothing is sent to a server.', 'यह शेड्यूल बुक विनोद कुमार विश्वकर्मा जी की है। यह केवल इसी ब्राउज़र में सेव होती है — किसी सर्वर पर नहीं भेजी जाती।')}
          </p>
          <p style={{ color: '#64748b', fontSize: '12px', lineHeight: '1.5', margin: '0 0 24px' }}>
            {t('New website enquiries arrive on the owner\'s WhatsApp, not in this list.', 'वेबसाइट से नई enquiry मालिक के WhatsApp पर आती है, इस सूची में नहीं।')}
          </p>

          <form onSubmit={handleUnlock} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label htmlFor="admin-pin" style={{ display: 'block', fontSize: '13px', fontWeight: 700, color: '#0B1C2C', marginBottom: '6px', textAlign: 'left' }}>
                {t('Enter 4-Digit Admin PIN:', '4-अंकों का एडमिन पिन दर्ज करें:')}
              </label>
              <input
                id="admin-pin"
                type="password"
                maxLength={6}
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="****"
                autoFocus
                required
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  border: pinError ? '2px solid #ef4444' : '2px solid #cbd5e1',
                  fontSize: '20px',
                  letterSpacing: '6px',
                  textAlign: 'center',
                  fontWeight: 800,
                  color: '#0B1C2C',
                  outline: 'none'
                }}
              />
              {pinError && (
                <div style={{ color: '#ef4444', fontSize: '13px', fontWeight: 600, marginTop: '6px', textAlign: 'left' }}>
                  ⚠️ {pinError}
                </div>
              )}
            </div>

            <button
              type="submit"
              className="btn btn--yellow"
              style={{ width: '100%', padding: '12px', fontSize: '16px', fontWeight: 800, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
            >
              <span>🔓 {t('Unlock Schedules', 'शेड्यूल्स खोलें')}</span>
            </button>
          </form>

          <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px dashed #e2e8f0', fontSize: '12px', color: '#64748b' }}>
            {t(
              'PIN is stored only in this browser. Change it from inside after the first login.',
              'पिन केवल इसी ब्राउज़र में सेव होता है। पहली बार लॉगिन करने के बाद अंदर से बदल लें।'
            )}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main id="main" tabIndex={-1} style={{ background: 'var(--bg-main)', minHeight: '85vh', paddingBottom: '60px' }}>
      {/* Secret Dashboard Header */}
      <div style={{ background: '#0B1C2C', color: '#fff', padding: '36px 0 28px', borderBottom: '4px solid #F4BD32' }}>
        <div className="container">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '16px' }}>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(244, 189, 50, 0.15)', color: '#F4BD32', padding: '4px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: 700, marginBottom: '8px' }}>
                <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: timeLeft <= 10 ? '#ef4444' : '#F4BD32', display: 'inline-block' }}></span>
                <span>🔒 {t('SECURE ADMIN PANEL', 'सुरक्षित एडमिन पैनल')}</span>
                <span style={{ marginLeft: '6px', paddingLeft: '8px', borderLeft: '1px solid rgba(244, 189, 50, 0.4)', color: timeLeft <= 10 ? '#ef4444' : '#fef08a' }}>
                  ⏱️ {t(`Auto-lock in ${timeLeft}s`, `ऑटो-लॉक: ${timeLeft}s`)}
                </span>
              </div>
              <h1 style={{ color: '#ffffff', margin: 0, fontSize: '28px', fontWeight: 800 }}>
                {t('Vinod Schedules & Customer Bookings', 'विनोद शेड्यूल्स और ग्राहक बुकिंग्स')}
              </h1>
              <p style={{ color: 'rgba(255,255,255,0.8)', margin: '6px 0 0', fontSize: '14px' }}>
                {t('Device-local schedule book: add bookings, call clients and track job status. Data stays in this browser.', 'डिवाइस-लोकल शेड्यूल बुक: बुकिंग जोड़ें, ग्राहकों को कॉल करें और काम का स्टेटस अपडेट करें। डेटा इसी ब्राउज़र में रहता है।')}
              </p>
            </div>

            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <button
                className="btn btn--yellow"
                onClick={() => setShowAddModal(true)}
                style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <span>+</span>
                <span>{t('New Direct Booking', 'नई सीधी बुकिंग जोडें')}</span>
              </button>
              <button
                className="btn btn--outline"
                onClick={() => setShowChangePinModal(true)}
                style={{ color: '#F4BD32', borderColor: '#F4BD32' }}
              >
                🔑 {t('Change PIN', 'पिन बदलें')}
              </button>
              <button
                className="btn btn--outline"
                onClick={handleLock}
                style={{ color: '#94a3b8', borderColor: '#475569' }}
              >
                🔒 {t('Lock Panel', 'लॉक करें')}
              </button>
              {schedules.length > 0 && (
                <button
                  className="btn btn--outline"
                  onClick={handleClearAll}
                  style={{ color: '#f87171', borderColor: '#f87171' }}
                >
                  {t('Clear All', 'सब साफ़ करें')}
                </button>
              )}
            </div>
          </div>

          {/* Metric Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '14px', marginTop: '24px' }}>
            <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '12px', padding: '14px 18px', border: '1px solid rgba(255,255,255,0.1)' }}>
              <small style={{ color: 'rgba(255,255,255,0.7)', fontSize: '12px' }}>{t('Total Bookings', 'कुल बुकिंग्स')}</small>
              <div style={{ fontSize: '26px', fontWeight: 800, color: '#fff', marginTop: '4px' }}>{totalCount}</div>
            </div>

            <div style={{ background: 'rgba(234, 179, 8, 0.15)', borderRadius: '12px', padding: '14px 18px', border: '1px solid rgba(234, 179, 8, 0.3)' }}>
              <small style={{ color: '#fef08a', fontSize: '12px' }}>{t('Pending Action', 'लंबित (Pending)')}</small>
              <div style={{ fontSize: '26px', fontWeight: 800, color: '#facc15', marginTop: '4px' }}>{pendingCount}</div>
            </div>

            <div style={{ background: 'rgba(59, 130, 246, 0.15)', borderRadius: '12px', padding: '14px 18px', border: '1px solid rgba(59, 130, 246, 0.3)' }}>
              <small style={{ color: '#bfdbfe', fontSize: '12px' }}>{t('Scheduled', 'तयशुदा (Scheduled)')}</small>
              <div style={{ fontSize: '26px', fontWeight: 800, color: '#60a5fa', marginTop: '4px' }}>{scheduledCount}</div>
            </div>

            <div style={{ background: 'rgba(34, 197, 94, 0.15)', borderRadius: '12px', padding: '14px 18px', border: '1px solid rgba(34, 197, 94, 0.3)' }}>
              <small style={{ color: '#bbf7d0', fontSize: '12px' }}>{t('Completed Jobs', 'पूर्ण काम (Completed)')}</small>
              <div style={{ fontSize: '26px', fontWeight: 800, color: '#4ade80', marginTop: '4px' }}>{completedCount}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="container" style={{ marginTop: '24px' }}>
        {/* Controls Bar */}
        <div style={{ background: 'var(--bg-card, #ffffff)', padding: '16px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          {/* Search Box */}
          <div style={{ flex: '1 1 280px', position: 'relative' }}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('Search by name, phone, locality or service...', 'नाम, फोन, स्थान या सेवा खोजें...')}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-color, #ccc)', fontSize: '14px' }}
            />
          </div>

          {/* Status Filter Tabs */}
          <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '4px' }}>
            {(['All', 'Pending', 'Scheduled', 'Completed', 'Cancelled'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setStatusFilter(tab)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '20px',
                  border: 'none',
                  fontSize: '13px',
                  fontWeight: statusFilter === tab ? 700 : 500,
                  cursor: 'pointer',
                  background: statusFilter === tab ? '#0B1C2C' : '#f1f5f9',
                  color: statusFilter === tab ? '#F4BD32' : '#475569',
                  whiteSpace: 'nowrap'
                }}
              >
                {tab === 'All' ? t('All', 'सभी') : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Schedule List Cards */}
        {filteredSchedules.length === 0 ? (
          <div style={{ background: 'var(--bg-card, #fff)', borderRadius: '12px', padding: '48px 24px', textAlign: 'center', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
            <div style={{ fontSize: '48px', marginBottom: '12px' }}>📋</div>
            <h3 style={{ margin: '0 0 8px', fontSize: '18px', fontWeight: 700 }}>
              {t('No customer schedules found', 'कोई बुकिंग रिकॉर्ड नहीं मिला')}
            </h3>
            <p style={{ color: 'var(--text-muted, #64748b)', margin: 0, fontSize: '14px' }}>
              {searchQuery || statusFilter !== 'All'
                ? t('Try changing your search terms or status filter.', 'कृपया अपनी खोज या फ़िल्टर बदलकर देखें।')
                : t('Add a booking manually, or reply to WhatsApp enquiries on your phone.', 'मैन्युअल बुकिंग जोड़ें, या WhatsApp enquiries का जवाब फोन पर दें।')}
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px' }}>
            {filteredSchedules.map(item => {
              const cHref = telHref(item.phone);
              const wHref = whatsappHref(item.phone);

              const statusColors: Record<ScheduleStatus, { bg: string; color: string; border: string }> = {
                Pending: { bg: '#fef9c3', color: '#854d0e', border: '#fde047' },
                Scheduled: { bg: '#dbeafe', color: '#1e40af', border: '#93c5fd' },
                Completed: { bg: '#dcfce7', color: '#166534', border: '#86efac' },
                Cancelled: { bg: '#fee2e2', color: '#991b1b', border: '#fca5a5' }
              };

              const currentStatusStyle = statusColors[item.status] || statusColors.Pending;

              return (
                <div
                  key={item.id}
                  style={{
                    background: 'var(--bg-card, #ffffff)',
                    borderRadius: '12px',
                    padding: '20px',
                    boxShadow: '0 2px 10px rgba(0,0,0,0.06)',
                    border: '1px solid var(--border-color, #e2e8f0)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    position: 'relative'
                  }}
                >
                  <div>
                    {/* Header: Name + Property + Status Badge */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px', marginBottom: '10px' }}>
                      <div>
                        <h2 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: 'var(--text-main, #0f172a)' }}>
                          {item.customerName}
                        </h2>
                        <div style={{ display: 'inline-flex', gap: '6px', alignItems: 'center', marginTop: '4px' }}>
                          <span style={{ background: '#f1f5f9', color: '#475569', padding: '2px 8px', borderRadius: '4px', fontSize: '11px', textTransform: 'uppercase', fontWeight: 700 }}>
                            {item.propertyType || 'Home'}
                          </span>
                          <span style={{ fontSize: '12px', color: '#64748b' }}>
                            📍 {item.locality}
                          </span>
                        </div>
                      </div>

                      {/* Status Dropdown Badge */}
                      <select
                        value={item.status}
                        onChange={(e) => handleStatusChange(item.id, e.target.value as ScheduleStatus)}
                        style={{
                          background: currentStatusStyle.bg,
                          color: currentStatusStyle.color,
                          border: `1px solid ${currentStatusStyle.border}`,
                          padding: '4px 10px',
                          borderRadius: '16px',
                          fontWeight: 700,
                          fontSize: '12px',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="Pending">⏳ Pending</option>
                        <option value="Scheduled">📅 Scheduled</option>
                        <option value="Completed">✓ Completed</option>
                        <option value="Cancelled">✕ Cancelled</option>
                      </select>
                    </div>

                    {/* Details Box */}
                    <div style={{ background: 'var(--bg-subtle, #f8fafc)', padding: '12px', borderRadius: '8px', margin: '12px 0', fontSize: '13px', borderLeft: '3px solid #0B1C2C' }}>
                      <div style={{ fontWeight: 700, color: '#0B1C2C', marginBottom: '4px' }}>
                        🛠 {item.service}
                      </div>
                      {item.details && (
                        <p style={{ margin: '4px 0 0', color: 'var(--text-muted, #475569)', lineHeight: '1.4' }}>
                          {item.details}
                        </p>
                      )}
                      {(item.preferredDate || item.preferredTime) && (
                        <div style={{ marginTop: '8px', paddingTop: '6px', borderTop: '1px dashed #cbd5e1', color: '#0284c7', fontWeight: 600 }}>
                          ⏰ {item.preferredDate ? item.preferredDate : ''} {item.preferredTime ? `(${item.preferredTime})` : ''}
                        </div>
                      )}
                    </div>

                    {/* Phone & Contact Buttons */}
                    <div style={{ display: 'flex', gap: '8px', margin: '12px 0' }}>
                      {cHref && (
                        <a
                          href={cHref}
                          className="btn btn--sm btn--yellow"
                          style={{ flex: 1, textDecoration: 'none', textAlign: 'center', justifyContent: 'center', minHeight: '36px' }}
                        >
                          📞 {item.phone}
                        </a>
                      )}
                      {wHref && (
                        <a
                          href={`${wHref}?text=${encodeURIComponent('Hello ' + item.customerName + ', Vinod Electrical Services here regarding your enquiry for ' + item.service + '.')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn--sm btn--outline"
                          style={{ flex: 1, textDecoration: 'none', textAlign: 'center', justifyContent: 'center', minHeight: '36px', color: '#16a34a', borderColor: '#22c55e' }}
                        >
                          💬 WhatsApp
                        </a>
                      )}
                    </div>

                    {/* Owner Notes Section */}
                    <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid #e2e8f0' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                        <small style={{ fontWeight: 700, color: '#64748b' }}>📝 Vinod Notes:</small>
                        {editingNotesId !== item.id && (
                          <button
                            onClick={() => handleStartEditNotes(item)}
                            style={{ background: 'none', border: 'none', color: '#0284c7', fontSize: '12px', cursor: 'pointer', fontWeight: 600 }}
                          >
                            {item.notes ? 'Edit Note' : '+ Add Note'}
                          </button>
                        )}
                      </div>

                      {editingNotesId === item.id ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          <textarea
                            value={tempNotes}
                            onChange={(e) => setTempNotes(e.target.value)}
                            placeholder="e.g. Agreed rate ₹400. Visit tomorrow 3 PM..."
                            rows={2}
                            style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid #0284c7', fontSize: '12px' }}
                          />
                          <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                            <button
                              onClick={() => setEditingNotesId(null)}
                              style={{ padding: '4px 8px', fontSize: '11px', borderRadius: '4px', border: '1px solid #ccc', background: '#f1f5f9' }}
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleSaveNotes(item.id)}
                              style={{ padding: '4px 10px', fontSize: '11px', borderRadius: '4px', border: 'none', background: '#0B1C2C', color: '#F4BD32', fontWeight: 700 }}
                            >
                              Save Note
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div style={{ fontSize: '12px', color: item.notes ? '#334155' : '#94a3b8', fontStyle: item.notes ? 'normal' : 'italic' }}>
                          {item.notes || 'No internal note added yet.'}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Footer Meta + Delete */}
                  <div style={{ marginTop: '16px', paddingTop: '8px', borderTop: '1px solid #f1f5f9', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <small style={{ fontSize: '11px', color: '#94a3b8' }}>
                      Submitted: {new Date(item.createdAt).toLocaleDateString()} {new Date(item.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </small>
                    <button
                      onClick={() => handleDelete(item.id)}
                      style={{ background: 'none', border: 'none', color: '#ef4444', fontSize: '12px', cursor: 'pointer', padding: '2px 6px' }}
                      title="Delete record"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal for Changing Admin PIN */}
      {showChangePinModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div style={{ background: '#ffffff', borderRadius: '16px', maxWidth: '400px', width: '100%', padding: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ margin: 0, fontSize: '18px', fontWeight: 800, color: '#0B1C2C' }}>
                🔑 {t('Change Admin PIN', 'एडमिन पिन बदलें')}
              </h3>
              <button onClick={() => setShowChangePinModal(false)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#64748b' }}>✕</button>
            </div>

            <form onSubmit={handleChangePin} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px', fontWeight: 600 }}>
                <span>{t('Current PIN', 'वर्तमान पिन')}</span>
                <input type="password" value={currentPinInput} onChange={e => setCurrentPinInput(e.target.value)} required placeholder="****" style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc' }} />
              </label>

              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px', fontWeight: 600 }}>
                <span>{t('New PIN', 'नया पिन')}</span>
                <input type="password" value={newPinInput} onChange={e => setNewPinInput(e.target.value)} required placeholder="****" style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc' }} />
              </label>

              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px', fontWeight: 600 }}>
                <span>{t('Confirm New PIN', 'नए पिन की पुष्टि करें')}</span>
                <input type="password" value={confirmPinInput} onChange={e => setConfirmPinInput(e.target.value)} required placeholder="****" style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc' }} />
              </label>

              {changePinMsg && (
                <div style={{ padding: '8px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: 600, background: changePinMsg.type === 'error' ? '#fee2e2' : '#dcfce7', color: changePinMsg.type === 'error' ? '#991b1b' : '#166534' }}>
                  {changePinMsg.text}
                </div>
              )}

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '8px' }}>
                <button type="button" onClick={() => setShowChangePinModal(false)} className="btn btn--outline">
                  Cancel
                </button>
                <button type="submit" className="btn btn--yellow">
                  Update PIN
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal for Manual New Schedule Entry */}
      {showAddModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.6)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
          <div style={{ background: '#ffffff', borderRadius: '16px', maxWidth: '500px', width: '100%', padding: '24px', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <h3 style={{ margin: 0, fontSize: '20px', fontWeight: 800, color: '#0B1C2C' }}>
                {t('Add New Direct Booking', 'नई सीधी बुकिंग जोडें')}
              </h3>
              <button onClick={() => setShowAddModal(false)} style={{ background: 'none', border: 'none', fontSize: '20px', cursor: 'pointer', color: '#64748b' }}>✕</button>
            </div>

            <form onSubmit={handleAddManualSchedule} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px', fontWeight: 600 }}>
                <span>{t('Customer Name *', 'ग्राहक का नाम *')}</span>
                <input type="text" value={manualName} onChange={e => setManualName(e.target.value)} required placeholder="e.g. Ramesh Kumar" style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc' }} />
              </label>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px', fontWeight: 600 }}>
                  <span>{t('Phone Number *', 'फोन नंबर *')}</span>
                  <input type="tel" value={manualPhone} onChange={e => setManualPhone(e.target.value)} required placeholder="98270XXXXX" style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc' }} />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px', fontWeight: 600 }}>
                  <span>{t('Locality', 'स्थान')}</span>
                  <input type="text" value={manualLocality} onChange={e => setManualLocality(e.target.value)} placeholder="Kotma Road" style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc' }} />
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px', fontWeight: 600 }}>
                  <span>{t('Service Required', 'सेवा का प्रकार')}</span>
                  <input type="text" value={manualService} onChange={e => setManualService(e.target.value)} placeholder="Wiring / Switchboard" style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc' }} />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px', fontWeight: 600 }}>
                  <span>{t('Property Type', 'स्थान प्रकार')}</span>
                  <select value={manualProperty} onChange={e => setManualProperty(e.target.value as 'home' | 'shop' | 'project')} style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc' }}>
                    <option value="home">Home (घर)</option>
                    <option value="shop">Shop (दुकान)</option>
                    <option value="project">Project (प्रोजेक्ट)</option>
                  </select>
                </label>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px', fontWeight: 600 }}>
                  <span>{t('Date', 'तारीख')}</span>
                  <input type="date" value={manualDate} onChange={e => setManualDate(e.target.value)} style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc' }} />
                </label>

                <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px', fontWeight: 600 }}>
                  <span>{t('Time Slot', 'समय')}</span>
                  <select value={manualTime} onChange={e => setManualTime(e.target.value)} style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc' }}>
                    <option value="Morning (9 AM - 1 PM)">Morning (9 AM - 1 PM)</option>
                    <option value="Afternoon (1 PM - 5 PM)">Afternoon (1 PM - 5 PM)</option>
                    <option value="Evening (5 PM - 8 PM)">Evening (5 PM - 8 PM)</option>
                  </select>
                </label>
              </div>

              <label style={{ display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '13px', fontWeight: 600 }}>
                <span>{t('Notes / Remarks', 'नोट्स / रिमार्क्स')}</span>
                <textarea value={manualNotes} onChange={e => setManualNotes(e.target.value)} placeholder="Rate agreed, materials needed..." rows={2} style={{ padding: '8px 12px', borderRadius: '6px', border: '1px solid #ccc' }} />
              </label>

              <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end', marginTop: '12px' }}>
                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn--outline">
                  Cancel
                </button>
                <button type="submit" className="btn btn--yellow">
                  Save Booking
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default VinodSchedulesPage;
