'use client';

import { useAppContext } from '../context/AppContext';
import { HospitalContext } from '../types';
import { Building2, User, UserPlus, Pill, HelpCircle } from 'lucide-react';

const contexts: { id: HospitalContext; label: string; icon: React.ReactNode }[] = [
  { id: 'reception', label: 'Reception', icon: <Building2 className="w-4 h-4" /> },
  { id: 'doctor', label: 'Doctor', icon: <User className="w-4 h-4" /> },
  { id: 'nurse', label: 'Nurse', icon: <UserPlus className="w-4 h-4" /> },
  { id: 'pharmacy', label: 'Pharmacy', icon: <Pill className="w-4 h-4" /> },
  { id: 'general', label: 'General', icon: <HelpCircle className="w-4 h-4" /> },
];

export function ContextSelector() {
  const { currentContext, setCurrentContext } = useAppContext();

  return (
    <div className="mb-6">
      <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3 px-1">Current Situation</h2>
      <div className="flex overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 hide-scrollbar gap-2">
        {contexts.map((ctx) => (
          <button
            key={ctx.id}
            onClick={() => setCurrentContext(ctx.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-full whitespace-nowrap text-sm font-medium transition-all focus-visible:outline-teal-500 focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 ${
              currentContext === ctx.id
                ? 'bg-teal-700 text-white shadow-md'
                : 'bg-white text-gray-600 border border-gray-200 hover:border-teal-300 hover:bg-teal-50'
            }`}
            aria-pressed={currentContext === ctx.id}
          >
            {ctx.icon}
            {ctx.label}
          </button>
        ))}
      </div>
    </div>
  );
}
