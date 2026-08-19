import React from 'react';
import { 
  Gauge, 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  Bot, 
  Settings, 
  Code2,
  Lock
} from 'lucide-react';
import { UserSession } from '../types';

export type TabType = 'home' | 'live' | 'dtc' | 'tests' | 'ai' | 'settings' | 'source';

interface SidebarProps {
  currentTab: TabType;
  onSelectTab: (tab: TabType) => void;
  session: UserSession;
  dtcCount: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  currentTab, 
  onSelectTab, 
  session,
  dtcCount
}) => {
  const tabs = [
    {
      id: 'home' as TabType,
      label: 'Главная',
      icon: Gauge,
      badge: null
    },
    {
      id: 'live' as TabType,
      label: 'Датчики (PID)',
      icon: Activity,
      badge: 'LIVE'
    },
    {
      id: 'dtc' as TabType,
      label: 'Ошибки (DTC)',
      icon: AlertTriangle,
      badge: dtcCount > 0 ? `${dtcCount}` : null,
      badgeColor: dtcCount > 0 ? 'bg-red-500/20 text-red-400 border-red-500/40' : undefined
    },
    {
      id: 'tests' as TabType,
      label: 'Тесты готовности',
      icon: CheckCircle2,
      badge: null
    },
    {
      id: 'ai' as TabType,
      label: 'ИИ Помощник',
      icon: Bot,
      badge: 'AI'
    },
    {
      id: 'settings' as TabType,
      label: 'Настройки',
      icon: Settings,
      badge: null
    }
  ];

  if (session.features.canViewSource || session.role === 'admin') {
    tabs.push({
      id: 'source' as TabType,
      label: 'Исходный код',
      icon: Code2,
      badge: 'ADMIN',
      badgeColor: 'bg-amber-500/20 text-amber-300 border-amber-500/40'
    });
  }

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 border-r border-slate-800 bg-[#0E1626] p-4 shrink-0">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2">
          Навигация
        </div>
        <nav className="space-y-1.5 flex-1">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = currentTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`sidebar-tab-${tab.id}`}
                onClick={() => onSelectTab(tab.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-cyan-600/20 to-blue-600/10 text-cyan-400 border border-cyan-500/30 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span>{tab.label}</span>
                </div>

                {tab.badge && (
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md border ${tab.badgeColor || 'bg-cyan-950/80 text-cyan-400 border-cyan-800/60'}`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Quick Activation Banner in sidebar for guest */}
        {session.role === 'guest' && (
          <div className="mt-4 p-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-400 space-y-2">
            <div className="flex items-center gap-2 font-semibold text-slate-200">
              <Lock className="w-4 h-4 text-amber-400" />
              <span>Режим «Гость»</span>
            </div>
            <p className="text-[11px] leading-relaxed">
              Стирание кодов и расширенные тесты доступны после ввода кода активации.
            </p>
          </div>
        )}
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B1220]/95 backdrop-blur-lg border-t border-slate-800 flex items-center justify-around px-2 py-2">
        {tabs.slice(0, 5).map(tab => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              id={`mobile-tab-${tab.id}`}
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-lg text-[10px] font-medium transition-all relative ${
                isActive ? 'text-cyan-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span>{tab.label}</span>
              {tab.badge && dtcCount > 0 && tab.id === 'dtc' && (
                <span className="absolute top-0 right-2 w-2 h-2 rounded-full bg-red-500 animate-ping" />
              )}
            </button>
          );
        })}
        {/* Settings button for mobile */}
        <button
          id="mobile-tab-settings"
          onClick={() => onSelectTab('settings')}
          className={`flex flex-col items-center gap-1 py-1 px-2.5 rounded-lg text-[10px] font-medium transition-all ${
            currentTab === 'settings' || currentTab === 'source' ? 'text-cyan-400' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Settings className="w-5 h-5" />
          <span>Опции</span>
        </button>
      </div>
    </>
  );
};
