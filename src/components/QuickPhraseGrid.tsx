'use client';

import { useAppContext } from '../context/AppContext';
import { phrases } from '../data/phrases';
import { MessageSquarePlus } from 'lucide-react';

export function QuickPhraseGrid() {
  const { currentContext, language, setMessage, message } = useAppContext();

  const filteredPhrases = phrases.filter(
    (p) => p.context === currentContext || p.context === 'all' || currentContext === 'general'
  );
  
  // Also include general phrases at the bottom if not in general context
  const displayPhrases = currentContext === 'general' 
    ? phrases.filter(p => p.context === 'general')
    : [
        ...filteredPhrases,
        ...phrases.filter(p => p.context === 'general').slice(0, 2)
      ];

  const handlePhraseSelect = (phraseId: string, text: string) => {
    // If message is empty, set it. Otherwise append.
    if (!message) {
      setMessage(text);
    } else {
      setMessage(`${message} ${text}`);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-end mb-4">
        <h3 className="text-lg font-bold text-gray-800">Suggested Phrases</h3>
        <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
          {currentContext.charAt(0).toUpperCase() + currentContext.slice(1)} Context
        </span>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {displayPhrases.map((phrase) => {
          let displayText = phrase.text;
          if (language !== 'en' && phrase.translations && phrase.translations[language]) {
            displayText = phrase.translations[language] as string;
          }

          return (
            <button
              key={phrase.id}
              onClick={() => handlePhraseSelect(phrase.id, displayText)}
              className="text-left bg-white border border-teal-100 hover:border-teal-400 hover:shadow-md transition-all p-4 rounded-xl flex items-start gap-3 group focus-visible:outline-teal-500 focus-visible:ring-2 focus-visible:ring-teal-500"
            >
              <div className="bg-teal-50 text-teal-600 p-2 rounded-lg group-hover:bg-teal-100 transition-colors shrink-0">
                <MessageSquarePlus className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium text-gray-800 leading-snug">{displayText}</p>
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
