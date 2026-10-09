import Link from "next/link";
import { ArrowRight, ShieldCheck, MessageSquare, Stethoscope, HeartPulse } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-offwhite flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-teal-100/50 blur-3xl -z-10"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-teal-50/80 blur-3xl -z-10"></div>
      
      <main className="max-w-4xl mx-auto px-6 py-12 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-50 text-teal-700 text-sm font-medium mb-8 border border-teal-100">
          <ShieldCheck className="w-4 h-4" />
          <span>Privacy-focused Ideathon Prototype</span>
        </div>

        <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 mb-6 inline-block">
          <HeartPulse className="w-12 h-12 text-teal-600" />
        </div>

        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 tracking-tight mb-4">
          CareBridge <span className="text-teal-600">AI</span>
        </h1>
        
        <p className="text-2xl md:text-3xl font-medium text-gray-700 mb-6">
          Your words. Your way.
        </p>

        <p className="text-lg text-gray-600 max-w-2xl mb-10 leading-relaxed">
          A context-aware communication assistant for patients experiencing speech difficulties. 
          Communicate confidently at the hospital reception, with your doctor, or at the pharmacy.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16">
          <Link 
            href="/patient" 
            className="w-full sm:w-auto px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white rounded-full font-medium text-lg transition-transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 focus-visible:outline-teal-500 focus-visible:ring-4 focus-visible:ring-teal-200"
          >
            Start communicating
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link 
            href="/professional" 
            className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-gray-200 hover:border-teal-300 hover:bg-teal-50 text-gray-700 rounded-full font-medium text-lg transition-colors flex items-center justify-center gap-2 focus-visible:outline-teal-500"
          >
            <Stethoscope className="w-5 h-5" />
            Healthcare professional view
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl text-left w-full">
          <FeatureCard 
            icon={<MessageSquare className="w-6 h-6 text-teal-600" />}
            title="Context-Aware"
            description="Phrases automatically adapt whether you're at reception, with a doctor, or at the pharmacy."
          />
          <FeatureCard 
            icon={<span className="text-2xl">🗣️</span>}
            title="Multiple Modes"
            description="Use speech-to-text, text-to-speech, or tap quick phrases to build your message."
          />
          <FeatureCard 
            icon={<ShieldCheck className="w-6 h-6 text-teal-600" />}
            title="Safe & Private"
            description="Messages stay on your device. You are always in control of what you communicate."
          />
        </div>
      </main>

      <footer className="mt-auto py-6 text-center text-sm text-gray-400">
        <p>CareBridge AI - Hackathon MVP</p>
        <p className="mt-1">For demonstration purposes only. Not a medical device.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="bg-teal-50 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 leading-relaxed text-sm">
        {description}
      </p>
    </div>
  );
}
