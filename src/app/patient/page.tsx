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
          
          {/* ========================================================
              DEFAULT "CONVERSATION" ENVIRONMENT VIEW:
              Two-Column Layout: Manual Text Composer (Left) & People Talk / Ambient Listener (Right)
              ======================================================== */}
          {currentContext === 'conversation' ? (
            <div className="flex flex-col gap-6">
              {/* Top Banner for Conversation Environment */}
              <div className="bg-emerald-700 text-white rounded-3xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-emerald-800 rounded-2xl text-emerald-200">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono tracking-widest text-emerald-200 uppercase font-bold">
                        DEFAULT ENVIRONMENT
                      </span>
                      <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
                    </div>
                    <h2 className="text-lg md:text-xl font-extrabold tracking-tight">
                      Live Conversation Hub
                    </h2>
                    <p className="text-xs text-emerald-100 mt-0.5">
                      Type your words on the left with sub-millisecond AI autocomplete, and read nearby speech with instant AI replies on the right.
                    </p>
                  </div>
                </div>
              </div>

              {/* Two-Column Workspace: Manual Typing (Left) & People Response (Right) */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch min-h-[460px]">
                {/* Left Column: Manual Text Composer */}
                <div className="flex flex-col min-w-0 h-full">
                  <MessageEditor />
                </div>

                {/* Right Column: People Talk Section */}
                <div className="flex flex-col min-w-0 h-full">
                  <AmbientResponsePanel />
                </div>
              </div>

              {/* Frequently Used Phrases Bar below conversation workspace */}
              <AdaptivePhraseEngine />
            </div>
          ) : (
            /* ========================================================
               SPECIFIC CLINICAL / ACADEMIC ENVIRONMENTS VIEW
               (Reception, Doctor, Nurse, Pharmacy, Classroom, Emergency)
               Shows each environment's unique questions & cards on the left,
               with the composer and people response toggle/tabs
               ======================================================== */
            <div className="flex flex-col gap-6">
              {/* Two-Column Header Split for Active Environment */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
                <div className="flex flex-col min-w-0">
                  <MessageEditor />
                </div>
                <div className="flex flex-col min-w-0">
                  <AmbientResponsePanel />
                </div>
              </div>

              {/* Communication Mode Navigation Bar */}
              <CommunicationModeTabs />

              {/* Primary Viewport Grid: Environment-Specific Questions on Left, Frequent Phrases on Right */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
                {/* Left Section: Context Questions & Cards */}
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

                {/* Right Section: Frequently Used By You (Col 8 to 12) */}
                <div className="xl:col-span-5 flex flex-col gap-5 sticky top-20">
                  <AdaptivePhraseEngine />
                </div>
              </div>
            </div>
          )}

        </main>

      </div>

      {/* Floating Bottom-Right Adaptive Feedback Widget & 3-Step OTA Modal */}
      <AdaptiveFeedbackWidget />

      <MobileNavigation />
    </div>
  );
}
