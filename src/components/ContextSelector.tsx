'use client';

import { useAppContext } from '../context/AppContext';
import { HospitalContext } from '../types';
import { Building2, User, UserPlus, Pill, HelpCircle, GraduationCap, AlertOctagon } from 'lucide-react';

const contexts: { id: HospitalContext; label: string; desc: string; icon: React.ReactNode }[] = [
  { id: 'reception', label: 'Reception', desc: 'Check-in & Registration', icon: <Building2 className="w-4 h-4 shrink-0" /> },
  { id: 'doctor', label: 'Doctor', desc: 'Consultation & Symptoms', icon: <User className="w-4 h-4 shrink-0" /> },
  { id: 'nurse', label: 'Nurse', desc: 'Bedside Care & Vitals', icon: <UserPlus className="w-4 h-4 shrink-0" /> },
  { id: 'pharmacy', label: 'Pharmacy', desc: 'Prescription & Dosage', icon: <Pill className="w-4 h-4 shrink-0" /> },
  { id: 'classroom', label: 'Classroom', desc: 'Academic Prompts', icon: <GraduationCap className="w-4 h-4 shrink-0" /> },
  { id: 'emergency', label: 'Emergency', desc: 'High-Priority Alert', icon: <AlertOctagon className="w-4 h-4 shrink-0 text-red-500" /> },
  { id: 'general', label: 'General', desc: 'Daily Interaction', icon: <HelpCircle className="w-4 h-4 shrink-0" /> },
];

export function ContextSelector() {
  const { currentContext, setCurrentContext } = useAppContext();

  return (
    <nav className="w-full flex flex-col gap-1.5" aria-label="Communication Environment Sidebar">
      <div className="px-2 py-1 mb-1">
        <h2 className="text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
          Environment
        </h2>
        <span className="text-[10px] text-teal-700 font-semibold block mt-0.5">
          Auto-tunes vocabulary
        </span>
      </div>

      <div className="flex flex-col gap-1.5">
        {contexts.map((ctx) => {
          const isEmergency = ctx.id === 'emergency';
          const isSelected = currentContext === ctx.id;

          let btnClass = 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200/80 hover:border-teal-300';
          if (isSelected) {
            btnClass = isEmergency 
              ? 'bg-red-600 text-white shadow-sm border-red-600 font-bold'
              : 'bg-teal-700 text-white shadow-sm border-teal-700 font-bold';
          }

          return (
            <button
              key={ctx.id}
              onClick={() => setCurrentContext(ctx.id)}
              className={`w-full min-h-[48px] p-2.5 rounded-xl border text-left transition-all duration-200 flex items-center gap-3 focus-visible:outline-teal-500 active:scale-98 ${btnClass}`}
              aria-pressed={isSelected}
            >
              <span className={`p-2 rounded-lg shrink-0 ${isSelected ? (isEmergency ? 'bg-red-700 text-white' : 'bg-teal-800 text-white') : 'bg-slate-100 text-slate-600'}`}>
                {ctx.icon}
              </span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold truncate leading-tight">{ctx.label}</p>
                <p className={`text-[10px] truncate leading-tight mt-0.5 ${isSelected ? (isEmergency ? 'text-red-100' : 'text-teal-100') : 'text-slate-400'}`}>
                  {ctx.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
