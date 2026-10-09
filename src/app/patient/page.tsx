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
import { AdaptivePhraseEngine } from '../../components/AdaptivePhraseEngine';
import { AdaptiveFeedbackWidget } from '../../components/AdaptiveFeedbackWidget';
import { AmbientResponsePanel } from '../../components/AmbientResponsePanel';
import { useAppContext } from '../../context/AppContext';
import { PhoneCall, HeartHandshake, ShieldAlert, Sparkles, Activity } from 'lucide-react';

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
    <div className="min-h-screen bg-slate-50 text-gray-900 flex flex-col font-sans selection:bg-emerald-200">
      <AppHeader />
      
      {/* 
        Clean White & Green Dashboard:
        - LEFT SIDEBAR: Communication Environments Navigation
        - RIGHT MAIN VIEWPORT: Corresponding Questions, Adaptive Phrases, & Live Composer
      */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto px-4 sm:px-6 py-6 flex flex-col lg:flex-row gap-6 items-start">
        
        {/* ========================================================
            LEFT SIDEBAR: Communication Environments Navbar (Green / White)
            ======================================================== */}
        <aside className="w-full lg:w-72 xl:w-80 shrink-0 bg-white border border-gray-200 rounded-3xl p-4 shadow-sm sticky top-20 flex flex-col gap-4">
          <ContextSelector />

          {/* Quick Critical Distress Beacon if Emergency is selected */}
          {currentContext === 'emergency' && (
            <div className="bg-red-50 border-2 border-red-500 p-4 rounded-2xl flex flex-col gap-3 shadow-md animate-pulse mt-2">
              <div className="flex items-center gap-2 text-red-700 font-mono font-bold text-xs uppercase tracking-wider">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
                <span>CRITICAL DISTRESS ACTIVE</span>
              </div>
              <button
                onClick={() => handleTriggerEmergency("EMERGENCY: Immediate medical help required! I cannot breathe or speak.")}
                className="p-3 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs rounded-xl shadow-md text-left flex items-center justify-between transition-colors"
              >
                <span>🚨 IMMEDIATE MEDICAL HELP</span>
                <PhoneCall className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleTriggerEmergency("URGENT: I feel unsafe. Please alert my designated emergency contact.")}
                className="p-3 bg-orange-600 hover:bg-orange-700 text-white font-extrabold text-xs rounded-xl shadow-md text-left flex items-center justify-between transition-colors"
              >
                <span>🛡️ ALERT CAREGIVER</span>
                <HeartHandshake className="w-4 h-4" />
              </button>
            </div>
          )}
        </aside>

        {/* ========================================================
            RIGHT MAIN VIEWPORT: Respective Questions & Composer
            ======================================================== */}
        <main className="flex-1 w-full min-w-0 flex flex-col gap-6">
          
          {/* Top 2-Column Split: Manual Text Composer (Left) & People Response / Ambient Audio (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
            {/* Left Column: Manual Text Composer */}
            <div className="flex flex-col min-w-0">
              <MessageEditor />
            </div>

            {/* Right Column: People Response Section (Live Transcribed Ambient Speech & AI Quick Replies) */}
            <div className="flex flex-col min-w-0">
              <AmbientResponsePanel />
            </div>
          </div>

          {/* Communication Mode Navigation Bar */}
          <CommunicationModeTabs />

          {/* Primary Viewport Grid (Corresponding Section Content + Frequently Used By You) */}
          <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
            
            {/* Active Mode Section (Col 1 to 7) */}
            <div className="xl:col-span-7 flex flex-col gap-6 min-w-0">
              {currentMode === 'quick' && <QuickPhraseGrid />}
              {currentMode === 'bidirectional' && <BidirectionalHub />}
              {currentMode === 'painmap' && <HospitalPainMap />}
              {currentMode === 'speak' && <SpeechRecognitionPanel />}
              {currentMode === 'type' && (
                <div className="bg-white border border-gray-200 p-6 rounded-3xl shadow-sm">
                  <h3 className="text-base font-bold text-gray-900 mb-2">Manual Typing Composer View</h3>
                  <p className="text-sm text-gray-500">
                    Use the composer above. Sub-millisecond AI suggestions predict words in real-time as you type.
                  </p>
                </div>
              )}
            </div>

            {/* Right Section: Frequently Used By You (Adaptive Phrase Engine) (Col 8 to 12) */}
            <div className="xl:col-span-5 flex flex-col gap-5 sticky top-20">
              <AdaptivePhraseEngine />
            </div>

          </div>

        </main>

      </div>

      {/* Floating Bottom-Right Adaptive Feedback Widget & 3-Step OTA Modal */}
      <AdaptiveFeedbackWidget />

      <MobileNavigation />
    </div>
  );
}
