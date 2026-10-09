'use client';

import { AppHeader } from '../../components/AppHeader';
import { MobileNavigation } from '../../components/MobileNavigation';
import { useAppContext } from '../../context/AppContext';
import Link from 'next/link';
import { ArrowLeft, User, CheckCircle2, MessageSquare, HandHelping, Activity, AlertTriangle } from 'lucide-react';

export function ProfessionalPage() {
  const { message, currentMode, painReport, dialogueHistory, addDialogueMessage } = useAppContext();

  const isMessageEmpty = !message || message.trim() === '';

  const handleProviderReply = (replyText: string) => {
    addDialogueMessage({
      sender: 'partner',
      senderLabel: 'Healthcare Provider / Partner',
      text: replyText,
      glosses: ['REPLY', 'UNDERSTAND'],
      confidence: 98
    });
  };

  return (
    <>
      <AppHeader />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 pb-24 md:pb-8 flex flex-col h-full">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800 flex items-center gap-2">
            <User className="w-6 h-6 text-teal-600" />
            Healthcare Provider / Conversational Partner View
          </h1>
          <Link 
            href="/patient" 
            className="flex items-center gap-2 text-xs font-semibold text-teal-700 hover:text-teal-900 bg-teal-50 px-3.5 py-2 rounded-lg transition-colors border border-teal-100"
          >
            <ArrowLeft className="w-4 h-4" />
            Patient View
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-200 flex-1 flex flex-col overflow-hidden">
          {/* Header Bar */}
          <div className="bg-teal-800 px-6 py-4 text-white flex flex-wrap justify-between items-center gap-3">
            <div>
              <p className="text-teal-200 font-semibold text-xs uppercase tracking-wider">Patient Active Message</p>
              <div className="flex items-center gap-2 text-teal-50">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <p className="text-xs">
                  Source: {currentMode === 'speak' ? 'Speech Recognition' : currentMode === 'painmap' ? 'Clinical Pain Assessment' : currentMode === 'gesture' ? 'Sign Gesture Landmark Match' : 'Adaptive AAC'}
                </p>
              </div>
            </div>

            {/* Live Pain Assessment Card */}
            {painReport && painReport.level > 0 && (
              <div className="bg-teal-900/80 border border-teal-700 px-3 py-1.5 rounded-xl flex items-center gap-2 text-xs">
                <Activity className="w-4 h-4 text-amber-400" />
                <span>Reported Pain: <strong>Level {painReport.level}/10</strong> ({painReport.region})</span>
              </div>
            )}
          </div>

          {/* Large Readable Message Screen */}
          <div className="flex-1 p-6 md:p-10 flex flex-col justify-center bg-slate-50/50">
            {isMessageEmpty ? (
              <div className="text-center text-gray-400 max-w-md mx-auto py-12">
                <MessageSquare className="w-14 h-14 mx-auto mb-3 opacity-30 text-teal-600" />
                <p className="text-lg font-medium text-slate-600">Waiting for patient message...</p>
                <p className="text-xs text-slate-400 mt-1">
                  Words selected or composed by the patient will instantly display here in large accessible text.
                </p>
              </div>
            ) : (
              <div className="max-w-2xl mx-auto w-full text-center py-6">
                <p className="text-2xl md:text-4xl font-semibold text-slate-900 leading-snug">
                  "{message}"
                </p>
              </div>
            )}
          </div>

          {/* Quick Clinician Response Prompts */}
          <div className="bg-white border-t border-gray-100 p-6">
            <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <HandHelping className="w-4 h-4 text-teal-600" />
              Send Instant Response Back to Patient
            </h3>
            <div className="flex flex-wrap gap-2">
              <button 
                onClick={() => handleProviderReply("I understand completely. Let me assist you.")}
                className="px-4 py-2 bg-slate-50 hover:bg-teal-50 hover:text-teal-800 border border-slate-200 text-slate-700 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
                "I understand, let me help"
              </button>
              <button 
                onClick={() => handleProviderReply("Where is the pain located right now?")}
                className="px-4 py-2 bg-slate-50 hover:bg-teal-50 hover:text-teal-800 border border-slate-200 text-slate-700 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5"
              >
                "Where does it hurt?"
              </button>
              <button 
                onClick={() => handleProviderReply("Please give me two minutes, I will get the doctor.")}
                className="px-4 py-2 bg-slate-50 hover:bg-teal-50 hover:text-teal-800 border border-slate-200 text-slate-700 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5"
              >
                "Calling the doctor"
              </button>
              <button 
                onClick={() => handleProviderReply("Yes, that is completely fine.")}
                className="px-4 py-2 bg-slate-50 hover:bg-teal-50 hover:text-teal-800 border border-slate-200 text-slate-700 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5"
              >
                "Yes"
              </button>
              <button 
                onClick={() => handleProviderReply("No problem at all.")}
                className="px-4 py-2 bg-slate-50 hover:bg-teal-50 hover:text-teal-800 border border-slate-200 text-slate-700 rounded-xl text-xs font-medium transition-all flex items-center gap-1.5"
              >
                "No problem"
              </button>
            </div>
          </div>
        </div>
      </main>
      <MobileNavigation />
    </>
  );
}

export default ProfessionalPage;
