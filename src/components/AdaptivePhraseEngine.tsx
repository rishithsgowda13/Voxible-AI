'use client';

import React from 'react';
import { useAppContext } from '../context/AppContext';
import { phrases } from '../data/phrases';
import { TrendingUp, Sparkles, Volume2 } from 'lucide-react';

export function AdaptivePhraseEngine() {
  const { currentContext, setMessage, message, addDialogueMessage } = useAppContext();

  // Sort phrases by frequency
  const relevantPhrases = phrases
    .filter(p => p.context === currentContext || p.context === 'all' || currentContext === 'general')
    .sort((a, b) => (b.frequency || 0) - (a.frequency || 0))
    .slice(0, 5);

  const handleSelect = (text: string, glosses?: string[]) => {
    setMessage(prev => (prev ? `${prev} ${text}` : text));
    
    // Vocalize
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    }

    addDialogueMessage({
      sender: 'user',
      senderLabel: 'User (Adaptive Phrase)',
      text,
      glosses: glosses || ['QUICK', 'SELECT'],
      confidence: 100
    });
  };

  return (
    <div className="bg-gradient-to-r from-teal-50 to-emerald-50/60 border border-teal-100 rounded-2xl p-4 mb-5">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-1.5 text-xs font-bold text-teal-800 uppercase tracking-wider">
          <TrendingUp className="w-3.5 h-3.5 text-teal-600" />
          <span>Self-Adapting Priority Ranking</span>
        </div>
        <span className="text-[11px] text-teal-700 bg-white px-2 py-0.5 rounded-full border border-teal-200">
          Ranked by usage & context
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {relevantPhrases.map((phrase, idx) => (
          <button
            key={phrase.id}
            onClick={() => handleSelect(phrase.text, phrase.glosses)}
            className="group text-xs bg-white hover:bg-teal-600 text-slate-700 hover:text-white border border-teal-200/80 hover:border-teal-600 px-3 py-2 rounded-xl transition-all shadow-2xs hover:shadow-xs flex items-center gap-2"
          >
            <span className="w-4 h-4 rounded-full bg-teal-100 text-teal-800 text-[10px] font-bold flex items-center justify-center group-hover:bg-white group-hover:text-teal-700">
              #{idx + 1}
            </span>
            <span className="font-medium">{phrase.text}</span>
            <Volume2 className="w-3 h-3 opacity-40 group-hover:opacity-100 shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}
