'use client';

import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Sparkles, TrendingUp, Volume2, Clock, Zap, RefreshCw } from 'lucide-react';
import { phrases } from '../data/phrases';

export function AdaptivePhraseEngine() {
  const { 
    currentContext, 
    usageInteractions, 
    trackPhraseUsage, 
    setMessage, 
    addDialogueMessage,
    resetUsageMetrics,
    largeAccessibilityMode
  } = useAppContext();

  const [currentTime, setCurrentTime] = React.useState<number | null>(null);

  React.useEffect(() => {
    setCurrentTime(Date.now());
  }, [usageInteractions]);

  // Dynamic Frequency-Recency Weighting Algorithm:
  // Score = FrequencyCount * 2.0 + RecencyFactor
  const rankedPhrases = React.useMemo(() => {
    const now = currentTime ?? 0;
    const interactionList = Object.values(usageInteractions);

    const scoredList = interactionList.map((item) => {
      const minutesAgo = Math.max(0, (now - item.lastUsedTimestamp) / (1000 * 60));
      const recencyBonus = Math.max(0, 8 * Math.exp(-minutesAgo / 45));
      const contextBonus = item.context === currentContext ? 4 : 0;
      const aiBonus = item.isAiGenerated ? 12 : 0; // AI generated phrases get elevated immediately
      
      const totalScore = (item.count * 2.0) + recencyBonus + contextBonus + aiBonus;

      return {
        text: item.phraseText,
        count: item.count,
        minutesAgo: Math.round(minutesAgo),
        glosses: item.glosses,
        score: totalScore,
        isContextMatch: item.context === currentContext,
        isAiGenerated: item.isAiGenerated
      };
    });

    if (scoredList.length < 5) {
      phrases
        .filter(p => p.context === currentContext || p.context === 'all')
        .forEach(p => {
          if (!scoredList.some(s => s.text === p.text)) {
            scoredList.push({
              text: p.text,
              count: p.frequency || 3,
              minutesAgo: 60,
              glosses: p.glosses,
              score: (p.frequency || 3) + (p.context === currentContext ? 2 : 0),
              isContextMatch: p.context === currentContext,
              isAiGenerated: false
            });
          }
        });
    }

    return scoredList
      .sort((a, b) => b.score - a.score)
      .slice(0, 6);
  }, [usageInteractions, currentContext]);

  const handleSelectPhrase = (phraseText: string, glosses?: string[]) => {
    setMessage(phraseText);
    trackPhraseUsage(phraseText, currentContext, glosses);

    addDialogueMessage({
      sender: 'user',
      senderLabel: 'User (Priority Adaptive Phrase)',
      text: phraseText,
      glosses: glosses || ['QUICK', 'SELECT'],
      confidence: 100
    });

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(phraseText);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <section 
      aria-label="Frequently Used By You"
      className={`border rounded-2xl p-4 md:p-5 mb-5 shadow-xs transition-all duration-300 ${
        largeAccessibilityMode 
          ? 'bg-gradient-to-r from-teal-100 via-cyan-100 to-emerald-100 border-teal-400 p-6'
          : 'bg-gradient-to-r from-teal-50 via-emerald-50/70 to-cyan-50/60 border-teal-200/80'
      }`}
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 bg-teal-600 text-white rounded-lg shadow-2xs">
            <Zap className="w-4 h-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-xs md:text-sm font-extrabold text-teal-950 uppercase tracking-wider flex items-center gap-2">
              <span>Frequently Used By You</span>
              <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-100/90 border border-emerald-300 px-2 py-0.5 rounded-full normal-case">
                Zero Menu Fatigue
              </span>
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-teal-800 font-medium hidden sm:inline">
            Ranked by frequency & recency
          </span>
          <button
            onClick={resetUsageMetrics}
            title="Reset telemetry baseline"
            className="text-[10px] text-slate-500 hover:text-teal-800 transition-colors flex items-center gap-1 bg-white/80 px-2.5 py-1 rounded-md border border-slate-200 shadow-2xs"
          >
            <RefreshCw className="w-2.5 h-2.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Dynamic Animated Chips Grid (Expands in large accessibility mode) */}
      <div className="flex flex-col gap-2.5" role="list">
        {rankedPhrases.map((phrase, idx) => {
          const isAiGen = phrase.isAiGenerated;

          return (
            <button
              key={phrase.text}
              onClick={() => handleSelectPhrase(phrase.text, phrase.glosses)}
              aria-label={`Priority option #${idx + 1}: ${phrase.text}. Tap to speak.`}
              className={`group transition-all duration-300 transform hover:-translate-y-0.5 shadow-2xs hover:shadow-md flex items-center justify-between gap-2.5 font-semibold focus-visible:outline-emerald-600 active:scale-98 w-full text-left ${
                largeAccessibilityMode
                  ? 'min-h-[58px] px-5 py-3 rounded-2xl text-base'
                  : 'min-h-[46px] px-3.5 py-2.5 rounded-xl text-xs md:text-sm'
              } ${
                isAiGen
                  ? 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white border-2 border-emerald-400 ring-2 ring-emerald-300 shadow-sm'
                  : 'bg-white hover:bg-emerald-700 text-slate-800 hover:text-white border border-emerald-200/80 hover:border-emerald-700'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0 flex-1">
                <span className={`w-5 h-5 rounded-full text-[10px] font-extrabold flex items-center justify-center shrink-0 ${
                  isAiGen ? 'bg-white text-emerald-800' : 'bg-emerald-100 text-emerald-800 group-hover:bg-white group-hover:text-emerald-800'
                }`}>
                  #{idx + 1}
                </span>

                <span className="truncate tracking-tight flex-1">
                  {phrase.text}
                </span>

                {isAiGen && (
                  <span className="text-[9px] bg-white text-emerald-800 font-extrabold px-1.5 py-0.5 rounded uppercase tracking-wider font-mono shrink-0">
                    AI
                  </span>
                )}
              </div>

              <Volume2 className="w-3.5 h-3.5 opacity-50 group-hover:opacity-100 shrink-0 transition-opacity" />
            </button>
          );
        })}
      </div>
    </section>
  );
}
