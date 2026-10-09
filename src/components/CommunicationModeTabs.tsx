'use client';

import { useAppContext } from '../context/AppContext';
import { CommunicationMode } from '../types';
import { Mic, Keyboard, Grid } from 'lucide-react';

export function CommunicationModeTabs() {
  const { currentMode, setCurrentMode } = useAppContext();

  const modes: { id: CommunicationMode; label: string; icon: React.ReactNode }[] = [
    { id: 'quick', label: 'Quick Phrases', icon: <Grid className="w-5 h-5" /> },
    { id: 'type', label: 'Type & Speak', icon: <Keyboard className="w-5 h-5" /> },
    { id: 'speak', label: 'Speak to Text', icon: <Mic className="w-5 h-5" /> },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-1 mb-6 flex">
      {modes.map((mode) => (
        <button
          key={mode.id}
          onClick={() => setCurrentMode(mode.id)}
          className={`flex-1 flex flex-col items-center justify-center py-3 gap-1 rounded-lg transition-all focus-visible:outline-teal-500 ${
            currentMode === mode.id
              ? 'bg-teal-50 text-teal-700 font-medium shadow-sm'
              : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
          }`}
          aria-pressed={currentMode === mode.id}
        >
          {mode.icon}
          <span className="text-xs sm:text-sm">{mode.label}</span>
        </button>
      ))}
    </div>
  );
}
