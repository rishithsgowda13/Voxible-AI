'use client';

import { AppHeader } from '../../components/AppHeader';
import { MobileNavigation } from '../../components/MobileNavigation';
import { useAppContext } from '../../context/AppContext';
import Link from 'next/link';
import { ArrowLeft, User, CheckCircle2, MessageSquare, HandHelping } from 'lucide-react';

export default function ProfessionalPage() {
  const { message, currentMode } = useAppContext();

  const isMessageEmpty = !message || message.trim() === '';

  return (
    <>
      <AppHeader />
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 pb-24 md:pb-8 flex flex-col h-full">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <User className="w-7 h-7 text-teal-600" />
            Healthcare Professional View
          </h1>
          <Link 
            href="/patient" 
            className="flex items-center gap-2 text-sm font-medium text-teal-700 hover:text-teal-900 bg-teal-50 px-4 py-2 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Patient
          </Link>
        </div>

        <div className="bg-white rounded-3xl shadow-lg border border-gray-100 flex-1 flex flex-col overflow-hidden">
          <div className="bg-teal-700 px-8 py-6 text-white flex justify-between items-center">
            <div>
              <p className="text-teal-100 font-medium text-sm mb-1 uppercase tracking-wider">Patient Message</p>
              <div className="flex items-center gap-2 text-teal-50">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                <p className="text-sm">
                  Communication method: {currentMode === 'speak' ? 'Speech Recognition' : currentMode === 'type' ? 'Typed Text' : 'Quick Phrases'}
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 p-8 flex flex-col justify-center bg-gray-50/50">
            {isMessageEmpty ? (
              <div className="text-center text-gray-400 max-w-md mx-auto">
                <MessageSquare className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p className="text-xl">Waiting for the patient to share a message...</p>
                <p className="text-sm mt-2">The message will appear here in large, readable text.</p>
              </div>
            ) : (
              <div className="max-w-3xl mx-auto w-full">
                <p className="text-3xl md:text-5xl font-medium text-gray-900 leading-tight md:leading-tight">
                  "{message}"
                </p>
              </div>
            )}
          </div>

          <div className="bg-white border-t border-gray-100 p-6 md:p-8">
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4 flex items-center gap-2">
              <HandHelping className="w-4 h-4" />
              Suggested Responses
            </h3>
            <div className="flex flex-wrap gap-3">
              <ResponseButton text="I understand" />
              <ResponseButton text="Please tell me more" />
              <ResponseButton text="Would you like to type your answer?" />
              <ResponseButton text="Yes" />
              <ResponseButton text="No" />
            </div>
            <p className="text-xs text-gray-400 mt-6 text-center max-w-lg mx-auto">
              This is a simulated professional view. No messages are transmitted over the network or saved to any medical record system.
            </p>
          </div>
        </div>
      </main>
      <MobileNavigation />
    </>
  );
}

function ResponseButton({ text }: { text: string }) {
  return (
    <button className="px-5 py-3 bg-gray-100 hover:bg-teal-50 hover:text-teal-800 hover:border-teal-200 border border-transparent text-gray-700 rounded-xl font-medium transition-all flex items-center gap-2 focus-visible:outline-teal-500">
      <CheckCircle2 className="w-4 h-4 opacity-50" />
      {text}
    </button>
  );
}
