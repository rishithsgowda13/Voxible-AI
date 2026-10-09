'use client';

import { useAppContext } from '../context/AppContext';
import { MessageSquarePlus, Sparkles } from 'lucide-react';

export function QuickPhraseGrid() {
  const { currentContext, language, setMessage, message, activePhrases, isLayoutOptimized } = useAppContext();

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
          <h3 className="text-lg font-bold text-gray-800">Suggested Phrases</h3>
          {isLayoutOptimized && (
            <span className="text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5" />
              <span>Optimized Layout</span>
            </span>
          )}
        </div>
        <span className="text-xs text-gray-500 bg-gray-100 px-2.5 py-1 rounded-full uppercase tracking-wider font-semibold">
          {currentContext}
        </span>
      </div>
      
      {/* Flattened/Expanded grid if optimized */}
      <div className={`grid gap-3 ${isLayoutOptimized ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2'}`}>
        {displayPhrases.map((phrase) => {
          let displayText = phrase.text;
          if (language !== 'en' && phrase.translations && phrase.translations[language]) {
            displayText = phrase.translations[language] as string;
          }

          const isCustom = phrase.id.startsWith('custom-');

          return (
            <button
              key={phrase.id}
              onClick={() => handlePhraseSelect(phrase.id, displayText)}
              className={`text-left border transition-all p-4 rounded-xl flex items-start gap-3 group focus-visible:outline-teal-500 focus-visible:ring-2 focus-visible:ring-teal-500 ${
                isCustom 
                  ? 'bg-emerald-50/80 border-emerald-400 hover:border-emerald-600 shadow-xs'
                  : 'bg-white border-teal-100 hover:border-teal-400 hover:shadow-md'
              }`}
            >
              <div className={`p-2 rounded-lg transition-colors shrink-0 ${
                isCustom ? 'bg-emerald-200 text-emerald-900' : 'bg-teal-50 text-teal-600 group-hover:bg-teal-100'
              }`}>
                <MessageSquarePlus className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-gray-800 leading-snug">{displayText}</p>
                  {isCustom && (
                    <span className="text-[9px] bg-emerald-600 text-white font-mono px-1.5 py-0.2 rounded font-bold uppercase">
                      New
                    </span>
                  )}
                </div>
                {language !== 'en' && (
                  <p className="text-sm text-gray-500 mt-1">{phrase.text}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
