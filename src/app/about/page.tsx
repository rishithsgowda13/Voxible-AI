import { AppHeader } from '../../components/AppHeader';
import { MobileNavigation } from '../../components/MobileNavigation';
import { Shield, Lock, Info, Activity } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <AppHeader />
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-8 pb-24 md:pb-8">
        <div className="flex flex-col items-center text-center mb-10">
          <div className="bg-teal-100 p-4 rounded-2xl mb-4">
            <Activity className="w-10 h-10 text-teal-700" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">CareBridge AI</h1>
          <p className="text-lg text-gray-600 max-w-md">
            Context-Aware Healthcare Communication Assistant MVP
          </p>
        </div>

        <div className="space-y-6">
          <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-blue-50 p-2 rounded-lg">
                <Info className="w-5 h-5 text-blue-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">About This Prototype</h2>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                CareBridge AI is designed to address communication barriers experienced by people with speech difficulties, deaf or hard-of-hearing individuals, and patients who struggle to communicate with healthcare professionals.
              </p>
              <p>
                This application explores a context-aware communication experience specifically designed around hospital interactions, integrating multiple alternative communication methods (Speech-to-Text, Text-to-Speech, and AAC phrase cards).
              </p>
            </div>
          </section>

          <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-orange-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-orange-50 p-2 rounded-lg">
                <Shield className="w-5 h-5 text-orange-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Safety Warning</h2>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p className="font-medium text-orange-800">
                This is a non-clinical demonstration application (MVP).
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>Do not use this application for actual medical emergencies.</li>
                <li>The application does not contact emergency services automatically.</li>
                <li>Do not make diagnostic, treatment, or clinical recovery decisions based on this app.</li>
                <li>Critical messages should always be confirmed verbally or through official channels with healthcare staff.</li>
              </ul>
            </div>
          </section>

          <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-purple-50 p-2 rounded-lg">
                <Lock className="w-5 h-5 text-purple-600" />
              </div>
              <h2 className="text-xl font-bold text-gray-800">Privacy & Data Handling</h2>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed">
              <p>
                We respect your privacy. As a demonstration prototype:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>We do not request, process, or store real patient medical records.</li>
                <li>We do not persist sensitive message contents across sessions.</li>
                <li>No patient messages are sent to third-party APIs beyond the browser's native speech recognition service.</li>
                <li>The "Healthcare Professional View" is a local simulation. No messages are actually transmitted over a network or saved to any hospital system.</li>
              </ul>
              <p className="text-sm mt-4 italic text-gray-500">
                Note: Browser speech services (like Google Speech-to-Text via Chrome) may process audio differently depending on your browser and operating system provider.
              </p>
            </div>
          </section>
        </div>
      </main>
      <MobileNavigation />
    </>
  );
}
