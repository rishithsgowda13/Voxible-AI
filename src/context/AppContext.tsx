'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { HospitalContext, CommunicationMode, Language } from '../types';

interface AppContextType {
  currentContext: HospitalContext;
  setCurrentContext: (c: HospitalContext) => void;
  currentMode: CommunicationMode;
  setCurrentMode: (m: CommunicationMode) => void;
  message: string;
  setMessage: React.Dispatch<React.SetStateAction<string>>;
  language: Language;
  setLanguage: (l: Language) => void;
  highContrast: boolean;
  setHighContrast: (b: boolean) => void;
  textSize: 'normal' | 'large' | 'xlarge';
  setTextSize: (s: 'normal' | 'large' | 'xlarge') => void;
  reducedMotion: boolean;
  setReducedMotion: (b: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [currentContext, setCurrentContext] = useState<HospitalContext>('reception');
  const [currentMode, setCurrentMode] = useState<CommunicationMode>('quick');
  const [message, setMessage] = useState('');
  const [language, setLanguage] = useState<Language>('en');
  const [highContrast, setHighContrast] = useState(false);
  const [textSize, setTextSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [reducedMotion, setReducedMotion] = useState(false);

  // Persist settings locally
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('carebridge_lang') as Language;
      // eslint-disable-next-line
      if (savedLang) setLanguage(savedLang);
      
      const savedHC = localStorage.getItem('carebridge_hc');
      // eslint-disable-next-line
      if (savedHC) setHighContrast(savedHC === 'true');
      
      const savedTS = localStorage.getItem('carebridge_ts') as 'normal' | 'large' | 'xlarge';
      // eslint-disable-next-line
      if (savedTS) setTextSize(savedTS);
      
      const savedRM = localStorage.getItem('carebridge_rm');
      // eslint-disable-next-line
      if (savedRM) setReducedMotion(savedRM === 'true');
    } catch (_) {
      // Ignore localStorage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('carebridge_lang', language);
      localStorage.setItem('carebridge_hc', highContrast.toString());
      localStorage.setItem('carebridge_ts', textSize);
      localStorage.setItem('carebridge_rm', reducedMotion.toString());
      
      if (highContrast) {
        document.documentElement.classList.add('high-contrast');
      } else {
        document.documentElement.classList.remove('high-contrast');
      }
      
      if (textSize === 'large') {
        document.documentElement.style.fontSize = '18px';
      } else if (textSize === 'xlarge') {
        document.documentElement.style.fontSize = '20px';
      } else {
        document.documentElement.style.fontSize = '16px';
      }
    } catch (_) {
      // Ignore localStorage errors
    }
  }, [language, highContrast, textSize, reducedMotion]);

  return (
    <AppContext.Provider value={{
      currentContext, setCurrentContext,
      currentMode, setCurrentMode,
      message, setMessage,
      language, setLanguage,
      highContrast, setHighContrast,
      textSize, setTextSize,
      reducedMotion, setReducedMotion
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
