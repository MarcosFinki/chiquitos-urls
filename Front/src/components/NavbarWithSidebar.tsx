'use client';

import {
  SidebarProvider,
  SidebarTrigger,
} from '@/components/animate-ui/radix/sidebar';
import AppSidebar from './AppSidebar';

export default function NavbarWithSidebar({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 z-50 w-full h-[110px] bg-[#E2E2E2] border-b border-[#46494C] shadow-sm flex items-center px-6">
        <SidebarTrigger className="text-[#46494C] p-2 mr-4" />
        <h1 className="text-[#ABABAB] text-[36px] font-semibold whitespace-nowrap">
          Chiquito&apos;s Urls
        </h1>
      </header>

      {/* SIDEBAR (fuera del header, overlay total) */}
      <AppSidebar />

      {/* CONTENIDO PRINCIPAL */}
      <main className="pt-[110px] px-4 min-h-screen bg-[#E2E2E2]">
        {children}
      </main>
    </SidebarProvider>
  );
}
