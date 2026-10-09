'use client';

import { AppHeader } from '../../components/AppHeader';
import { MobileNavigation } from '../../components/MobileNavigation';
import { ContextSelector } from '../../components/ContextSelector';
import { CommunicationModeTabs } from '../../components/CommunicationModeTabs';
import { QuickPhraseGrid } from '../../components/QuickPhraseGrid';
import { MessageEditor } from '../../components/MessageEditor';
import { SpeechRecognitionPanel } from '../../components/SpeechRecognitionPanel';
import { useAppContext } from '../../context/AppContext';

export default function PatientPage() {
  const { currentMode } = useAppContext();

  return (
    <>
      <AppHeader />
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-6 md:py-8 pb-24 md:pb-8">
        <h1 className="sr-only">Patient Communication Assistant</h1>
        
        <ContextSelector />
        
        <div className="grid md:grid-cols-12 gap-8 mt-2">
          <div className="md:col-span-7 lg:col-span-8 flex flex-col">
            <CommunicationModeTabs />
            
            <div className="flex-1">
              {currentMode === 'quick' && <QuickPhraseGrid />}
              {currentMode === 'speak' && <SpeechRecognitionPanel />}
              {currentMode === 'type' && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-teal-100 mb-6">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">Type & Speak Mode</h3>
                  <p className="text-gray-500 mb-4">Type your message in the editor below, then use the Speak button to play it out loud. You can use the keyboard for full control.</p>
                </div>
              )}
            </div>
          </div>
          
          <div className="md:col-span-5 lg:col-span-4 flex flex-col mt-4 md:mt-0">
            <div className="sticky top-24">
              <MessageEditor />
              
              <div className="bg-orange-50 border border-orange-200 p-4 rounded-xl flex items-start gap-3 mt-4">
                <span className="text-2xl" aria-hidden="true">⚠️</span>
                <div>
                  <h4 className="font-semibold text-orange-800 text-sm">Need immediate help?</h4>
                  <p className="text-sm text-orange-700 mt-1">
                    If you are experiencing a medical emergency, please seek help from nearby staff or call emergency services directly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <MobileNavigation />
    </>
  );
}
