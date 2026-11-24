import React, { createContext, useContext, useState } from 'react';

export type CandidateLang = 'bn' | 'en';
export type CandidateTab = 'register' | 'schedule' | 'status';

interface CandidateContextType {
  lang: CandidateLang;
  setLang: (lang: CandidateLang) => void;
  toggleLang: () => void;
  activeTab: CandidateTab;
  setActiveTab: (tab: CandidateTab) => void;
  registeredPhone: string;
  setRegisteredPhone: (phone: string) => void;
  registeredName: string;
  setRegisteredName: (name: string) => void;
  registeredTrade: string;
  setRegisteredTrade: (trade: string) => void;
  bookingBay: string;
  setBookingBay: (bay: string) => void;
  bookingDate: string;
  setBookingDate: (date: string) => void;
  bookingShift: string;
  setBookingShift: (shift: string) => void;
  passToken: string | null;
  setPassToken: (token: string | null) => void;
}

const CandidateContext = createContext<CandidateContextType | undefined>(undefined);

export function CandidateProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<CandidateLang>('bn');
  const [activeTab, setActiveTab] = useState<CandidateTab>('register');
  const [registeredPhone, setRegisteredPhone] = useState<string>('');
  const [registeredName, setRegisteredName] = useState<string>('');
  const [registeredTrade, setRegisteredTrade] = useState<string>('6G Pipe Welder');
  const [bookingBay, setBookingBay] = useState<string>('Bay 01 (Lincoln TIG/MIG Welding)');
  const [bookingDate, setBookingDate] = useState<string>('');
  const [bookingShift, setBookingShift] = useState<string>('Morning (০৯:৩০ AM)');
  const [passToken, setPassToken] = useState<string | null>(null);

  const toggleLang = () => {
    setLang((prev) => (prev === 'bn' ? 'en' : 'bn'));
  };

  return (
    <CandidateContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        activeTab,
        setActiveTab,
        registeredPhone,
        setRegisteredPhone,
        registeredName,
        setRegisteredName,
        registeredTrade,
        setRegisteredTrade,
        bookingBay,
        setBookingBay,
        bookingDate,
        setBookingDate,
        bookingShift,
        setBookingShift,
        passToken,
        setPassToken,
      }}
    >
      {children}
    </CandidateContext.Provider>
  );
}

export function useCandidate() {
  const context = useContext(CandidateContext);
  if (!context) {
    throw new Error('useCandidate must be used within a CandidateProvider');
  }
  return context;
}
