'use client';

import { useAppContext } from '../context/AppContext';
import { HospitalContext } from '../types';
import { Building2, User, UserPlus, Pill, HelpCircle, GraduationCap, AlertOctagon } from 'lucide-react';

const contexts: { id: HospitalContext; label: string; icon: React.ReactNode }[] = [
  { id: 'reception', label: 'Reception', icon: <Building2 className="w-4 h-4" /> },
  { id: 'doctor', label: 'Doctor', icon: <User className="w-4 h-4" /> },
  { id: 'nurse', label: 'Nurse', icon: <UserPlus className="w-4 h-4" /> },
  { id: 'pharmacy', label: 'Pharmacy', icon: <Pill className="w-4 h-4" /> },
  { id: 'classroom', label: 'Classroom', icon: <GraduationCap className="w-4 h-4" /> },
  { id: 'emergency', label: 'Emergency', icon: <AlertOctagon className="w-4 h-4 text-red-500" /> },
  { id: 'general', label: 'General', icon: <HelpCircle className="w-4 h-4" /> },
];

export function ContextSelector() {
  const { currentContext, setCurrentContext } = useAppContext();

  return (
    <div className="mb-5">
      <div className="flex justify-between items-center mb-2 px-1">
        <h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider">Communication Environment</h2>
        <span className="text-[11px] text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-100">
          Auto-optimizes vocabulary
        </span>
      </div>
      <div className="flex overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0 hide-scrollbar gap-2">
        {contexts.map((ctx) => {
          const isEmergency = ctx.id === 'emergency';
          const isSelected = currentContext === ctx.id;

          let btnClass = 'bg-white text-gray-700 border border-gray-200 hover:border-teal-300 hover:bg-teal-50';
          if (isSelected) {
            btnClass = isEmergency 
              ? 'bg-red-600 text-white shadow-md border-red-600 font-bold'
              : 'bg-teal-700 text-white shadow-md border-teal-700 font-bold';
          }

          return (
            <button
              key={ctx.id}
              onClick={() => setCurrentContext(ctx.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap text-xs md:text-sm font-medium transition-all focus-visible:outline-teal-500 ${btnClass}`}
              aria-pressed={isSelected}
            >
              {ctx.icon}
              <span>{ctx.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
