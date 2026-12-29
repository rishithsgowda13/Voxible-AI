'use client';

import { useAppContext } from '../context/AppContext';
import { 
  MessageSquare,
  Building2, 
  User, 
  UserPlus, 
  Pill, 
  GraduationCap, 
  AlertOctagon, 
  HelpCircle,
  Volume2
} from 'lucide-react';

export function QuickPhraseGrid() {
  const { 
    currentContext, 
    language, 
    setMessage, 
    activePhrases, 
    largeAccessibilityMode,
    addDialogueMessage,
    playSynthesizedSpeech
  } = useAppContext();

  // Filter phrases corresponding directly to the active environment on the left navbar
  const contextPhrases = activePhrases.filter(
    (p) => p.context === currentContext
  );

  const universalPhrases = activePhrases.filter(
    (p) => p.context === 'general' && currentContext !== 'general'
  ).slice(0, 2);

  // Metadata per active environment
  const contextMetadata: Record<string, { title: string; subtitle: string; icon: React.ReactNode }> = {
    conversation: {
      title: "LIVE CONVERSATION WORKSPACE",
      subtitle: "Instant manual typing composer and live transcribed speech from people speaking near you",
      icon: <MessageSquare className="w-5 h-5 text-emerald-700" />,
    },
    reception: {
      title: "RECEPTION DESK & ADMISSIONS",
      subtitle: "Instant questions for patient registration, scheduling, and finding hospital wings",
      icon: <Building2 className="w-5 h-5 text-emerald-700" />,
    },
    doctor: {
      title: "PHYSICIAN & DOCTOR CONSULTATION",
      subtitle: "Accurate communication cards for symptom reporting, physical sensations, and questions",
      icon: <User className="w-5 h-5 text-emerald-700" />,
    },
    nurse: {
      title: "INPATIENT & BEDSIDE NURSE CARE",
      subtitle: "Immediate bedside requests for assistance, bed posture adjustment, and comfort",
      icon: <UserPlus className="w-5 h-5 text-emerald-700" />,
    },
    pharmacy: {
      title: "PHARMACY & MEDICATION DISPENSARY",
      subtitle: "Clarification questions for prescription dosages, frequencies, and side effect queries",
      icon: <Pill className="w-5 h-5 text-emerald-700" />,
    },
    classroom: {
      title: "CLASSROOM & ACADEMIC LECTURE",
      subtitle: "Student participation prompts for slide repetitions, clarifying questions, and writing pacing",
      icon: <GraduationCap className="w-5 h-5 text-emerald-700" />,
    },
    emergency: {
      title: "CRITICAL EMERGENCY BROADCAST",
      subtitle: "High-priority audible distress cards and anaphylaxis alerts for immediate intervention",
      icon: <AlertOctagon className="w-5 h-5 text-red-600" />,
    },
    general: {
      title: "UNIVERSAL CONVERSATIONAL CARDS",
      subtitle: "Daily essentials, patience requests, understanding confirmations, and comfort phrases",
      icon: <HelpCircle className="w-5 h-5 text-emerald-700" />,
    }
  };

  const meta = contextMetadata[currentContext] || contextMetadata.general;


  const handlePhraseSelect = (phraseText: string, displayText: string, glosses?: string[]) => {
    setMessage(displayText);

    playSynthesizedSpeech(displayText);

    addDialogueMessage({
      sender: 'user',
      senderLabel: `User (${currentContext.toUpperCase()})`,
      text: displayText,
      glosses: glosses || ['QUICK', 'QUESTION'],
      confidence: 100
    });
  };

  return (
    <div className="flex flex-col gap-4">
      {/* Environment Section Banner */}
      <div className="p-4 md:p-5 rounded-2xl bg-emerald-50/80 border border-emerald-200/90 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-white border border-emerald-200 shadow-2xs">
            {meta.icon}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono tracking-widest text-emerald-800 uppercase font-bold">
                ACTIVE ENVIRONMENT
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
            </div>
            <h2 className="text-sm md:text-base font-extrabold text-gray-900 tracking-tight">
              {meta.title}
            </h2>
            <p className="text-xs text-gray-600 mt-0.5 max-w-xl">
              {meta.subtitle}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
          <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white text-emerald-800 border border-emerald-200 font-bold shadow-2xs">
            {contextPhrases.length} Questions
          </span>
        </div>
      </div>

      {/* Primary Environment Corresponding Questions & Phrases Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {contextPhrases.map((phrase, idx) => {
          let displayText = phrase.text;
          if (language !== 'en' && phrase.translations && phrase.translations[language]) {
            displayText = phrase.translations[language] as string;
          }

          const isAiGen = phrase.isAiGenerated || phrase.id.startsWith('custom-') || phrase.id.startsWith('ai-gen-');

          return (
            <button
              key={phrase.id}
              onClick={() => handlePhraseSelect(phrase.text, displayText, phrase.glosses)}
              className={`p-4 rounded-2xl border text-left transition-all duration-200 flex flex-col justify-between group active:scale-98 shadow-xs hover:shadow-md ${
                largeAccessibilityMode ? 'min-h-[110px] p-5' : 'min-h-[96px]'
              } ${
                isAiGen
                  ? 'bg-emerald-50/60 border-emerald-300 hover:border-emerald-500'
                  : 'bg-white hover:bg-emerald-50/40 border-gray-200/90 hover:border-emerald-400'
              }`}
            >
              <div className="flex items-start justify-between gap-2 w-full mb-2">
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-700 group-hover:bg-emerald-100 group-hover:text-emerald-900 transition-colors">
                  #{idx + 1}
                </span>

                {isAiGen && (
                  <span className="text-[9px] bg-emerald-100 text-emerald-800 border border-emerald-300 font-mono px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                    AI Personalized
                  </span>
                )}
              </div>

              <p className={`font-bold leading-snug tracking-tight text-gray-900 group-hover:text-emerald-900 transition-colors ${
                largeAccessibilityMode ? 'text-base' : 'text-sm'
              }`}>
                &ldquo;{displayText}&rdquo;
              </p>

              {language !== 'en' && (
                <p className="text-xs text-gray-500 mt-1 italic">{phrase.text}</p>
              )}

              <div className="mt-3 pt-2 border-t border-gray-100 flex items-center justify-between text-xs w-full text-gray-400 group-hover:text-emerald-700">
                <span className="text-[10px] uppercase font-mono tracking-wider font-semibold">
                  Tap to Speak
                </span>
                <Volume2 className="w-3.5 h-3.5 text-emerald-600 transition-transform group-hover:scale-110" />
              </div>
            </button>
          );
        })}
      </div>

      {/* Supplementary General Cards if in specialized context */}
      {universalPhrases.length > 0 && (
        <div className="mt-2 pt-4 border-t border-gray-200">
          <span className="text-[10px] font-mono font-bold tracking-wider text-gray-500 uppercase block mb-2.5">
            + UNIVERSAL COMPANION QUESTIONS
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {universalPhrases.map((phrase) => {
              let uniText = phrase.text;
              if (language !== 'en' && phrase.translations && phrase.translations[language]) {
                uniText = phrase.translations[language] as string;
              }
              return (
                <button
                  key={phrase.id}
                  onClick={() => handlePhraseSelect(phrase.text, uniText, phrase.glosses)}
                  className="p-3 bg-white hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 rounded-xl text-left flex items-center justify-between transition-colors text-xs text-gray-700 shadow-xs"
                >
                  <span className="font-semibold truncate pr-2">&ldquo;{uniText}&rdquo;</span>
                  <Volume2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
