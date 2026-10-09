'use client';

import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Volume2, Send, AlertTriangle, Sparkles, RefreshCw, Layers } from 'lucide-react';

export function BidirectionalHub() {
  const { 
    dialogueHistory, 
    addDialogueMessage, 
    clearDialogueHistory,
    confidence, 
    setConfidence,
    triggerFailureRecovery,
    setTriggerFailureRecovery 
  } = useAppContext();

  const [partnerInput, setPartnerInput] = useState('');
  const [userInput, setUserInput] = useState('');
  const [isSimulatingPartner, setIsSimulatingPartner] = useState(false);

  // Quick fallback chips
  const fallbackChips = [
    "Could you please repeat that slowly?",
    "Let me type this message instead.",
    "Please check my AAC phrase board.",
    "I didn't catch that due to background noise."
  ];

  const handleSpeak = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  const handleSendUserMessage = (textToSend?: string) => {
    const text = textToSend || userInput;
    if (!text.trim()) return;

    // Generate sign glosses
    const stopwords = new Set(['is', 'are', 'am', 'the', 'a', 'an', 'to', 'of', 'for', 'in', 'on', 'at', 'by']);
    const glosses = text
      .toUpperCase()
      .replace(/[^\w\s]/gi, '')
      .split(/\s+/)
      .filter(w => !stopwords.has(w.toLowerCase()) && w.length > 0)
      .slice(0, 5);

    addDialogueMessage({
      sender: 'user',
      senderLabel: 'User (Synthesized Voice)',
      text: text.trim(),
      glosses,
      confidence: 100
    });

    handleSpeak(text.trim());
    setUserInput('');
    setTriggerFailureRecovery(false);
  };

  const handleSimulatePartnerSpeech = (sampleText?: string) => {
    setIsSimulatingPartner(true);
    const speechSamples = [
      { text: "Can you confirm if the medication helped relieve your headache?", conf: 96 },
      { text: "The doctor will be in to examine your vitals shortly.", conf: 94 },
      { text: "Do you experience any numbness in your fingers?", conf: 92 },
      { text: "Can you verify your current residential zip code?", conf: 52 } // Triggers failure recovery!
    ];

    const chosen = sampleText 
      ? { text: sampleText, conf: 95 }
      : speechSamples[Math.floor(Math.random() * speechSamples.length)];

    setTimeout(() => {
      setIsSimulatingPartner(false);
      setConfidence(chosen.conf);

      if (chosen.conf < 75) {
        setTriggerFailureRecovery(true);
      } else {
        setTriggerFailureRecovery(false);
      }

      const stopwords = new Set(['is', 'are', 'am', 'the', 'a', 'an', 'to', 'of', 'for', 'in', 'on', 'at', 'by']);
      const glosses = chosen.text
        .toUpperCase()
        .replace(/[^\w\s]/gi, '')
        .split(/\s+/)
        .filter(w => !stopwords.has(w.toLowerCase()) && w.length > 0)
        .slice(0, 5);

      addDialogueMessage({
        sender: 'partner',
        senderLabel: 'Spoken Speech (Cloud Transcribed)',
        text: chosen.text,
        glosses,
        confidence: chosen.conf
      });
    }, 1200);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-teal-100 flex flex-col overflow-hidden mb-6">
      {/* Stream Header */}
      <div className="bg-slate-900 text-white px-5 py-3.5 flex justify-between items-center">
        <div className="flex items-center gap-2.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span className="font-semibold text-sm tracking-wide">Live Bidirectional Stream</span>
          <span className="text-xs bg-slate-800 text-slate-300 px-2.5 py-0.5 rounded-full border border-slate-700">
            Cloud Whisper & ASL Gloss
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400">Confidence:</span>
          <span className={`text-xs font-bold px-2 py-0.5 rounded ${confidence >= 75 ? 'bg-emerald-950 text-emerald-400 border border-emerald-800' : 'bg-red-950 text-red-400 border border-red-800'}`}>
            {confidence}%
          </span>
          <button 
            onClick={clearDialogueHistory}
            className="text-xs text-slate-400 hover:text-white transition-colors ml-2"
          >
            Clear
          </button>
        </div>
      </div>

      {/* Messages Canvas */}
      <div className="p-4 md:p-6 flex flex-col gap-4 max-h-[380px] overflow-y-auto bg-slate-50/60">
        {dialogueHistory.map((item) => (
          <div 
            key={item.id} 
            className={`flex flex-col max-w-[85%] ${item.sender === 'user' ? 'self-end items-end' : 'self-start items-start'}`}
          >
            <div className="text-[11px] font-semibold text-slate-400 mb-1 flex items-center gap-1.5">
              <span>{item.senderLabel}</span>
              <span>•</span>
              <span>{item.timestamp}</span>
            </div>
            
            <div className={`p-4 rounded-2xl text-sm md:text-base leading-relaxed shadow-sm ${
              item.sender === 'user'
                ? 'bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-br-xs'
                : 'bg-white text-slate-800 border border-slate-200 rounded-bl-xs'
            }`}>
              <p>{item.text}</p>
              
              {/* Visual Sign Gloss Cues */}
              {item.glosses && item.glosses.length > 0 && (
                <div className="mt-2.5 pt-2 border-t border-black/10 flex flex-wrap gap-1">
                  <span className="text-[10px] uppercase font-bold tracking-wider opacity-60 mr-1 self-center">Sign:</span>
                  {item.glosses.map((gloss, idx) => (
                    <span 
                      key={idx}
                      className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                        item.sender === 'user'
                          ? 'bg-white/20 text-teal-50'
                          : 'bg-slate-100 text-slate-700 border border-slate-300'
                      }`}
                    >
                      [{gloss}]
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {isSimulatingPartner && (
          <div className="self-start bg-white p-3 rounded-2xl border border-teal-200 text-teal-700 text-xs flex items-center gap-2">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            <span>Transcribing incoming partner speech stream...</span>
          </div>
        )}
      </div>

      {/* Failure Recovery Prompt (shown when confidence < 75%) */}
      {triggerFailureRecovery && (
        <div className="bg-amber-50 border-y border-amber-200 p-3.5 flex flex-col gap-2">
          <div className="flex items-center gap-2 text-amber-800 text-xs font-semibold">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Acoustic / Gesture confidence dropped to {confidence}%. Instant Fallback Activated:</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {fallbackChips.map((phrase, i) => (
              <button
                key={i}
                onClick={() => handleSendUserMessage(phrase)}
                className="text-xs bg-white hover:bg-amber-100 border border-amber-300 text-amber-900 px-3 py-1.5 rounded-full transition-colors"
              >
                "{phrase}"
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Controls & Simulators */}
      <div className="p-3 bg-white border-t border-slate-100 flex flex-col sm:flex-row gap-2">
        <button
          onClick={() => handleSimulatePartnerSpeech()}
          disabled={isSimulatingPartner}
          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 transition-colors disabled:opacity-50"
        >
          <Sparkles className="w-3.5 h-3.5 text-teal-600" />
          <span>Simulate Partner Speech</span>
        </button>

        <div className="flex-1 flex gap-2">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendUserMessage()}
            placeholder="Type your response to speak out loud..."
            className="flex-1 px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-teal-500"
          />
          <button
            onClick={() => handleSendUserMessage()}
            className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold flex items-center gap-1 transition-transform active:scale-95 shadow-sm"
          >
            <span>Send & Speak</span>
            <Volume2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
