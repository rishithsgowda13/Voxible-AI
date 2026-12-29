'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Settings, Info, HeartPulse, MessageSquarePlus, Globe } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { Language } from '../types';

export function AppHeader() {
  const pathname = usePathname();
  const { setIsFeedbackModalOpen, language, setLanguage } = useAppContext();

  return (
    <header className="bg-emerald-800 text-white border-b border-emerald-900 shadow-md sticky top-0 z-30">
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 hover:opacity-95 transition-opacity rounded-lg focus-visible:outline-white p-1 -ml-1">
          <div className="bg-white p-2 rounded-xl text-emerald-800 shadow-sm flex items-center justify-center">
            <HeartPulse className="w-5 h-5 text-emerald-700" aria-hidden="true" />
          </div>
          <div>
            <span className="font-extrabold text-xl tracking-tight text-white">Voxible <span className="text-emerald-200">AI</span></span>
            <span className="hidden sm:inline-block ml-2.5 text-[10px] font-bold bg-emerald-900/80 text-emerald-100 px-2.5 py-0.5 rounded-full border border-emerald-700">
              Adaptive Assistant
            </span>
          </div>
        </Link>
        
        <div className="flex items-center gap-2.5 sm:gap-3">
          {/* Quick Multilingual Language Switcher */}
          <div className="flex items-center bg-emerald-900/80 border border-emerald-700 rounded-xl px-2.5 py-1 text-xs gap-1.5 shadow-2xs">
            <Globe className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              aria-label="Select voice and text language"
              className="bg-transparent text-emerald-100 font-bold focus:outline-none cursor-pointer text-xs"
            >
              <option value="en" className="bg-slate-900 text-white">English (EN)</option>
              <option value="hi" className="bg-slate-900 text-white">हिन्दी (Hindi)</option>
              <option value="kn" className="bg-slate-900 text-white">ಕನ್ನಡ (Kannada)</option>
              <option value="es" className="bg-slate-900 text-white">Español (ES)</option>
              <option value="te" className="bg-slate-900 text-white">తెలుగు (Telugu)</option>
            </select>
          </div>

          <nav className="hidden md:flex items-center gap-1.5">
            <NavLink href="/patient" current={pathname === '/patient'}>Assistant</NavLink>
            <NavLink href="/settings" current={pathname === '/settings'} icon={<Settings className="w-4 h-4" />}>Settings</NavLink>
            <NavLink href="/about" current={pathname === '/about'} icon={<Info className="w-4 h-4" />}>About</NavLink>
          </nav>

          {/* High-Contrast Feedback Button */}
          <button
            onClick={() => setIsFeedbackModalOpen(true)}
            aria-label="Open AI Adaptive Micro-Survey Feedback"
            className="min-h-[38px] px-3 sm:px-4 py-1.5 rounded-xl bg-white text-emerald-900 hover:bg-emerald-50 text-xs font-extrabold flex items-center gap-2 transition-all active:scale-95 shadow-sm border border-emerald-200 focus-visible:outline-white"
          >
            <MessageSquarePlus className="w-4 h-4 text-emerald-700" />
            <span className="hidden sm:inline">Feedback</span>
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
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
      className={`px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all focus-visible:outline-white ${
        current 
          ? 'bg-emerald-900 text-white shadow-inner border border-emerald-700' 
          : 'text-emerald-100 hover:bg-emerald-700/80 hover:text-white'
      }`}
      aria-current={current ? 'page' : undefined}
    >
      {icon}
      {children}
    </Link>
  );
}
