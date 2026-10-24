import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const LoadingFallback: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div style={{
      minHeight: '60vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '16px',
      padding: '40px 24px',
      textAlign: 'center'
    }}>
      <div style={{
        position: 'relative',
        width: '56px',
        height: '56px',
        borderRadius: '50%',
        background: 'var(--yellow-soft)',
        display: 'grid',
        placeItems: 'center',
        color: 'var(--navy)'
      }}>
        <svg
          className="icon"
          viewBox="0 0 24 24"
          fill="currentColor"
          style={{ width: '28px', height: '28px', animation: 'pulseIcon 1.4s ease-in-out infinite' }}
          aria-hidden="true"
        >
          <path d="M13 2 4.5 13.5H11l-1.5 8.5L18 10h-6.5z" />
        </svg>
      </div>

      <div style={{
        width: '120px',
        height: '4px',
        borderRadius: '2px',
        background: 'var(--line)',
        overflow: 'hidden',
        position: 'relative'
      }}>
        <div style={{
          position: 'absolute',
          inset: 0,
          background: 'var(--yellow)',
          animation: 'shimmerBadge 1.2s ease-in-out infinite'
        }} />
      </div>

      <span style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 600 }}>
        {t('Loading...', 'लोड हो रहा है...')}
      </span>
    </div>
  );
};

export default LoadingFallback;
