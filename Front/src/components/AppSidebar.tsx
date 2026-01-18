'use client';

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/animate-ui/radix/sidebar';
import { Home, User, List, Settings, LogOut } from 'lucide-react';
import { Avatar } from '@/components/ui/avatar';
import { useRouter } from 'next/navigation';

export default function AppSidebar() {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('token');
    router.push('/login');
  };

  return (
    <Sidebar collapsible="offcanvas" className="z-[9999]">
      <SidebarHeader />
      <SidebarContent>
        <SidebarMenu>
          {[
            { label: 'Inicio', href: '/', icon: Home },
            { label: 'Perfil', href: '/perfil', icon: User },
            { label: 'Mis URLs', href: '/urls', icon: List },
            { label: 'Ajustes', href: '/ajustes', icon: Settings },
          ].map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton asChild>
                <a href={item.href} className="flex items-center gap-2">
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </a>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}

          <SidebarMenuItem>
            <SidebarMenuButton onClick={handleLogout} className="text-red-500">
              <LogOut className="h-4 w-4" />
              <span>Cerrar sesión</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center gap-2 p-2">
          <Avatar src="/avatar.jpg" name="Marcos" />
          <span className="text-sm">Marcos</span>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
