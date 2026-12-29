import { AppHeader } from '../../components/AppHeader';
import { MobileNavigation } from '../../components/MobileNavigation';
import { Shield, Lock, Sparkles, HeartPulse } from 'lucide-react';

export default function AboutPage() {
  return (
    <>
      <AppHeader />
      <main className="flex-1 max-w-3xl mx-auto w-full px-4 py-8 pb-24 md:pb-8">
        <div className="flex flex-col items-center text-center mb-10">
          <div className="bg-gradient-to-tr from-emerald-600 to-teal-500 p-4 rounded-2xl mb-4 text-white shadow-md">
            <HeartPulse className="w-10 h-10" />
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Voxible <span className="text-emerald-600">AI</span>
          </h1>
          <p className="text-base md:text-lg text-slate-600 max-w-md font-medium">
            Online AI-Assisted Adaptive Communication Platform for Speech & Hearing Accessibility
          </p>
        </div>

        <div className="space-y-6">
          <section className="bg-white p-6 md:p-8 rounded-2xl shadow-xs border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-emerald-50 p-2 rounded-lg text-emerald-600">
                <Sparkles className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">About Voxible AI</h2>
            </div>
            <div className="space-y-4 text-slate-600 leading-relaxed text-sm md:text-base">
              <p>
                <strong>Voxible AI</strong> is engineered to eliminate communication barriers experienced by Deaf, Hard of Hearing (HoH), and non-speaking individuals (cerebral palsy, post-stroke aphasia, dysarthria, and post-operative patients).
              </p>
              <p>
                By moving away from static offline phrasebooks to an online, bidirectional cloud architecture, Voxible AI combines noise-tolerant speech recognition, visual ASL sign glossing, MediaPipe computer vision gesture tracking, and a self-adapting personalization engine that learns user interaction habits.
              </p>
            </div>
          </section>

          <section className="bg-white p-6 md:p-8 rounded-2xl shadow-xs border border-amber-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-amber-50 p-2 rounded-lg text-amber-600">
                <Shield className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Safety & Governance Boundaries</h2>
            </div>
            <div className="space-y-4 text-slate-600 leading-relaxed text-sm md:text-base">
              <p className="font-semibold text-amber-900">
                Voxible AI is strictly a non-clinical assistive communication bridge:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm">
                <li>Does not diagnose medical conditions or prescribe medications.</li>
                <li>Does not replace certified speech-language pathologists, interpreters, or emergency triage staff.</li>
                <li>Emergency broadcast features are communication signals designed to assist human-to-human clarity.</li>
              </ul>
            </div>
          </section>

          <section className="bg-white p-6 md:p-8 rounded-2xl shadow-xs border border-slate-200">
            <div className="flex items-center gap-3 mb-4">
              <div className="bg-purple-50 p-2 rounded-lg text-purple-600">
                <Lock className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Privacy & Data Telemetry</h2>
            </div>
            <div className="space-y-4 text-slate-600 leading-relaxed text-sm md:text-base">
              <p>
                We prioritize user agency and client-side data sovereignty:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-slate-600 text-sm">
                <li>Usage logs and frequency weights are stored securely on the user&apos;s client device.</li>
                <li>No patient health information (PHI) is sold or transmitted to unauthorized third-party trackers.</li>
                <li>The Healthcare Partner View is a dual-perspective bridge that respects bidirectional privacy.</li>
              </ul>
            </div>
          </section>
        </div>
      </main>
      <MobileNavigation />
    </>
  );
}
