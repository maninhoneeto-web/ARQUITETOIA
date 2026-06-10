/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Building2, 
  LayoutDashboard, 
  Users, 
  Compass, 
  Sparkles, 
  FileText, 
  DollarSign, 
  Settings, 
  Menu, 
  X, 
  Layers, 
  ChevronLeft, 
  ChevronRight,
  ShieldCheck,
  Smartphone
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  credits: number;
}

export default function Sidebar({ activeTab, setActiveTab, credits }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Painel Geral', icon: LayoutDashboard },
    { id: 'clients', label: 'Clientes (CRM)', icon: Users },
    { id: 'editor', label: 'Prancheta Humana 2D/3D', icon: Compass },
    { id: 'render-ia', label: 'Fachadas & Interiores', icon: Sparkles },
    { id: 'budget-pdf', label: 'Memorial & PDF', icon: FileText },
    { id: 'financial', label: 'Saúde & Créditos', icon: DollarSign },
  ];

  const handleNav = (id: string) => {
    setActiveTab(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* Mobile Header / Quick top bar */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-brand-dark/95 border-b border-white/5 sticky top-0 z-40 backdrop-blur">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-brand-gold flex items-center justify-center">
            <Building2 className="h-4 w-4 text-brand-dark" />
          </div>
          <span className="font-display font-medium text-sm tracking-widest text-brand-gold">
            ARQUITETO <span className="text-white">AI</span>
          </span>
        </div>
        <button 
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-1 rounded text-gray-400 hover:text-white"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Backdrop for mobile */}
      {mobileOpen && (
        <div 
          className="fixed inset-0 bg-black/60 z-45 md:hidden backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Desktop & Mobile Sidebar Container */}
      <aside 
        className={`fixed top-0 bottom-0 left-0 z-50 bg-brand-dark border-r border-white/5 transition-all duration-300 flex flex-col
          ${mobileOpen ? 'translate-x-0 w-64' : '-translate-x-full md:translate-x-0'}
          ${collapsed ? 'md:w-20' : 'md:w-64'}
        `}
      >
        {/* Upper Brand Section */}
        <div className="p-5 flex items-center justify-between border-b border-white/5">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="h-9 w-9 shrink-0 rounded bg-brand-gold flex items-center justify-center shadow-lg shadow-brand-gold/10 grid place-items-center">
              <Building2 className="h-5 w-5 text-brand-dark" />
            </div>
            {!collapsed && (
              <span className="font-display font-bold text-lg tracking-wider text-brand-gold whitespace-nowrap">
                ARQUITETO <span className="text-white">AI</span>
                <span className="ml-1 text-[10px] bg-brand-gold/25 text-brand-gold px-1.5 py-0.5 rounded uppercase font-sans tracking-normal font-medium">PRO</span>
              </span>
            )}
          </div>
          <button 
            onClick={() => setCollapsed(!collapsed)}
            className="hidden md:flex p-1.5 rounded-full hover:bg-white/5 text-gray-400 hover:text-white cursor-pointer"
          >
            {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
          </button>
        </div>

        {/* User Credits Meter */}
        {!collapsed ? (
          <div className="mx-4 mt-5 p-4 rounded-lg bg-brand-charcoal border border-white/5">
            <div className="flex items-center justify-between text-xs text-gray-400 mb-1.5">
              <span>Créditos de Geração</span>
              <span className="font-mono text-brand-gold font-bold">{credits} disp.</span>
            </div>
            <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-brand-gold to-amber-500 transition-all duration-500"
                style={{ width: `${Math.min(100, (credits / 150) * 100)}%` }}
              />
            </div>
            <p className="text-[10px] text-gray-500 mt-2">
              Consumo: Planta = 5 | Render = 2
            </p>
          </div>
        ) : (
          <div className="flex flex-col items-center mt-5">
            <div className="h-8 w-8 rounded-full bg-brand-charcoal border border-brand-gold/20 flex items-center justify-center relative cursor-pointer" title={`${credits} Créditos disponíveis`}>
              <Sparkles className="h-4 w-4 text-brand-gold" />
            </div>
          </div>
        )}

        {/* Menu Navigation */}
        <nav className="flex-1 px-3 mt-4 space-y-1.5 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNav(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-lg text-sm font-medium transition-all group relative cursor-pointer
                  ${isActive 
                    ? 'bg-brand-gold/10 text-brand-gold border-l-2 border-brand-gold' 
                    : 'text-gray-400 hover:bg-white/5 hover:text-white border-l-2 border-transparent'
                  }
                `}
              >
                <Icon className={`h-[18px] w-[18px] transition-colors ${isActive ? 'text-brand-gold' : 'text-gray-400 group-hover:text-white'}`} />
                {(!collapsed || mobileOpen) && (
                  <span className="truncate whitespace-nowrap">{item.label}</span>
                )}
                
                {/* Collapsed tooltip */}
                {collapsed && !mobileOpen && (
                  <div className="absolute left-16 scale-0 group-hover:scale-100 bg-[#12131a] border border-white/10 text-xs text-white px-2.5 py-1.5 rounded-md transition-all shadow-xl z-50 whitespace-nowrap pointer-events-none">
                    {item.label}
                  </div>
                )}
              </button>
            );
          })}
        </nav>

        {/* Lower Architect Profile Section */}
        <div className="p-4 border-t border-white/5 bg-brand-charcoal/50">
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="h-9 w-9 shrink-0 rounded-full bg-brand-gold/20 border border-brand-gold/40 flex items-center justify-center text-xs text-brand-gold font-bold">
              AS
            </div>
            {(!collapsed || mobileOpen) && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-white truncate">Arquiteto Senior</p>
                <p className="text-[10px] text-gray-500 truncate">maninhoneeto@gmail.com</p>
              </div>
            )}
          </div>
          {!collapsed && (
            <div className="mt-2.5 pt-2 border-t border-white/5 flex items-center justify-center gap-2 text-[10px] text-gray-500">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-gold" />
              <span>SaaS Licenciado Premium</span>
            </div>
          )}
        </div>
      </aside>

      {/* Offset content element placeholder for desktop spacing */}
      <div className={`hidden md:block shrink-0 transition-all duration-300 ${collapsed ? 'w-20' : 'w-64'}`} />
    </>
  );
}
