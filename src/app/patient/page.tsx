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
import { AlertCircle, PhoneCall, HeartHandshake, MessageSquarePlus } from 'lucide-react';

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
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6 md:py-8 pb-28 md:pb-12">
        <h1 className="sr-only">VoxAble AI Assistant</h1>
        
        {/* Context Environment Selector */}
        <ContextSelector />

        {/* Adaptive Ranking Bar */}
        <AdaptivePhraseEngine />
        
        <div className="grid md:grid-cols-12 gap-6 mt-2">
          {/* Main Interaction Column */}
          <div className="md:col-span-7 lg:col-span-8 flex flex-col">
            <CommunicationModeTabs />
            
            <div className="flex-1">
              {currentMode === 'bidirectional' && <BidirectionalHub />}
              {currentMode === 'quick' && <QuickPhraseGrid />}
              {currentMode === 'painmap' && <HospitalPainMap />}
              {currentMode === 'gesture' && <GestureVisionPanel />}
              {currentMode === 'speak' && <SpeechRecognitionPanel />}
              {currentMode === 'type' && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-teal-100 mb-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Type & Speak Mode</h3>
                  <p className="text-gray-500 mb-4">
                    Type your custom thoughts in the editor panel. Voice synthesis will immediately read it out loud for your conversational partner.
                  </p>
                </div>
              )}
            </div>
          </div>
          
          {/* Side Panel: Message Editor, Emergency Dispatch & Micro-Survey Trigger */}
          <div className="md:col-span-5 lg:col-span-4 flex flex-col mt-4 md:mt-0">
            <div className="sticky top-20 flex flex-col gap-4">
              <MessageEditor />

              {/* End of Session / Post-Session Feedback Trigger Card */}
              <div className="bg-purple-50/70 border border-purple-200/80 p-4 rounded-2xl flex flex-col gap-2.5 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-purple-950 uppercase tracking-wider flex items-center gap-1.5">
                    <MessageSquarePlus className="w-3.5 h-3.5 text-purple-600" />
                    <span>Post-Session Micro-Survey</span>
                  </span>
                  <span className="text-[10px] bg-purple-100 text-purple-800 px-2 py-0.5 rounded-full font-semibold">
                    Branching AI
                  </span>
                </div>
                <p className="text-xs text-slate-600">
                  Rate recognition speed, missing vocabulary, or noise friction to personalize your AI model.
                </p>
                <button
                  onClick={() => setIsFeedbackModalOpen(true)}
                  className="min-h-[44px] w-full py-2.5 px-3 bg-purple-700 hover:bg-purple-800 text-white font-bold text-xs rounded-xl transition-all shadow-xs flex items-center justify-center gap-1.5 active:scale-98"
                >
                  <span>Launch 3-Step Adaptive Survey</span>
                  <span className="text-[11px]">➔</span>
                </button>
              </div>
              
              {/* Emergency Card */}
              {currentContext === 'emergency' ? (
                <div className="bg-red-50 border-2 border-red-300 p-4 rounded-2xl flex flex-col gap-3 shadow-sm">
                  <div className="flex items-center gap-2 text-red-800 font-bold text-sm">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-ping"></span>
                    <span>High-Priority Emergency Mode Active</span>
                  </div>
                  <p className="text-xs text-red-700">Tap below to broadcast audible distress alerts immediately:</p>
                  
                  <button
                    onClick={() => handleTriggerEmergency("EMERGENCY: Immediate medical help required! I cannot breathe or speak.")}
                    className="p-3 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl shadow-sm text-left flex items-center justify-between"
                  >
                    <span>🚨 IMMEDIATE MEDICAL HELP</span>
                    <PhoneCall className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleTriggerEmergency("URGENT: I feel unsafe. Please alert my designated emergency contact.")}
                    className="p-3 bg-orange-600 hover:bg-orange-700 text-white font-bold text-xs rounded-xl shadow-sm text-left flex items-center justify-between"
                  >
                    <span>🛡️ CONTACT CAREGIVER NOW</span>
                    <HeartHandshake className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-slate-800 text-xs">Accessibility & Safety Guarantee</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      VoxAble AI provides instantaneous fallbacks and non-clinical communication bridges across diverse environments.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Floating Bottom-Right Adaptive Feedback Widget & 3-Step Modal */}
      <AdaptiveFeedbackWidget />

      <MobileNavigation />
    </>
  );
}
