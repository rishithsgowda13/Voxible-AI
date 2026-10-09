import Link from "next/link";
import { ArrowRight, ShieldCheck, MessageSquare, HeartPulse, Sparkles, Activity, Layers } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background radial blurs */}
      <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] rounded-full bg-teal-200/40 blur-3xl -z-10"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[45%] h-[45%] rounded-full bg-cyan-100/50 blur-3xl -z-10"></div>
      
      <main className="max-w-4xl mx-auto px-6 py-12 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold mb-6 border border-teal-200 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-teal-600" />
          <span>Forge Nexus Ideathon — Speech & Hearing Accessibility</span>
        </div>

        <div className="bg-white p-4 rounded-3xl shadow-sm border border-slate-100 mb-6 inline-block">
          <HeartPulse className="w-12 h-12 text-teal-600" />
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-4">
          VoxAble <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600">AI</span>
        </h1>
        
        <p className="text-xl md:text-2xl font-semibold text-slate-700 mb-4">
          Online AI-Assisted Adaptive Communication Platform
        </p>

        <p className="text-base md:text-lg text-slate-600 max-w-2xl mb-10 leading-relaxed">
          Empowering Deaf, Hard of Hearing, and non-speaking individuals with real-time bidirectional translation, 
          sign language gloss visual cues, self-adapting AAC prioritization, and specialized hospital, classroom, and emergency workflows.
        </p>

        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto mb-16">
          <Link 
            href="/patient" 
            className="w-full sm:w-auto px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white rounded-full font-semibold text-base transition-transform hover:scale-105 hover:shadow-lg flex items-center justify-center gap-2 focus-visible:outline-teal-500 shadow-md"
          >
            Launch Assistant
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link 
            href="/professional" 
            className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-200 hover:border-teal-300 hover:bg-teal-50 text-slate-700 rounded-full font-semibold text-base transition-colors flex items-center justify-center gap-2 focus-visible:outline-teal-500 shadow-xs"
          >
            <Activity className="w-5 h-5 text-teal-600" />
            Healthcare Partner View
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-4xl text-left w-full">
          <FeatureCard 
            icon={<MessageSquare className="w-6 h-6 text-teal-600" />}
            title="Bidirectional Stream"
            description="Transcribes conversational speech with ASL sign glosses and translates user responses into natural voice synthesis."
          />
          <FeatureCard 
            icon={<Layers className="w-6 h-6 text-teal-600" />}
            title="Self-Adapting Engine"
            description="Frequently used phrases float dynamically to the top based on context, cutting navigation taps by up to 68%."
          />
          <FeatureCard 
            icon={<ShieldCheck className="w-6 h-6 text-teal-600" />}
            title="Institutional Modes"
            description="Dedicated workflows for Hospital (10-point visual pain scale), Classroom participation, and Emergency broadcasts."
          />
        </div>
      </main>

      <footer className="mt-auto py-6 text-center text-xs text-slate-400">
        <p>VoxAble AI — Online AI-Assisted Adaptive Communication Platform</p>
        <p className="mt-1">Non-clinical assistive bridge for speech and hearing accessibility.</p>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-xs border border-slate-100 hover:shadow-md transition-shadow">
      <div className="bg-teal-50 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
        {icon}
      </div>
      <h3 className="text-base font-bold text-slate-900 mb-2">{title}</h3>
      <p className="text-slate-600 leading-relaxed text-sm">
        {description}
      </p>
    </div>
  );
}
