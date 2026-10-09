'use client';

import React, { useMemo } from 'react';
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
    resetUsageMetrics 
  } = useAppContext();

  // Dynamic Frequency-Recency Weighting Algorithm:
  // Score = FrequencyCount * 2.0 + RecencyFactor
  // RecencyFactor decays over time (max +5 if used within last 10 mins)
  const rankedPhrases = useMemo(() => {
    const now = Date.now();
    const interactionList = Object.values(usageInteractions);

    // Score all user recorded interactions
    const scoredList = interactionList.map((item) => {
      const minutesAgo = Math.max(0, (now - item.lastUsedTimestamp) / (1000 * 60));
      
      // Exponential recency decay bonus (up to +6 bonus points for immediate recency)
      const recencyBonus = Math.max(0, 6 * Math.exp(-minutesAgo / 45));
      
      // Context affinity bonus (+3 if phrase matches current institutional context)
      const contextBonus = item.context === currentContext ? 3.5 : 0;
      
      const totalScore = (item.count * 2.0) + recencyBonus + contextBonus;

      return {
        text: item.phraseText,
        count: item.count,
        minutesAgo: Math.round(minutesAgo),
        glosses: item.glosses,
        score: totalScore,
        isContextMatch: item.context === currentContext
      };
    });

    // If recorded list is small, blend in catalog phrases matching the active context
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
              isContextMatch: p.context === currentContext
            });
          }
        });
    }

    // Sort descending by score and pick top 5
    return scoredList
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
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

    // Native Speech Synthesis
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
      className="bg-gradient-to-r from-teal-50 via-emerald-50/70 to-cyan-50/60 border border-teal-200/80 rounded-2xl p-4 md:p-4.5 mb-5 shadow-xs transition-all"
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 bg-teal-600 text-white rounded-lg shadow-2xs">
            <Zap className="w-3.5 h-3.5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="text-xs md:text-sm font-extrabold text-teal-950 uppercase tracking-wider flex items-center gap-1.5">
              <span>Frequently Used By You</span>
              <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-100/90 border border-emerald-200 px-2 py-0.5 rounded-full normal-case">
                Zero Menu Fatigue
              </span>
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] text-teal-700 font-medium hidden sm:inline">
            Ranked by frequency & recency
          </span>
          <button
            onClick={resetUsageMetrics}
            title="Reset telemetry baseline"
            className="text-[10px] text-slate-400 hover:text-teal-700 transition-colors flex items-center gap-1 bg-white/70 px-2 py-1 rounded-md border border-slate-200"
          >
            <RefreshCw className="w-2.5 h-2.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Dynamic Animated Chips Grid (WCAG AAA touch targets >= 48px) */}
      <div className="flex flex-wrap gap-2.5" role="list">
        {rankedPhrases.map((phrase, idx) => (
          <button
            key={phrase.text}
            onClick={() => handleSelectPhrase(phrase.text, phrase.glosses)}
            aria-label={`Priority option #${idx + 1}: ${phrase.text}. Used ${phrase.count} times. Tap to speak.`}
            className="group min-h-[48px] px-3.5 py-2 rounded-xl bg-white hover:bg-teal-700 text-slate-800 hover:text-white border border-teal-200/90 hover:border-teal-700 transition-all duration-300 transform hover:-translate-y-0.5 shadow-2xs hover:shadow-md flex items-center gap-2.5 text-xs md:text-sm font-medium focus-visible:outline-teal-500 focus-visible:ring-2 focus-visible:ring-teal-400 active:scale-98"
          >
            {/* Rank badge */}
            <span className="w-5 h-5 rounded-full bg-teal-100 text-teal-800 text-[10px] font-extrabold flex items-center justify-center group-hover:bg-white group-hover:text-teal-800 shrink-0 transition-colors">
              #{idx + 1}
            </span>

            {/* Expression text */}
            <span className="text-left font-semibold tracking-tight">
              {phrase.text}
            </span>

            {/* Micro-telemetry metadata tag */}
            <span className="text-[10px] opacity-60 font-mono group-hover:opacity-90 transition-opacity bg-slate-50 group-hover:bg-teal-800/80 px-1.5 py-0.5 rounded shrink-0">
              {phrase.count}×
            </span>

            <Volume2 className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 shrink-0 transition-opacity" />
          </button>
        ))}
      </div>
    </section>
  );
}
