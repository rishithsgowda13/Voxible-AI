'use client';

import { useAppContext } from '../context/AppContext';
import { MessageSquarePlus, Sparkles, Zap } from 'lucide-react';

export function QuickPhraseGrid() {
  const { 
    currentContext, 
    language, 
    setMessage, 
    message, 
    activePhrases, 
    isLayoutOptimized,
    isLayoutFlattened,
    largeAccessibilityMode 
  } = useAppContext();

  const filteredPhrases = activePhrases.filter(
    (p) => p.context === currentContext || p.context === 'all' || currentContext === 'general'
  );
  
  // Also include general phrases at the bottom if not in general context
  const displayPhrases = currentContext === 'general' 
    ? activePhrases.filter(p => p.context === 'general')
    : [
        ...filteredPhrases,
        ...activePhrases.filter(p => p.context === 'general').slice(0, 2)
      ];

  const handlePhraseSelect = (phraseId: string, text: string) => {
    if (!message) {
      setMessage(text);
    } else {
      setMessage(`${message} ${text}`);
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    }
  };

  return (
    <div>
      <div className="flex justify-between items-end mb-4">
        <div className="flex items-center gap-2">
          <h3 className={`font-bold text-gray-800 ${largeAccessibilityMode ? 'text-xl' : 'text-lg'}`}>
            Suggested Phrases
          </h3>
          {isLayoutOptimized && (
            <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300 flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-emerald-600" />
              <span>AI OTA Personalized</span>
            </span>
          )}
        </div>
        <span className="text-xs text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full uppercase tracking-wider font-semibold">
          {currentContext}
        </span>
      </div>
      
      {/* Dynamic layout: scales buttons & flattens columns if largeAccessibilityMode / isLayoutFlattened */}
      <div className={`grid gap-3 transition-all duration-300 ${
        isLayoutFlattened
          ? 'grid-cols-1 sm:grid-cols-2'
          : 'grid-cols-1 sm:grid-cols-2'
      }`}>
        {displayPhrases.map((phrase) => {
          let displayText = phrase.text;
          if (language !== 'en' && phrase.translations && phrase.translations[language]) {
            displayText = phrase.translations[language] as string;
          }

          const isAiGen = phrase.isAiGenerated || phrase.id.startsWith('custom-') || phrase.id.startsWith('ai-gen-');

          return (
            <button
              key={phrase.id}
              onClick={() => handlePhraseSelect(phrase.id, displayText)}
              className={`text-left border transition-all rounded-2xl flex items-start gap-3 group focus-visible:outline-teal-500 focus-visible:ring-2 focus-visible:ring-teal-500 ${
                largeAccessibilityMode ? 'p-5 min-h-[90px]' : 'p-4 min-h-[72px]'
              } ${
                isAiGen 
                  ? 'bg-gradient-to-r from-emerald-50 via-teal-50 to-white border-2 border-emerald-400 hover:border-emerald-600 shadow-sm'
                  : 'bg-white border-teal-100 hover:border-teal-400 hover:shadow-md'
              }`}
            >
              <div className={`rounded-xl transition-colors shrink-0 ${
                largeAccessibilityMode ? 'p-3' : 'p-2'
              } ${
                isAiGen ? 'bg-emerald-600 text-white shadow-2xs' : 'bg-teal-50 text-teal-600 group-hover:bg-teal-100'
              }`}>
                {isAiGen ? <Zap className="w-5 h-5" /> : <MessageSquarePlus className="w-5 h-5" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between gap-1">
                  <p className={`font-semibold leading-snug ${
                    largeAccessibilityMode ? 'text-base text-gray-950 font-bold' : 'text-sm text-gray-800'
                  } ${isAiGen ? 'text-emerald-950' : ''}`}>
                    {displayText}
                  </p>
                  {isAiGen && (
                    <span className="text-[9px] bg-emerald-600 text-white font-mono px-2 py-0.5 rounded-full font-bold uppercase tracking-wider shrink-0 shadow-2xs">
                      AI Generated
                    </span>
                  )}
                </div>
                {language !== 'en' && (
                  <p className="text-xs text-gray-500 mt-1">{phrase.text}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
