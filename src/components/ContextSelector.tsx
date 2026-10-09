'use client';

import { useAppContext } from '../context/AppContext';
import { HospitalContext } from '../types';
import { 
  MessageSquare,
  Building2, 
  User, 
  UserPlus, 
  Pill, 
  GraduationCap, 
  AlertOctagon, 
  HelpCircle,
  ChevronRight
} from 'lucide-react';

interface EnvironmentNavOption {
  id: HospitalContext;
  label: string;
  category: string;
  tagline: string;
  badgeCount: number;
  icon: React.ReactNode;
}

const environments: EnvironmentNavOption[] = [
  { 
    id: 'conversation', 
    label: 'Conversation', 
    category: 'LIVE DIALOGUE',
    tagline: 'Manual Typing & Nearby People Speech Hub', 
    badgeCount: 2,
    icon: <MessageSquare className="w-5 h-5" /> 
  },
  { 
    id: 'reception', 
    label: 'Reception Desk', 
    category: 'CLINICAL ADMISSION',
    tagline: 'Check-in, Registration & Finding Departments', 
    badgeCount: 4,
    icon: <Building2 className="w-5 h-5" /> 
  },
  { 
    id: 'doctor', 
    label: 'Doctor Consultation', 
    category: 'DIAGNOSTIC ENCOUNTER',
    tagline: 'Symptom Explanations & Clinical Dialogue', 
    badgeCount: 4,
    icon: <User className="w-5 h-5" /> 
  },
  { 
    id: 'nurse', 
    label: 'Nurse & Inpatient Care', 
    category: 'BEDSIDE TELEMETRY',
    tagline: 'Bed Adjustments, Assistance & Acute Pain', 
    badgeCount: 4,
    icon: <UserPlus className="w-5 h-5" /> 
  },
  { 
    id: 'pharmacy', 
    label: 'Pharmacy Dispensary', 
    category: 'PRESCRIPTION & MEDS',
    tagline: 'Dosage Inquiries & Medication Schedules', 
    badgeCount: 3,
    icon: <Pill className="w-5 h-5" /> 
  },
  { 
    id: 'classroom', 
    label: 'Classroom & Lecture', 
    category: 'ACADEMIC PARTICIPATION',
    tagline: 'Slide Repetitions, Equations & Note Pauses', 
    badgeCount: 4,
    icon: <GraduationCap className="w-5 h-5" /> 
  },
  { 
    id: 'emergency', 
    label: 'Emergency Distress', 
    category: 'HIGH PRIORITY DISPATCH',
    tagline: 'Immediate Medical Alerts & Caregiver Signals', 
    badgeCount: 3,
    icon: <AlertOctagon className="w-5 h-5" /> 
  },
  { 
    id: 'general', 
    label: 'General Daily Life', 
    category: 'UNIVERSAL CONVERSATION',
    tagline: 'Social Greetings, Fallbacks & Daily Questions', 
    badgeCount: 4,
    icon: <HelpCircle className="w-5 h-5" /> 
  },
];

export function ContextSelector() {
  const { currentContext, setCurrentContext } = useAppContext();

  return (
    <nav className="w-full flex flex-col gap-2" aria-label="Communication Environments Navigation">
      {/* Category Section Header */}
      <div className="px-3 pb-2 border-b border-emerald-100 flex items-center justify-between">
        <span className="text-[11px] font-bold tracking-widest text-emerald-800 uppercase">
          ENVIRONMENTS
        </span>
        <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
      </div>

      <div className="flex flex-col gap-2 mt-1">
        {environments.map((env) => {
          const isSelected = currentContext === env.id;
          const isEmergency = env.id === 'emergency';

          return (
            <button
              key={env.id}
              onClick={() => setCurrentContext(env.id)}
              className={`w-full min-h-[58px] px-3.5 py-3 rounded-2xl text-left transition-all duration-200 flex items-center justify-between group relative border focus-visible:outline-emerald-600 active:scale-98 ${
                isSelected
                  ? isEmergency
                    ? 'bg-red-600 text-white border-red-700 shadow-md font-bold'
                    : 'bg-emerald-700 text-white border-emerald-800 shadow-md shadow-emerald-900/10 font-bold'
                  : 'bg-white hover:bg-emerald-50/70 border-gray-200/90 hover:border-emerald-300 text-gray-700 shadow-xs'
              }`}
              aria-pressed={isSelected}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className={`p-2.5 rounded-xl shrink-0 transition-colors ${
                  isSelected 
                    ? 'bg-white/20 text-white' 
                    : 'bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100'
                }`}>
                  {env.icon}
                </span>

                <div className="flex flex-col min-w-0">
                  <span className={`text-[9px] font-mono tracking-wider uppercase font-bold ${
                    isSelected ? (isEmergency ? 'text-red-100' : 'text-emerald-100') : 'text-emerald-600'
                  }`}>
                    {env.category}
                  </span>
                  <span className={`text-xs md:text-sm font-extrabold truncate tracking-tight ${
                    isSelected ? 'text-white' : 'text-gray-900 group-hover:text-emerald-900'
                  }`}>
                    {env.label}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold ${
                  isSelected
                    ? 'bg-white/20 text-white'
                    : 'bg-gray-100 text-gray-600 group-hover:bg-emerald-100 group-hover:text-emerald-800'
                }`}>
                  {env.badgeCount}
                </span>
                <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'translate-x-0.5 text-white' : 'text-gray-400 group-hover:text-emerald-600'}`} />
              </div>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
