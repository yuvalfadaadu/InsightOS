import React from 'react';
import {
  LayoutDashboard,
  Factory,
  PackageSearch,
  Landmark,
  Radar,
  Megaphone,
  TerminalSquare,
  Cpu,
  RotateCcw,
} from 'lucide-react';

export const TABS = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'operations', label: 'Operations', icon: Factory },
  { key: 'supply', label: 'Supply Chain', icon: PackageSearch },
  { key: 'strategy', label: 'Strategy', icon: Landmark },
  { key: 'risk', label: 'Risk & Solutions', icon: Radar },
  { key: 'marketing', label: 'Marketing', icon: Megaphone },
  { key: 'advisor', label: 'AI Advisor', icon: TerminalSquare },
];

export function TopBar({ companyName, overall, onRestart }) {
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between border-b border-slate-800/80 bg-slate-950/80 px-5 py-3.5 backdrop-blur-md md:px-8">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
          <Cpu size={18} />
        </div>
        <div>
          <p className="text-sm font-bold leading-none tracking-tight text-slate-100">
            Insight<span className="text-indigo-400">OS</span>
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">{companyName || 'Executive Summary Dashboard'}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-1.5 sm:flex">
          <span className="h-2 w-2 animate-pulseGlow rounded-full bg-emerald-neon" />
          <span className="font-mono-data text-xs text-slate-400">
            Health Score <span className="font-bold text-emerald-neon">{overall}%</span>
          </span>
        </div>
        <button
          onClick={onRestart}
          className="flex items-center gap-1.5 rounded-lg border border-slate-800 px-3 py-2 text-xs font-medium text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-200"
        >
          <RotateCcw size={13} /> <span className="hidden sm:inline">New Assessment</span>
        </button>
      </div>
    </header>
  );
}

export function SideNav({ active, onChange }) {
  return (
    <nav className="scrollbar-none flex gap-1.5 overflow-x-auto border-b border-slate-800/80 bg-slate-950/60 px-5 py-2.5 md:sticky md:top-[61px] md:z-10 md:flex md:flex-shrink-0 md:flex-col md:overflow-visible md:border-b-0 md:border-r md:px-3 md:py-6">
      {TABS.map((tab) => {
        const Icon = tab.icon;
        const isActive = active === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => onChange(tab.key)}
            className={`flex flex-shrink-0 items-center gap-2.5 whitespace-nowrap rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all md:w-full ${
              isActive
                ? 'bg-indigo-500/15 text-indigo-300 shadow-glow'
                : 'text-slate-500 hover:bg-slate-900/60 hover:text-slate-300'
            }`}
          >
            <Icon size={16} />
            {tab.label}
          </button>
        );
      })}
    </nav>
  );
}
