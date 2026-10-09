'use client';

import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { TextToSpeechButton } from './TextToSpeechButton';
import { MonitorPlay, X, Sparkles, Zap, Volume2, CornerDownLeft } from 'lucide-react';
import Link from 'next/link';

// Rich vocabulary lexicon categorized by domain for sub-millisecond predictive completion
const VOCABULARY_CORPUS = [
  // Medical & Clinical
  "pain", "patient", "prescription", "pharmacy", "physician", "pressure", "pills", "position",
  "headache", "heart", "help", "hospital", "heavy", "hurt",
  "chest", "cold", "cough", "cramp", "check", "caregiver", "clean",
  "dizzy", "doctor", "dosage", "difficulty", "drink", "dressing",
  "nausea", "nurse", "needle", "numbness", "need", "neck",
  "breathing", "bed", "blood", "back", "burning", "blanket",
  "stomach", "spine", "severe", "swelling", "sleep", "shoulder",
  "emergency", "examine", "epipen", "explanation",
  "temperature", "throat", "tired", "treatment", "trouble",
  "water", "wound", "wait", "warm", "weak", "wrist",
  "allergy", "appointment", "assistance", "adjust", "anxious", "arm",
  "medication", "medicine", "morning", "movement",
  "oxygen", "operate", "ointment",
  // Academic & Conversational
  "question", "quick", "quiet",
  "repeat", "restroom", "read", "radiating", "report",
  "slide", "slowly", "speak", "schedule", "stop", "symptom",
  "thank", "time", "understand", "urgent", "write", "welcome"
];

export function MessageEditor() {
  const { message, setMessage, dialogueHistory, currentContext, trackPhraseUsage, addDialogueMessage } = useAppContext();

  // Extract past conversational words for contextual predictive ranking
  const pastDialogueWords = useMemo(() => {
    const wordSet = new Set<string>();
    dialogueHistory.slice(-8).forEach(msg => {
      msg.text
        .toLowerCase()
        .replace(/[^a-z\s]/g, '')
        .split(/\s+/)
        .forEach(w => {
          if (w.length > 2) wordSet.add(w);
        });
    });
    return Array.from(wordSet);
  }, [dialogueHistory]);

  // Find the current active typing prefix (the last word being typed)
  const lastWord = useMemo(() => {
    if (!message) return '';
    const match = message.match(/([a-zA-Z]+)$/);
    return match ? match[1].toLowerCase() : '';
  }, [message]);

  // Ultra-fast predictive word suggestions combining active prefix + past conversation history + clinical corpus
  const wordSuggestions = useMemo(() => {
    const results: string[] = [];
    const prefix = lastWord.trim();

    if (prefix.length > 0) {
      // 1. Matches from past conversation context (highest priority)
      pastDialogueWords.forEach(w => {
        if (w.startsWith(prefix) && w !== prefix && !results.includes(w)) {
          results.push(w);
        }
      });

      // 2. Matches from preloaded clinical & general vocabulary corpus
      VOCABULARY_CORPUS.forEach(w => {
        if (w.startsWith(prefix) && w !== prefix && !results.includes(w) && results.length < 8) {
          results.push(w);
        }
      });
    } else {
      // If cursor is at empty space, suggest top next-word continuations based on context
      const contextualDefaults: Record<string, string[]> = {
        doctor: ["pain", "symptoms", "medication", "dizzy", "headache", "chest"],
        nurse: ["assistance", "water", "bed", "help", "blanket", "restroom"],
        pharmacy: ["prescription", "dosage", "pills", "instructions", "medicine"],
        classroom: ["repeat", "question", "slide", "write", "time"],
        emergency: ["help", "breathing", "urgent", "allergy", "danger"],
        general: ["please", "thank", "need", "water", "understand", "wait"]
      };

      const defaults = contextualDefaults[currentContext] || contextualDefaults.general;
      defaults.forEach(w => {
        if (!results.includes(w)) results.push(w);
      });
    }

    return results.slice(0, 6);
  }, [lastWord, pastDialogueWords, currentContext]);

  // Fast word insertion into textarea
  const handleInsertWord = (chosenWord: string) => {
    if (lastWord.length > 0) {
      // Replace the active partial prefix with the chosen completed word
      const updated = message.slice(0, message.length - lastWord.length) + chosenWord + ' ';
      setMessage(updated);
    } else {
      // Append word directly
      setMessage(message ? `${message.trim()} ${chosenWord} ` : `${chosenWord} `);
    }
  };

  const handleSpeakNow = () => {
    if (!message || !message.trim()) return;

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(message.trim()));
    }

    addDialogueMessage({
      sender: 'user',
      senderLabel: 'User (Manual Typed Output)',
      text: message.trim(),
      glosses: message.toUpperCase().split(' ').slice(0, 4),
      confidence: 100
    });
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden flex flex-col mb-6 transition-all duration-300">
      {/* Header bar */}
      <div className="bg-slate-900 text-white px-5 py-3.5 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>
          <h3 className="font-extrabold text-sm tracking-wide">Manual Text Composer</h3>
          <span className="text-[10px] bg-cyan-950 text-cyan-300 border border-cyan-800 px-2 py-0.5 rounded-full font-mono">
            Fast Predictive AI
          </span>
        </div>
        {message && (
          <button 
            onClick={() => setMessage('')}
            className="text-slate-400 hover:text-red-400 transition-colors flex items-center gap-1 text-xs font-semibold"
            aria-label="Clear manual text"
          >
            <X className="w-3.5 h-3.5" />
            <span>Clear</span>
          </button>
        )}
      </div>

      {/* Real-time Sub-millisecond AI Word Prediction Suggestion Bar */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 p-2.5 border-b border-slate-800 flex items-center gap-2 overflow-x-auto hide-scrollbar">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1 pl-1 shrink-0">
          <Zap className="w-3 h-3 text-cyan-400 animate-bounce" />
          <span>AI Predict:</span>
        </span>

        <div className="flex items-center gap-1.5 flex-1">
          {wordSuggestions.map((word, idx) => (
            <button
              key={word + idx}
              type="button"
              onClick={() => handleInsertWord(word)}
              className="text-xs bg-slate-800/90 hover:bg-cyan-500 hover:text-slate-950 text-cyan-200 border border-cyan-900/60 hover:border-cyan-400 px-3 py-1.5 rounded-xl font-semibold transition-all duration-150 shrink-0 shadow-2xs hover:shadow-cyan-500/20 active:scale-95 flex items-center gap-1"
            >
              <span>{word}</span>
              <CornerDownLeft className="w-2.5 h-2.5 opacity-60" />
            </button>
          ))}
        </div>
      </div>
      
      {/* Large Comfortable Manual Typing Area */}
      <div className="p-5 flex-1 bg-white">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Start typing your words... AI will predict and suggest completions in real-time."
          className="w-full h-40 md:h-48 resize-none border-0 focus:ring-0 text-2xl md:text-3xl font-medium text-slate-900 placeholder-slate-300 p-0 bg-transparent leading-relaxed tracking-tight focus:outline-none"
          aria-label="Manual message composition area"
        />
      </div>

      {/* Footer action bar */}
      <div className="bg-slate-50 p-4 flex flex-col sm:flex-row justify-between items-center gap-3 border-t border-slate-200/80">
        <div className="w-full sm:w-auto flex-1">
          {message ? (
            <p className="text-xs text-slate-600 font-medium flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse"></span>
              <span>{message.trim().split(/\s+/).length} words ready for speech output</span>
            </p>
          ) : (
            <p className="text-xs text-slate-400">
              Type letters or tap predicted AI chips above to compose swiftly.
            </p>
          )}
        </div>
        
        <div className="flex w-full sm:w-auto gap-2">
          <Link 
            href="/professional"
            className="flex-1 sm:flex-none px-4 py-2.5 bg-white border border-slate-300 hover:border-teal-400 text-slate-700 hover:text-teal-800 rounded-xl flex items-center justify-center gap-1.5 font-bold text-xs transition-colors focus-visible:outline-teal-500 shadow-2xs"
          >
            <MonitorPlay className="w-4 h-4 text-teal-600" />
            <span>Show Clinician</span>
          </Link>

          <button
            onClick={handleSpeakNow}
            disabled={!message.trim()}
            className="flex-1 sm:flex-none px-5 py-2.5 bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-700 hover:to-cyan-700 disabled:opacity-40 text-white rounded-xl flex items-center justify-center gap-2 font-bold text-xs shadow-md transition-all active:scale-95"
          >
            <Volume2 className="w-4 h-4" />
            <span>Speak Out Loud</span>
          </button>
        </div>
      </div>
    </div>
  );
}
