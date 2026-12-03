import React, { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage, Language } from '../context/LanguageContext';

export const LangModal: React.FC = () => {
  const { setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const enBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Only show on root "/" if no language was explicitly saved yet
    if (location.pathname === '/' || location.pathname === '') {
      try {
        const stored = window.localStorage.getItem('rkv-lang');
        const fromUrl = new URLSearchParams(window.location.search).get('lang');
        if (!stored && !fromUrl) {
          setIsOpen(true);
          document.body.classList.add('modal-open');
        }
      } catch {
        // ignore
      }
    }
  }, [location.pathname]);

  useEffect(() => {
    if (isOpen) {
      enBtnRef.current?.focus();
      // Auto-default to English after 3 seconds if no choice is made
      const timer = setTimeout(() => {
        handleChoose('en');
      }, 3000);
      return () => clearTimeout(timer);
    }
    return () => {
      document.body.classList.remove('modal-open');
    };
  }, [isOpen]);

  const handleChoose = (choice: Language) => {
    setLanguage(choice);
    setIsOpen(false);
    document.body.classList.remove('modal-open');
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        handleChoose('en');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="lang-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="langModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleChoose('en');
      }}
    >
      <div className="lang-modal-card">
        <h2 id="langModalTitle">{t('Choose your language', 'भाषा चुनें')}</h2>
        <p>{t('You can view this website in English or Hindi.', 'आप यह वेबसाइट अंग्रेज़ी या हिंदी में देख सकते हैं।')}</p>
        <div className="lang-modal-actions">
          <button
            ref={enBtnRef}
            type="button"
            className="btn btn--yellow"
            onClick={() => handleChoose('en')}
          >
            English
          </button>
          <button
            type="button"
            className="btn btn--outline"
            onClick={() => handleChoose('hi')}
          >
            हिंदी
          </button>
        </div>
        <button
          type="button"
          className="lang-modal-skip"
          onClick={() => handleChoose('en')}
        >
          {t('Skip (English)', 'छोड़ें (अंग्रेज़ी)')}
        </button>
        <p className="lang-modal-note">
          {t(
            'You can change the language later using the language button above.',
            'आप बाद में ऊपर दिए भाषा बटन से भाषा बदल सकते हैं।'
          )}
        </p>
      </div>
    </div>
  );
};
