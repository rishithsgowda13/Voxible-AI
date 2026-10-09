'use client';

import React, { useMemo } from 'react';
import { useAppContext } from '../context/AppContext';
import { X, Zap, Volume2, CornerDownLeft } from 'lucide-react';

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
  const { 
    message, 
    setMessage, 
    dialogueHistory, 
    currentContext, 
    trackPhraseUsage, 
    addDialogueMessage,
    playSynthesizedSpeech,
    liveAmbientTranscript,
    language
  } = useAppContext();

  // 1. Get the most recent conversation utterances (what people or user just said)
  const recentPartnerUtterances = useMemo(() => {
    return dialogueHistory
      .slice(-6)
      .map(m => m.text.toLowerCase());
  }, [dialogueHistory]);

  // 2. Identify the active typing state
  // Check if user is typing a word prefix, or just ended a word with space
  const endsWithSpace = useMemo(() => {
    return message.length > 0 && /\s$/.test(message);
  }, [message]);

  const wordsInMessage = useMemo(() => {
    return message.trim().toLowerCase().split(/\s+/).filter(Boolean);
  }, [message]);

  const lastTypedWord = useMemo(() => {
    if (wordsInMessage.length === 0) return '';
    return wordsInMessage[wordsInMessage.length - 1];
  }, [wordsInMessage]);

  const currentPrefix = useMemo(() => {
    if (!message || endsWithSpace) return '';
    const match = message.match(/([a-zA-Z0-9]+)$/);
    return match ? match[1].toLowerCase() : '';
  }, [message, endsWithSpace]);

  // 3. Dynamic Multi-Source Prediction Engine
  const wordSuggestions = useMemo(() => {
    const suggestions: string[] = [];
    const seen = new Set<string>();

    const addSuggestion = (w: string) => {
      const clean = w.toLowerCase().replace(/[^a-z]/g, '');
      if (clean && clean.length > 1 && !seen.has(clean)) {
        seen.add(clean);
        suggestions.push(clean);
      }
    };

    // CASE A: User is typing a prefix (e.g., "p", "wa", "hel")
    if (currentPrefix.length > 0) {
      // 1. Prioritize words appearing in recent conversation that start with this prefix
      recentPartnerUtterances.forEach(utterance => {
        utterance.split(/\s+/).forEach(word => {
          const clean = word.replace(/[^a-z]/g, '');
          if (clean.startsWith(currentPrefix) && clean !== currentPrefix) {
            addSuggestion(clean);
          }
        });
      });

      // 2. Check live ambient transcript if someone is speaking right now
      if (liveAmbientTranscript) {
        liveAmbientTranscript.toLowerCase().split(/\s+/).forEach(word => {
          const clean = word.replace(/[^a-z]/g, '');
          if (clean.startsWith(currentPrefix) && clean !== currentPrefix) {
            addSuggestion(clean);
          }
        });
      }

      // 3. Clinical & general vocabulary lexicon matches
      VOCABULARY_CORPUS.forEach(word => {
        if (word.startsWith(currentPrefix) && word !== currentPrefix) {
          addSuggestion(word);
        }
      });
    } 
    // CASE B: User just typed a word and pressed space (N-Gram Next-Word Prediction)
    else if (lastTypedWord.length > 0) {
      // Contextual bi-gram predictions for common clinical & conversational transitions
      const nextWordMap: Record<string, string[]> = {
        "i": ["need", "am", "feel", "have", "want", "cannot"],
        "need": ["help", "water", "assistance", "medicine", "doctor", "restroom"],
        "am": ["in", "feeling", "experiencing", "okay", "tired", "cold"],
        "in": ["pain", "trouble", "room", "bed", "need"],
        "feel": ["dizzy", "sick", "better", "pain", "nauseous", "cold"],
        "have": ["pain", "headache", "appointment", "prescription", "question"],
        "please": ["help", "repeat", "give", "call", "wait", "explain"],
        "could": ["you", "the", "we", "someone", "doctor"],
        "you": ["repeat", "please", "help", "explain", "call", "give"],
        "my": ["head", "arm", "chest", "stomach", "leg", "medication", "back"],
        "the": ["doctor", "nurse", "medicine", "slide", "prescription", "pain"],
        "thank": ["you", "very", "doctor", "nurse"],
        "yes": ["please", "i", "that", "thank", "definitely"],
        "no": ["thank", "i", "not", "pain", "never"]
      };

      const predictedNext = nextWordMap[lastTypedWord];
      if (predictedNext) {
        predictedNext.forEach(addSuggestion);
      }

      // Pull conversational keywords directly from what the other person just asked
      recentPartnerUtterances.forEach(utterance => {
        utterance.split(/\s+/).forEach(word => {
          const clean = word.replace(/[^a-z]/g, '');
          if (clean.length > 2 && clean !== lastTypedWord) {
            addSuggestion(clean);
          }
        });
      });
    } 
    // CASE C: Text composer is completely empty -> Suggest intelligent starting words based on what was heard
    else {
      // Look at the latest speaker message to suggest reactive openings
      const latestSpoken = recentPartnerUtterances[recentPartnerUtterances.length - 1] || '';

      if (latestSpoken.includes('pain') || latestSpoken.includes('hurt')) {
        ["yes", "my", "severe", "mild", "need", "medicine"].forEach(addSuggestion);
      } else if (latestSpoken.includes('water') || latestSpoken.includes('drink')) {
        ["yes", "please", "water", "thirsty", "cold", "sip"].forEach(addSuggestion);
      } else if (latestSpoken.includes('how') || latestSpoken.includes('feeling')) {
        ["i", "feeling", "better", "tired", "dizzy", "okay"].forEach(addSuggestion);
      } else if (latestSpoken.includes('repeat') || latestSpoken.includes('hear')) {
        ["could", "please", "repeat", "slower", "understand", "again"].forEach(addSuggestion);
      } else {
        // Conversation defaults per language
        const multilingualDefaults: Record<string, string[]> = {
          hi: ["हाँ", "नमस्ते", "दर्द", "मदद", "धन्यवाद", "पानी", "डॉक्टर"],
          kn: ["ಹೌದು", "ನಮಸ್ಕಾರ", "ನೋವು", "ಸಹಾಯ", "ಧನ್ಯವಾದಗಳು", "ನೀರು", "ವೈದ್ಯರು"],
          te: ["అవును", "నమస్కారం", "నెప్పి", "సహాయం", "ధన్యవాదాలు", "నీరు", "వైద్యుడు"],
          es: ["sí", "hola", "dolor", "ayuda", "gracias", "agua", "médico"],
          en: ["please", "thank", "need", "water", "understand", "wait"]
        };

        if (language !== 'en' && multilingualDefaults[language]) {
          multilingualDefaults[language].forEach(w => suggestions.push(w));
        } else {
          const contextualDefaults: Record<string, string[]> = {
            doctor: ["pain", "symptoms", "medication", "dizzy", "headache", "chest"],
            nurse: ["assistance", "water", "bed", "help", "blanket", "restroom"],
            pharmacy: ["prescription", "dosage", "pills", "instructions", "medicine"],
            classroom: ["repeat", "question", "slide", "write", "time"],
            emergency: ["help", "breathing", "urgent", "allergy", "danger"],
            general: ["please", "thank", "need", "water", "understand", "wait"]
          };
          const defaults = contextualDefaults[currentContext] || contextualDefaults.general;
          defaults.forEach(addSuggestion);
        }
      }
    }

    return suggestions.slice(0, 7);
  }, [currentPrefix, lastTypedWord, recentPartnerUtterances, liveAmbientTranscript, currentContext, language]);

  // Fast word insertion into textarea
  const handleInsertWord = (chosenWord: string) => {
    if (currentPrefix.length > 0) {
      // Replace the active partial prefix with the chosen completed word
      const updated = message.slice(0, message.length - currentPrefix.length) + chosenWord + ' ';
      setMessage(updated);
    } else {
      // Append word directly with space
      setMessage(message ? `${message.trim()} ${chosenWord} ` : `${chosenWord} `);
    }
  };

  const handleSpeakNow = () => {
    if (!message || !message.trim()) return;
    const cleanText = message.trim();

    // Use AppContext's playSynthesizedSpeech which prevents microphone self-echo
    playSynthesizedSpeech(cleanText);

    addDialogueMessage({
      sender: 'user',
      senderLabel: 'User (Manual Typed Output)',
      text: cleanText,
      glosses: cleanText.toUpperCase().split(' ').slice(0, 4),
      confidence: 100
    });
  };

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-emerald-200/90 overflow-hidden flex flex-col h-full transition-all duration-300">
      {/* Header bar - Emerald Green Theme with Top Speaker / Enter Button */}
      <div className="bg-emerald-700 text-white px-4 sm:px-5 py-3 flex justify-between items-center shadow-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-300 animate-pulse"></span>
          <h3 className="font-extrabold text-sm tracking-wide text-white">Manual Text Composer</h3>
          <span className="text-[10px] bg-emerald-800 text-emerald-100 border border-emerald-600 px-2 py-0.5 rounded-full font-semibold hidden sm:inline">
            Fast Predictive AI
          </span>
        </div>

        {/* Top Speaker / Enter & Action Controls */}
        <div className="flex items-center gap-2">
          {message && (
            <button 
              onClick={() => setMessage('')}
              className="text-emerald-200 hover:text-white hover:bg-emerald-800/80 px-2 py-1 rounded-lg transition-colors flex items-center gap-1 text-xs font-semibold"
              aria-label="Clear manual text"
            >
              <X className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Clear</span>
            </button>
          )}

          {/* Primary Top Speak / Enter Button */}
          <button
            onClick={handleSpeakNow}
            disabled={!message.trim()}
            title="Speak out loud (Enter)"
            className="px-4 py-1.5 bg-white hover:bg-emerald-50 text-emerald-900 disabled:opacity-40 rounded-xl flex items-center justify-center gap-1.5 font-black text-xs shadow-sm transition-all active:scale-95"
          >
            <Volume2 className="w-4 h-4 text-emerald-700" />
            <span>Speak / Enter</span>
          </button>
        </div>
      </div>

      {/* Real-time Sub-millisecond AI Word Prediction Suggestion Bar */}
      <div className="bg-emerald-50/90 p-2.5 border-b border-emerald-100 flex items-center gap-2 overflow-x-auto hide-scrollbar">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1 pl-1 shrink-0">
          <Zap className="w-3.5 h-3.5 text-emerald-600" />
          <span>AI PREDICT:</span>
        </span>

        <div className="flex items-center gap-1.5 flex-1">
          {wordSuggestions.map((word, idx) => (
            <button
              key={word + idx}
              type="button"
              onClick={() => handleInsertWord(word)}
              className="text-xs bg-white hover:bg-emerald-700 hover:text-white text-emerald-900 border border-emerald-200 hover:border-emerald-700 px-3 py-1.5 rounded-xl font-semibold transition-all duration-150 shrink-0 shadow-2xs hover:shadow-emerald-700/20 active:scale-95 flex items-center gap-1"
            >
              <span>{word}</span>
              <CornerDownLeft className="w-2.5 h-2.5 opacity-50" />
            </button>
          ))}
        </div>
      </div>
      
      {/* Large Comfortable Manual Typing Area - Elongated */}
      <div className="p-5 flex-1 bg-white">
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault();
              handleSpeakNow();
            }
          }}
          placeholder="Start typing your words (Press Enter to Speak)... AI predicts completions in real-time."
          className="w-full h-60 md:h-72 resize-none border-0 focus:ring-0 text-2xl md:text-3xl font-medium text-slate-900 placeholder-slate-300 p-0 bg-transparent leading-relaxed tracking-tight focus:outline-none"
          aria-label="Manual message composition area"
        />
      </div>

      {/* Footer status bar */}
      <div className="bg-emerald-50/40 px-5 py-3 flex justify-between items-center border-t border-emerald-100 text-xs">
        {message ? (
          <p className="text-emerald-800 font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-600 inline-block animate-pulse"></span>
            <span>{message.trim().split(/\s+/).length} words ready</span>
            <span className="text-slate-400 font-normal">· Tap button above or press Enter to speak</span>
          </p>
        ) : (
          <p className="text-slate-400">
            Type words or tap AI prediction chips above.
          </p>
        )}
      </div>
    </div>
  );
}
