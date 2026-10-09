'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Settings, Info, HeartPulse, MessageSquarePlus } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export function AppHeader() {
  const pathname = usePathname();
  const { setIsFeedbackModalOpen } = useAppContext();

  return (
    <header className="bg-white border-b border-teal-100 shadow-xs sticky top-0 z-30">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 text-teal-700 hover:text-teal-800 transition-colors rounded-lg focus-visible:outline-teal-500 p-1 -ml-1">
          <div className="bg-gradient-to-tr from-teal-600 to-teal-400 p-1.5 rounded-lg text-white shadow-xs">
            <HeartPulse className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <span className="font-extrabold text-lg tracking-tight text-slate-900">VoxAble <span className="text-teal-600">AI</span></span>
            <span className="hidden sm:inline-block ml-2 text-[10px] font-semibold bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full border border-teal-200">
              Online Adaptive
            </span>
          </div>
        </Link>
        
        <div className="flex items-center gap-2">
          <nav className="hidden md:flex items-center gap-1">
            <NavLink href="/patient" current={pathname === '/patient'}>Assistant</NavLink>
            <NavLink href="/professional" current={pathname === '/professional'}>Partner / Clinician</NavLink>
            <NavLink href="/settings" current={pathname === '/settings'} icon={<Settings className="w-4 h-4" />}>Settings</NavLink>
            <NavLink href="/about" current={pathname === '/about'} icon={<Info className="w-4 h-4" />}>About</NavLink>
          </nav>

          {/* Permanent High-Contrast Feedback Button */}
          <button
            onClick={() => setIsFeedbackModalOpen(true)}
            aria-label="Open AI Adaptive Micro-Survey Feedback"
            className="min-h-[40px] px-3.5 py-1.5 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 text-xs font-bold flex items-center gap-1.5 transition-all active:scale-95 shadow-2xs hover:shadow-xs focus-visible:outline-purple-500"
          >
            <MessageSquarePlus className="w-4 h-4 text-purple-600" />
            <span className="hidden sm:inline">Feedback</span>
            <span className="w-2 h-2 rounded-full bg-purple-600"></span>
          </button>
        </div>
      </div>
    </header>
  );
}

function NavLink({ href, current, children, icon }: { href: string; current: boolean; children: React.ReactNode, icon?: React.ReactNode }) {
  return (
    <Link 
      href={href} 
      className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors focus-visible:outline-teal-500 ${
        current 
          ? 'bg-teal-50 text-teal-800 border border-teal-100' 
          : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
      }`}
      aria-current={current ? 'page' : undefined}
    >
      {icon}
      {children}
    </Link>
  );
}
