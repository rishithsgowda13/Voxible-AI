'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageSquare, Stethoscope, Settings, Info } from 'lucide-react';

export function MobileNavigation() {
  const pathname = usePathname();

  // Hide on desktop
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe z-10">
      <nav className="flex justify-around items-center h-16 px-2">
        <MobileNavItem href="/patient" current={pathname === '/patient'} icon={<MessageSquare className="w-5 h-5" />} label="Assistant" />
        <MobileNavItem href="/professional" current={pathname === '/professional'} icon={<Stethoscope className="w-5 h-5" />} label="Pro View" />
        <MobileNavItem href="/settings" current={pathname === '/settings'} icon={<Settings className="w-5 h-5" />} label="Settings" />
        <MobileNavItem href="/about" current={pathname === '/about'} icon={<Info className="w-5 h-5" />} label="About" />
      </nav>
    </div>
  );
}

function MobileNavItem({ href, current, icon, label }: { href: string; current: boolean; icon: React.ReactNode; label: string }) {
  return (
    <Link 
      href={href}
      className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${
        current ? 'text-teal-700' : 'text-gray-500 hover:text-gray-900'
      }`}
      aria-current={current ? 'page' : undefined}
    >
      <div className={`${current ? 'bg-teal-100' : ''} p-1.5 rounded-full transition-colors`}>
        {icon}
      </div>
      <span className="text-[10px] font-medium">{label}</span>
    </Link>
  );
}
