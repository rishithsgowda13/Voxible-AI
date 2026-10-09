'use client';

import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Camera, Sparkles, CheckCircle2, Play, RefreshCw } from 'lucide-react';

const gestureSamples = [
  { sign: 'THANK YOU', text: 'Thank you very much.', confidence: 96 },
  { sign: 'I NEED HELP', text: 'I need assistance right now.', confidence: 94 },
  { sign: 'YES / AGREE', text: 'Yes, that is correct.', confidence: 98 },
  { sign: 'WATER PLEASE', text: 'May I please have some water?', confidence: 91 },
  { sign: 'IN PAIN', text: 'I am experiencing sharp pain.', confidence: 93 }
];

export function GestureVisionPanel() {
  const { addDialogueMessage, setMessage } = useAppContext();
  const [isActive, setIsActive] = useState(false);
  const [detectedSign, setDetectedSign] = useState<string | null>(null);

  const handleSimulateGesture = (item: typeof gestureSamples[0]) => {
    setDetectedSign(item.sign);
    
    setTimeout(() => {
      setMessage(item.text);
      addDialogueMessage({
        sender: 'user',
        senderLabel: 'User (MediaPipe Gesture Match)',
        text: item.text,
        glosses: [item.sign],
        confidence: item.confidence
      });

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(new SpeechSynthesisUtterance(item.text));
      }
    }, 600);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-teal-100 p-6 mb-6 flex flex-col gap-5">
      <div className="flex justify-between items-center border-b border-slate-100 pb-3">
        <div>
          <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
            <Camera className="w-5 h-5 text-purple-600" />
            Computer Vision Gesture Matching
          </h3>
          <p className="text-xs text-slate-500">MediaPipe hand landmark tracking for sign language to speech</p>
        </div>
        <span className="text-xs bg-purple-50 text-purple-700 border border-purple-200 px-2.5 py-1 rounded-full font-semibold">
          Web Camera Landmark Engine
        </span>
      </div>

      {/* Simulated camera viewfinder */}
      <div className="relative w-full h-48 bg-slate-900 rounded-2xl overflow-hidden flex items-center justify-center border border-slate-800">
        <div className="absolute inset-0 bg-radial from-purple-900/40 via-transparent to-slate-950/80 pointer-events-none"></div>
        
        {/* Landmark dots simulation */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          <div className="absolute w-3 h-3 bg-cyan-400 rounded-full animate-ping opacity-75"></div>
          <div className="w-20 h-20 border-2 border-dashed border-cyan-400/60 rounded-full flex items-center justify-center text-cyan-300 text-xs font-mono">
            Tracking
          </div>
          <div className="absolute top-2 left-6 w-2 h-2 bg-emerald-400 rounded-full"></div>
          <div className="absolute top-4 right-6 w-2 h-2 bg-emerald-400 rounded-full"></div>
          <div className="absolute bottom-6 left-8 w-2 h-2 bg-emerald-400 rounded-full"></div>
        </div>

        <div className="absolute bottom-3 left-4 right-4 flex justify-between items-center text-xs text-white/90 bg-black/60 backdrop-blur-xs px-3 py-1.5 rounded-lg">
          <span>Active Gesture: <strong className="text-cyan-400">{detectedSign || 'Scanning hands...'}</strong></span>
          <span className="text-emerald-400 font-bold">Latency: 32ms</span>
        </div>
      </div>

      <div>
        <span className="text-xs font-semibold text-slate-700 block mb-2">Simulate Sign Landmark Detection:</span>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {gestureSamples.map((sample) => (
            <button
              key={sample.sign}
              onClick={() => handleSimulateGesture(sample)}
              className="text-xs p-3 bg-purple-50/50 hover:bg-purple-100/70 border border-purple-200 text-purple-900 rounded-xl text-left flex items-center justify-between transition-colors"
            >
              <div>
                <strong className="block font-mono text-[11px] text-purple-700">[{sample.sign}]</strong>
                <span className="text-slate-600">"{sample.text}"</span>
              </div>
              <Play className="w-3.5 h-3.5 text-purple-600 shrink-0 ml-2" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
