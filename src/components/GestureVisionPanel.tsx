'use client';

import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { gestures, GestureCategory, GestureItem } from '../data/gestures';
import { Camera, Volume2, Sparkles, CheckCircle2, Video, Eye, EyeOff, Radio } from 'lucide-react';

export function GestureVisionPanel() {
  const { addDialogueMessage, setMessage } = useAppContext();
  
  // State for active filter, simulator toggle, and currently recognized sign
  const [selectedCategory, setSelectedCategory] = useState<GestureCategory | 'All'>('All');
  const [isVisionTrackingActive, setIsVisionTrackingActive] = useState<boolean>(true);
  const [activeDetectedItem, setActiveDetectedItem] = useState<GestureItem | null>(null);

  const categories: (GestureCategory | 'All')[] = ['All', 'Hospital', 'Classroom', 'Emergency', 'General'];

  const filteredGestures = selectedCategory === 'All'
    ? gestures
    : gestures.filter(g => g.category === selectedCategory);

  // Trigger speech synthesis, text conversion, and log history into AppContext
  const handleTriggerGesture = (item: GestureItem) => {
    setActiveDetectedItem(item);
    setMessage(item.audioOutput);

    // Add entry to central AppContext dialogue history
    addDialogueMessage({
      sender: 'user',
      senderLabel: `User (Sign AI: ${item.name})`,
      text: item.audioOutput,
      glosses: item.glossTag.replace(/[\[\]]/g, '').split(' '),
      confidence: item.confidence
    });

    // Native Speech Synthesis
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(item.audioOutput);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 md:p-6 mb-6 flex flex-col gap-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 pb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 bg-purple-100 text-purple-700 rounded-xl">
              <Camera className="w-5 h-5" aria-hidden="true" />
            </span>
            <h3 className="text-lg md:text-xl font-bold text-slate-900 tracking-tight">
              Preloaded Sign & Gesture Vision Engine
            </h3>
          </div>
          <p className="text-xs md:text-sm text-slate-500 mt-1">
            MediaPipe 21-point hand landmark tracking mapped to ASL glosses & natural speech synthesis
          </p>
        </div>

        {/* Vision Simulator Toggle Button */}
        <button
          onClick={() => setIsVisionTrackingActive(prev => !prev)}
          className={`min-h-[48px] px-4 py-2.5 rounded-xl font-semibold text-xs md:text-sm flex items-center gap-2 transition-all border focus-visible:outline-teal-500 ${
            isVisionTrackingActive
              ? 'bg-purple-900 text-purple-100 border-purple-700 shadow-xs'
              : 'bg-slate-100 text-slate-600 border-slate-300 hover:bg-slate-200'
          }`}
          aria-label={isVisionTrackingActive ? 'Disable skeletal camera tracking' : 'Enable skeletal camera tracking'}
          aria-pressed={isVisionTrackingActive}
        >
          {isVisionTrackingActive ? (
            <>
              <Eye className="w-4 h-4 text-cyan-400" />
              <span>Vision Tracking: ON</span>
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping"></span>
            </>
          ) : (
            <>
              <EyeOff className="w-4 h-4 text-slate-400" />
              <span>Vision Tracking: OFF</span>
            </>
          )}
        </button>
      </div>

      {/* Mock Vision / Skeletal Landmark Simulator Viewport */}
      {isVisionTrackingActive && (
        <div className="relative w-full h-52 sm:h-60 bg-slate-950 rounded-2xl overflow-hidden border-2 border-purple-900/60 flex items-center justify-center shadow-inner">
          {/* Subtle Cyber Grid Background */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e1b4b_1px,transparent_1px),linear-gradient(to_bottom,#1e1b4b_1px,transparent_1px)] bg-[size:24px_24px] opacity-40"></div>
          <div className="absolute inset-0 bg-radial from-purple-800/30 via-transparent to-slate-950/90 pointer-events-none"></div>

          {/* Simulated 21-point Skeletal Hand Landmark Mesh */}
          <div className="relative w-40 h-40 flex items-center justify-center">
            {/* Wrist origin */}
            <span className="absolute bottom-4 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-cyan-400 rounded-full shadow-[0_0_12px_#22d3ee] animate-pulse"></span>
            
            {/* Palm base nodes */}
            <span className="absolute bottom-12 left-10 w-2.5 h-2.5 bg-cyan-300 rounded-full shadow-[0_0_8px_#67e8f9]"></span>
            <span className="absolute bottom-16 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-cyan-300 rounded-full shadow-[0_0_8px_#67e8f9]"></span>
            <span className="absolute bottom-12 right-10 w-2.5 h-2.5 bg-cyan-300 rounded-full shadow-[0_0_8px_#67e8f9]"></span>

            {/* Fingertips (Knuckles & tips) */}
            <span className="absolute top-6 left-6 w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_10px_#34d399]"></span>
            <span className="absolute top-2 left-14 w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_10px_#34d399]"></span>
            <span className="absolute top-0 left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-emerald-400 rounded-full shadow-[0_0_12px_#34d399] animate-ping"></span>
            <span className="absolute top-3 right-14 w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_10px_#34d399]"></span>
            <span className="absolute top-8 right-6 w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_10px_#34d399]"></span>

            {/* Skeletal bone connectors */}
            <div className="absolute inset-4 border border-dashed border-cyan-500/40 rounded-full pointer-events-none"></div>
          </div>

          {/* Viewport Telemetry Overlay */}
          <div className="absolute top-3 left-4 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-pulse"></span>
            <span className="text-[11px] font-mono tracking-wider font-semibold text-slate-300 bg-black/60 px-2.5 py-1 rounded-md border border-slate-800">
              LIVE SENSOR: 30 FPS • 21 LANDMARKS
            </span>
          </div>

          <div className="absolute bottom-3 left-4 right-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 bg-slate-900/90 backdrop-blur-md px-4 py-2 rounded-xl border border-slate-800 text-xs text-white">
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Target Match:</span>
              <strong className="text-cyan-300 font-mono text-sm">
                {activeDetectedItem ? activeDetectedItem.glossTag : '[SCANNING ACTIVE SIGN]'}
              </strong>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-slate-400">Confidence:</span>
              <span className="text-emerald-400 font-bold bg-emerald-950/80 px-2 py-0.5 rounded border border-emerald-800 font-mono">
                {activeDetectedItem ? `${activeDetectedItem.confidence}%` : '98.4%'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Category Filter Pills (WCAG 48px+ touch targets) */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">
          Filter Gesture Domain:
        </label>
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Sign categories">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[48px] px-5 py-2.5 rounded-full text-xs md:text-sm font-bold transition-all flex items-center gap-2 focus-visible:outline-teal-500 focus-visible:ring-2 focus-visible:ring-purple-400 ${
                  isSelected
                    ? 'bg-purple-700 text-white shadow-md shadow-purple-900/20 scale-[1.02]'
                    : 'bg-slate-100 text-slate-700 hover:bg-purple-50 hover:text-purple-800 border border-slate-200'
                }`}
              >
                <span>{cat}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'}`}>
                  {cat === 'All' ? gestures.length : gestures.filter(g => g.category === cat).length}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Preloaded Interactive Gesture Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {filteredGestures.map((item) => {
          const isRecentlyMatched = activeDetectedItem?.id === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => handleTriggerGesture(item)}
              aria-label={`Execute ${item.name} sign gesture. Speaks: ${item.audioOutput}`}
              className={`min-h-[104px] text-left p-4 rounded-2xl border transition-all flex flex-col justify-between group focus-visible:outline-teal-500 focus-visible:ring-2 focus-visible:ring-purple-500 ${
                isRecentlyMatched
                  ? 'bg-purple-50/90 border-purple-500 ring-2 ring-purple-300 shadow-md'
                  : 'bg-white hover:bg-slate-50 border-slate-200 hover:border-purple-300 shadow-2xs hover:shadow-xs'
              }`}
            >
              <div className="flex items-start justify-between gap-2 w-full">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl p-2 bg-slate-100 rounded-xl group-hover:scale-110 transition-transform">
                    {item.iconSymbol}
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm md:text-base group-hover:text-purple-700 transition-colors">
                      {item.name}
                    </h4>
                    <span className="text-[10px] uppercase font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md tracking-wider">
                      {item.category}
                    </span>
                  </div>
                </div>

                <span className="font-mono text-[10px] font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded">
                  {item.glossTag}
                </span>
              </div>

              <p className="text-xs text-slate-600 mt-2.5 line-clamp-2 leading-relaxed">
                "{item.description}"
              </p>

              <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between w-full text-xs">
                <span className="text-slate-400 font-medium truncate max-w-[70%]">
                  🗣️ "{item.audioOutput}"
                </span>
                <span className="text-purple-700 font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform shrink-0">
                  <span>Speak</span>
                  <Volume2 className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
