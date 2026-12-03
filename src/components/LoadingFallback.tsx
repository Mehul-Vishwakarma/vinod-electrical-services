import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export const LoadingFallback: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="loading-fallback" role="status" aria-live="polite">
      <div className="loading-fallback-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M13 2 4.5 13.5H11l-1.5 8.5L18 10h-6.5z" />
        </svg>
      </div>
      <div className="loading-fallback-bar" aria-hidden="true">
        <span />
      </div>
      <span className="loading-fallback-text">
        {t('Loading...', 'लोड हो रहा है...')}
      </span>
    </div>
  );
};

export default LoadingFallback;
