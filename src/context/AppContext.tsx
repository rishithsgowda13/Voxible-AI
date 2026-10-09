'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { HospitalContext, CommunicationMode, Language, DialogueMessage, PainReport } from '../types';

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
  dialogueHistory: DialogueMessage[];
  addDialogueMessage: (msg: Omit<DialogueMessage, 'id' | 'timestamp'>) => void;
  clearDialogueHistory: () => void;
  confidence: number;
  setConfidence: (c: number) => void;
  painReport: PainReport;
  setPainReport: React.Dispatch<React.SetStateAction<PainReport>>;
  triggerFailureRecovery: boolean;
  setTriggerFailureRecovery: (b: boolean) => void;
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
  const [confidence, setConfidence] = useState(98);
  const [triggerFailureRecovery, setTriggerFailureRecovery] = useState(false);
  
  const [painReport, setPainReport] = useState<PainReport>({
    level: 4,
    region: 'Head / Neck',
    symptoms: ['Mild dizziness']
  });

  const [dialogueHistory, setDialogueHistory] = useState<DialogueMessage[]>([
    {
      id: 'init-1',
      sender: 'partner',
      senderLabel: 'Healthcare Provider / Partner',
      text: 'Good morning! How are you feeling today?',
      glosses: ['GOOD', 'MORNING', 'FEEL', 'HOW', 'YOU'],
      timestamp: '10:30 AM',
      confidence: 98
    },
    {
      id: 'init-2',
      sender: 'user',
      senderLabel: 'User (VoxAble AI Synthesized)',
      text: 'I am doing well, thank you. I need some water.',
      glosses: ['I', 'FINE', 'THANK-YOU', 'WATER'],
      timestamp: '10:31 AM',
      confidence: 100
    }
  ]);

  const addDialogueMessage = (msg: Omit<DialogueMessage, 'id' | 'timestamp'>) => {
    const newMsg: DialogueMessage = {
      ...msg,
      id: 'msg-' + Date.now(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    setDialogueHistory(prev => [...prev, newMsg]);
  };

  const clearDialogueHistory = () => {
    setDialogueHistory([]);
  };

  // Persist settings locally
  useEffect(() => {
    try {
      const savedLang = localStorage.getItem('voxable_lang') as Language;
      if (savedLang) setLanguage(savedLang);
      
      const savedHC = localStorage.getItem('voxable_hc');
      if (savedHC) setHighContrast(savedHC === 'true');
      
      const savedTS = localStorage.getItem('voxable_ts') as 'normal' | 'large' | 'xlarge';
      if (savedTS) setTextSize(savedTS);
      
      const savedRM = localStorage.getItem('voxable_rm');
      if (savedRM) setReducedMotion(savedRM === 'true');
    } catch (_) {
      // Ignore localStorage errors
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('voxable_lang', language);
      localStorage.setItem('voxable_hc', highContrast.toString());
      localStorage.setItem('voxable_ts', textSize);
      localStorage.setItem('voxable_rm', reducedMotion.toString());
      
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
      reducedMotion, setReducedMotion,
      dialogueHistory, addDialogueMessage, clearDialogueHistory,
      confidence, setConfidence,
      painReport, setPainReport,
      triggerFailureRecovery, setTriggerFailureRecovery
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
