'use client';

import { AppHeader } from '../../components/AppHeader';
import { MobileNavigation } from '../../components/MobileNavigation';
import { ContextSelector } from '../../components/ContextSelector';
import { CommunicationModeTabs } from '../../components/CommunicationModeTabs';
import { QuickPhraseGrid } from '../../components/QuickPhraseGrid';
import { MessageEditor } from '../../components/MessageEditor';
import { SpeechRecognitionPanel } from '../../components/SpeechRecognitionPanel';
import { BidirectionalHub } from '../../components/BidirectionalHub';
import { HospitalPainMap } from '../../components/HospitalPainMap';
import { GestureVisionPanel } from '../../components/GestureVisionPanel';
import { AdaptivePhraseEngine } from '../../components/AdaptivePhraseEngine';
import { AdaptiveFeedbackWidget } from '../../components/AdaptiveFeedbackWidget';
import { useAppContext } from '../../context/AppContext';
import { AlertCircle, PhoneCall, HeartHandshake, MessageSquarePlus, Compass } from 'lucide-react';

export default function PatientPage() {
  const { currentMode, currentContext, setMessage, addDialogueMessage, setIsFeedbackModalOpen } = useAppContext();

  const handleTriggerEmergency = (phrase: string) => {
    setMessage(phrase);
    addDialogueMessage({
      sender: 'user',
      senderLabel: 'EMERGENCY BEACON',
      text: phrase,
      glosses: ['EMERGENCY', 'HELP', 'URGENT'],
      confidence: 100
    });

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(new SpeechSynthesisUtterance(phrase));
    }
  };

  return (
    <>
      <AppHeader />
      
      {/* 3-Column Ergonomic Grid Layout:
          Col 1 (Left Sidebar): Communication Environment & Mode Tools
          Col 2 (Center Workspace): Primary Dialogue, Quick Phrases, Pain Map, & Gesture Vision
          Col 3 (Right Workspace): Enlarged Manual AI Text Composer & Emergency Telemetry
      */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 py-6 pb-28 md:pb-12">
        <h1 className="sr-only">VoxAble AI Assistant</h1>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          
          {/* ========================================================
              LEFT SIDEBAR: Communication Environment Selector (Col 1-3)
              ======================================================== */}
          <aside className="md:col-span-3 lg:col-span-3 flex flex-col gap-4 sticky top-20">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/90 flex flex-col gap-3">
              <ContextSelector />
            </div>

            {/* Emergency Quick Trigger Card */}
            {currentContext === 'emergency' ? (
              <div className="bg-red-50 border-2 border-red-300 p-4 rounded-2xl flex flex-col gap-3 shadow-sm animate-pulse">
                <div className="flex items-center gap-2 text-red-800 font-bold text-xs">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
                  <span>Emergency Mode Active</span>
                </div>
                <button
                  onClick={() => handleTriggerEmergency("EMERGENCY: Immediate medical help required! I cannot breathe or speak.")}
                  className="p-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-sm text-left flex items-center justify-between transition-colors"
                >
                  <span>🚨 MEDICAL HELP</span>
                  <PhoneCall className="w-4 h-4" />
                </button>
                <button
                  onClick={() => handleTriggerEmergency("URGENT: I feel unsafe. Please alert my designated emergency contact.")}
                  className="p-3 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-xl shadow-sm text-left flex items-center justify-between transition-colors"
                >
                  <span>🛡️ CONTACT CAREGIVER</span>
                  <HeartHandshake className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="bg-slate-50 border border-slate-200/80 p-3.5 rounded-2xl text-[11px] text-slate-500 flex items-start gap-2">
                <Compass className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                <span>Selecting an environment tunes speech glosses and lifts context-specific expressions.</span>
              </div>
            )}
          </aside>

          {/* ========================================================
              CENTER WORKSPACE: Adaptive Phrases & Communication Modes (Col 4-8)
              ======================================================== */}
          <section className="md:col-span-5 lg:col-span-5 flex flex-col gap-4 min-w-0">
            {/* Self-Adapting Top Priority Ranking Bar */}
            <AdaptivePhraseEngine />

            {/* Mode Switcher Tabs */}
            <CommunicationModeTabs />

            {/* Active Mode Panels */}
            <div className="flex-1">
              {currentMode === 'bidirectional' && <BidirectionalHub />}
              {currentMode === 'quick' && <QuickPhraseGrid />}
              {currentMode === 'painmap' && <HospitalPainMap />}
              {currentMode === 'gesture' && <GestureVisionPanel />}
              {currentMode === 'speak' && <SpeechRecognitionPanel />}
              {currentMode === 'type' && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-teal-100 mb-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Type & Speak Active</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Use the enlarged composer on the right. Predictive AI suggests next words in real time.
                  </p>
                </div>
              )}
            </div>
          </section>

          {/* ========================================================
              RIGHT WORKSPACE: Enlarged Manual AI Text Composer (Col 9-12)
              ======================================================== */}
          <section className="md:col-span-4 lg:col-span-4 flex flex-col gap-4 sticky top-20">
            {/* Enlarged Manual Text Editor with Fast Predictive AI Word Suggestions */}
            <MessageEditor />

            {/* Post-Session Micro-Survey Trigger Card */}
            <div className="bg-gradient-to-br from-purple-50 to-indigo-50/70 border border-purple-200/80 p-4 rounded-2xl flex flex-col gap-2.5 shadow-2xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-purple-950 uppercase tracking-wider flex items-center gap-1.5">
                  <MessageSquarePlus className="w-3.5 h-3.5 text-purple-600" />
                  <span>Session Telemetry Feedback</span>
                </span>
                <span className="text-[10px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full font-semibold font-mono">
                  3-Step OTA
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Report missing words or latency to trigger simulated live AI Over-The-Air updates.
              </p>
              <button
                onClick={() => setIsFeedbackModalOpen(true)}
                className="min-h-[44px] w-full py-2.5 px-3 bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 active:scale-98"
              >
                <span>Launch Adaptive AI Survey</span>
                <span className="text-[11px]">➔</span>
              </button>
            </div>
          </section>

        </div>
      </main>

      {/* Floating Bottom-Right Adaptive Feedback Widget & 3-Step Modal */}
      <AdaptiveFeedbackWidget />

      <MobileNavigation />
    </>
  );
}
