'use client';

import { useAppContext } from '../context/AppContext';
import { CommunicationMode } from '../types';
import { Mic, Keyboard, Grid, MessageSquare, Activity, Camera } from 'lucide-react';

export function CommunicationModeTabs() {
  const { currentMode, setCurrentMode } = useAppContext();

  const modes: { id: CommunicationMode; label: string; icon: React.ReactNode }[] = [
    { id: 'bidirectional', label: 'Bidirectional Stream', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'quick', label: 'Quick Phrases', icon: <Grid className="w-4 h-4" /> },
    { id: 'painmap', label: 'Pain & Symptoms', icon: <Activity className="w-4 h-4" /> },
    { id: 'gesture', label: 'Sign Vision', icon: <Camera className="w-4 h-4" /> },
    { id: 'type', label: 'Type & Speak', icon: <Keyboard className="w-4 h-4" /> },
    { id: 'speak', label: 'Speak to Text', icon: <Mic className="w-4 h-4" /> },
  ];

  return (
    <div className="bg-white rounded-xl shadow-xs border border-gray-100 p-1 mb-5 flex flex-wrap gap-1">
      {modes.map((mode) => (
        <button
          key={mode.id}
          onClick={() => setCurrentMode(mode.id)}
          className={`flex-1 min-w-[100px] flex items-center justify-center py-2.5 px-3 gap-1.5 rounded-lg text-xs font-semibold transition-all focus-visible:outline-teal-500 ${
            currentMode === mode.id
              ? 'bg-teal-700 text-white shadow-xs'
              : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
          }`}
          aria-pressed={currentMode === mode.id}
        >
          {mode.icon}
          <span>{mode.label}</span>
        </button>
      ))}
    </div>
  );
}
