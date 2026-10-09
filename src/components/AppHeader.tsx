'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Activity, Settings, HeartPulse, Info } from 'lucide-react';

export function AppHeader() {
  const pathname = usePathname();

  return (
    <header className="bg-white border-b border-teal-100 shadow-sm sticky top-0 z-10">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-teal-700 hover:text-teal-800 transition-colors rounded-lg focus-visible:outline-teal-500 p-1 -ml-1">
          <div className="bg-teal-100 p-1.5 rounded-md">
            <Activity className="w-6 h-6 text-teal-600" aria-hidden="true" />
          </div>
          <span className="font-semibold text-lg tracking-tight">CareBridge AI</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-1">
          <NavLink href="/patient" current={pathname === '/patient'}>Assistant</NavLink>
          <NavLink href="/professional" current={pathname === '/professional'}>Professional</NavLink>
          <NavLink href="/settings" current={pathname === '/settings'} icon={<Settings className="w-4 h-4" />}>Settings</NavLink>
          <NavLink href="/about" current={pathname === '/about'} icon={<Info className="w-4 h-4" />}>About</NavLink>
        </nav>
      </div>
    </header>
  );
}

function NavLink({ href, current, children, icon }: { href: string; current: boolean; children: React.ReactNode, icon?: React.ReactNode }) {
  return (
    <Link 
      href={href} 
      className={`px-3 py-2 rounded-md text-sm font-medium flex items-center gap-2 transition-colors focus-visible:outline-teal-500 ${
        current 
          ? 'bg-teal-50 text-teal-800' 
          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
      }`}
      aria-current={current ? 'page' : undefined}
    >
      {icon}
      {children}
    </Link>
  );
}
