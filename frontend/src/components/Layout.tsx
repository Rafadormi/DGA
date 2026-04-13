import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useStore } from '../store/useStore';
import { 
  LayoutDashboard, 
  MessageSquare, 
  ClipboardList, 
  Truck, 
  Package, 
  Users, 
  Settings,
  Menu,
  X,
  Bell
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function Layout() {
  const { profile, setProfile, messages } = useStore();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const waitingMessages = messages.filter(m => m.status === 'waiting').length;

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, roles: ['DO'] },
    { path: '/fila', label: 'Fila de Atendimento', icon: MessageSquare, roles: ['DO', 'AT'], badge: waitingMessages },
    { path: '/pedidos', label: 'Pedidos', icon: ClipboardList, roles: ['DO', 'AT'] },
    { path: '/entregas', label: 'Entregas', icon: Truck, roles: ['DO', 'EN'] },
    { path: '/estoque', label: 'Estoque', icon: Package, roles: ['DO', 'SP'] },
    { path: '/clientes', label: 'Clientes', icon: Users, roles: ['DO', 'AT'] },
    { path: '/configuracoes', label: 'Configurações', icon: Settings, roles: ['DO'] },
  ];

  const visibleNavItems = navItems.filter(item => item.roles.includes(profile));

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-[#1e3a5f] text-white transform transition-transform duration-200 ease-in-out md:relative md:translate-x-0",
        isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex items-center justify-between h-16 px-4 border-b border-white/10 bg-white">
          <div className="flex items-center gap-2 font-bold text-lg">
            <img src="https://i.ibb.co/7dmYrCnx/logodanielle-sf-Modus.png" alt="Logo" className="h-10 object-contain" />
          </div>
          <button className="md:hidden text-gray-800" onClick={() => setIsMobileMenuOpen(false)}>
            <X size={24} />
          </button>
        </div>
        
        <nav className="p-4 space-y-1">
          {visibleNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  "flex items-center justify-between px-3 py-2.5 rounded-lg transition-colors",
                  isActive 
                    ? "bg-white/10 text-white font-medium" 
                    : "text-gray-300 hover:bg-white/5 hover:text-white"
                )}
              >
                <div className="flex items-center gap-3">
                  <Icon size={20} />
                  <span>{item.label}</span>
                </div>
                {item.badge > 0 && (
                  <span className="bg-red-500 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden p-2 -ml-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
            <h1 className="text-xl font-semibold text-gray-800 hidden sm:block">
              {visibleNavItems.find(i => i.path === location.pathname)?.label || 'Danielle Gás e Água'}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative">
              <Bell size={20} className="text-gray-600" />
              {waitingMessages > 0 && (
                <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse" />
              )}
            </div>
            
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500 hidden sm:block">Perfil:</span>
              <select 
                value={profile}
                onChange={(e) => setProfile(e.target.value as any)}
                className="bg-gray-100 border-none text-sm rounded-lg focus:ring-2 focus:ring-[#1e3a5f] py-1.5 pl-3 pr-8"
              >
                <option value="DO">Dono (DO)</option>
                <option value="AT">Atendente (AT)</option>
                <option value="SP">Separador (SP)</option>
                <option value="EN">Entregador (EN)</option>
              </select>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-gray-50 p-4 md:p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
