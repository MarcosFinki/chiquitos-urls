'use client';

import { SidebarTrigger, SidebarProvider } from '@/components/animate-ui/radix/sidebar';
import AppSidebar from './AppSidebar';

export default function Navbar() {
  return (
    <SidebarProvider>
      {/* Navbar visual arriba */}
      <header className="relative z-50 w-full">
        <nav className="bg-[#E2E2E2] border-b border-[#46494C] shadow-sm h-[110px] w-full">
          <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
            <SidebarTrigger className="text-[#46494C] p-2 z-50 relative" />

            <div className="flex-1 flex justify-center relative">
              <h1 className="text-[#ABABAB] text-[36px] font-semibold whitespace-nowrap">
                Chiquito&apos;s Urls
              </h1>
            </div>

            <div className="w-[40px]" />
          </div>
        </nav>
      </header>

      {/* Sidebar fuera del header para evitar espacio extra */}
      <AppSidebar />
    </SidebarProvider>
  );
}
