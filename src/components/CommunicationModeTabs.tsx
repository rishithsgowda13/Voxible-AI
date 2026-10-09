'use client';

import { useAppContext } from '../context/AppContext';
import { CommunicationMode } from '../types';
import { Mic, Keyboard, Grid, MessageSquare, Activity } from 'lucide-react';

export function CommunicationModeTabs() {
  const { currentMode, setCurrentMode } = useAppContext();

  const modes: { id: CommunicationMode; label: string; icon: React.ReactNode }[] = [
    { id: 'quick', label: 'Context Questions & Cards', icon: <Grid className="w-4 h-4" /> },
    { id: 'bidirectional', label: 'Live Bidirectional Stream', icon: <MessageSquare className="w-4 h-4" /> },
    { id: 'painmap', label: 'Pain & Symptoms Scale', icon: <Activity className="w-4 h-4" /> },
    { id: 'type', label: 'Manual Text Composer', icon: <Keyboard className="w-4 h-4" /> },
    { id: 'speak', label: 'Speak to Text Mic', icon: <Mic className="w-4 h-4" /> },
  ];

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-1.5 mb-6 flex flex-wrap gap-1.5 shadow-sm">
      {modes.map((mode) => {
        const isSelected = currentMode === mode.id;

        return (
          <button
            key={mode.id}
            onClick={() => setCurrentMode(mode.id)}
            className={`flex-1 min-w-[130px] flex items-center justify-center py-2.5 px-3.5 gap-2 rounded-xl text-xs font-bold transition-all duration-200 focus-visible:outline-emerald-600 ${
              isSelected
                ? 'bg-emerald-700 text-white font-extrabold shadow-sm'
                : 'text-gray-600 hover:text-emerald-900 hover:bg-emerald-50/70'
            }`}
            aria-pressed={isSelected}
          >
            {mode.icon}
            <span>{mode.label}</span>
          </button>
        );
      })}
    </div>
  );
}
