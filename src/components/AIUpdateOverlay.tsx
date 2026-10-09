'use client';

import React, { useState, useEffect } from 'react';
import { Cpu, Sparkles, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

interface AIUpdateOverlayProps {
  onComplete: () => void;
  scenario: 'Missing Words' | 'Speed' | 'Confusing Layout' | 'Noise Interference';
  customPhrase?: string;
}

export function AIUpdateOverlay({ onComplete, scenario, customPhrase }: AIUpdateOverlayProps) {
  const [progress, setProgress] = useState(0);
  const [currentStageText, setCurrentStageText] = useState('Analyzing user session telemetry...');

  useEffect(() => {
    // 3.5 second update cycle across distinct AI stages
    const startTime = Date.now();
    const duration = 3500;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const rawProgress = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(rawProgress);

      if (rawProgress < 35) {
        setCurrentStageText('Analyzing user telemetry & friction parameters...');
      } else if (rawProgress < 70) {
        if (scenario === 'Missing Words') {
          setCurrentStageText('Generating personalized clinical vocabulary embeddings...');
        } else {
          setCurrentStageText('Compiling high-contrast ergonomic layout patch...');
        }
      } else if (rawProgress < 95) {
        setCurrentStageText('Applying Over-The-Air (OTA) UI patch to client device...');
      } else {
        setCurrentStageText('Live model optimization complete! Mounting updated interface...');
      }

      if (rawProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
        }, 400);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [onComplete, scenario]);

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/95 backdrop-blur-md animate-in fade-in duration-300"
      role="alertdialog"
      aria-live="assertive"
      aria-label="Applying live AI Over-The-Air update"
    >
      <div className="relative w-full max-w-lg bg-gradient-to-b from-slate-900 via-slate-950 to-black border border-cyan-500/40 rounded-3xl p-8 shadow-[0_0_60px_rgba(6,182,212,0.25)] flex flex-col items-center text-center overflow-hidden">
        
        {/* Futuristic background scanlines */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.5)_51%)] bg-[size:100%_4px] pointer-events-none opacity-30"></div>
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-emerald-400"></div>

        {/* Glowing / Spinning AI Hardware Icon */}
        <div className="relative mb-6">
          <div className="absolute inset-0 rounded-full bg-cyan-500/20 blur-xl animate-pulse"></div>
          <div className="relative w-24 h-24 rounded-2xl bg-slate-800/80 border-2 border-cyan-400/60 flex items-center justify-center shadow-lg">
            <Cpu className="w-12 h-12 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
            <Sparkles className="w-5 h-5 text-emerald-400 absolute top-2 right-2 animate-bounce" />
          </div>
        </div>

        {/* Title & Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-700/60 text-cyan-300 text-xs font-mono font-semibold mb-3">
          <Zap className="w-3.5 h-3.5 text-cyan-400" />
          <span>AI OVER-THE-AIR (OTA) PROTOCOL</span>
        </div>

        <h2 className="text-xl md:text-2xl font-extrabold text-white tracking-tight mb-2">
          Personalizing VoxAble AI Engine
        </h2>
        <p className="text-xs text-slate-400 max-w-sm mb-6 leading-relaxed">
          Recalibrating phrase priorities and interface geometry based on your verified telemetry.
        </p>

        {/* Progress Bar Container */}
        <div className="w-full bg-slate-800/80 rounded-full h-3.5 p-0.5 border border-slate-700 overflow-hidden mb-3 relative">
          <div 
            className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-emerald-400 rounded-full transition-all duration-75 relative shadow-[0_0_12px_#22d3ee]"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
          </div>
        </div>

        {/* Progress percentage and status */}
        <div className="w-full flex justify-between items-center text-xs font-mono mb-4 px-1">
          <span className="text-slate-400">STATUS: RE-RANKING</span>
          <span className="text-cyan-400 font-bold">{progress}%</span>
        </div>

        {/* Terminal Loading Output Feed */}
        <div className="w-full bg-black/70 border border-slate-800 rounded-xl p-3 text-left font-mono text-[11px] text-emerald-400 flex items-center gap-2">
          <span className="text-cyan-400">❯</span>
          <span className="animate-pulse truncate">{currentStageText}</span>
        </div>

        {/* Telemetry pill */}
        <div className="mt-6 flex items-center gap-2 text-[11px] text-slate-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Client-side zero-downtime hot reload</span>
        </div>
      </div>
    </div>
  );
}
