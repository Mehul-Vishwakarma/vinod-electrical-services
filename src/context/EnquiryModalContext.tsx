import React, { createContext, useContext, useState, ReactNode } from 'react';

interface EnquiryModalContextType {
  isOpen: boolean;
  prefilledService: string;
  openModal: (service?: string) => void;
  closeModal: () => void;
}

const EnquiryModalContext = createContext<EnquiryModalContextType | undefined>(undefined);

export const EnquiryModalProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [prefilledService, setPrefilledService] = useState('');

  const openModal = (service?: string) => {
    if (service) {
      setPrefilledService(service);
    } else {
      setPrefilledService('');
    }
    setIsOpen(true);
    document.body.classList.add('modal-open');
  };

  const closeModal = () => {
    setIsOpen(false);
    document.body.classList.remove('modal-open');
  };

  return (
    <EnquiryModalContext.Provider value={{ isOpen, prefilledService, openModal, closeModal }}>
      {children}
    </EnquiryModalContext.Provider>
  );
};

export const useEnquiryModal = (): EnquiryModalContextType => {
  const context = useContext(EnquiryModalContext);
  if (!context) {
    throw new Error('useEnquiryModal must be used within an EnquiryModalProvider');
  }
  return context;
};
