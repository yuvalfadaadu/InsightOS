import React from 'react';

export function ModuleCard({ title, subtitle, icon: Icon, tone = 'indigo', children, className = '' }) {
  const toneMap = {
    indigo: 'text-indigo-400 border-indigo-500/20 bg-indigo-500/10',
    emerald: 'text-emerald-neon border-emerald-neon/20 bg-emerald-neon/10',
    amber: 'text-amber-warn border-amber-warn/20 bg-amber-warn/10',
    rose: 'text-rose-crit border-rose-crit/20 bg-rose-crit/10',
  };
  return (
    <div className={`panel panel-glow p-5 md:p-6 ${className}`}>
      {(title || Icon) && (
        <div className="mb-5 flex items-center gap-3">
          {Icon && (
            <div className={`flex h-9 w-9 items-center justify-center rounded-lg border ${toneMap[tone]}`}>
              <Icon size={17} />
            </div>
          )}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wide text-slate-200">{title}</h3>
            {subtitle && <p className="text-xs text-slate-500">{subtitle}</p>}
          </div>
        </div>
      )}
      {children}
    </div>
  );
}

export function StatTile({ label, value, unit, tone = 'default', small }) {
  const toneMap = {
    default: 'text-slate-100',
    emerald: 'text-emerald-neon',
    amber: 'text-amber-warn',
    rose: 'text-rose-crit',
    indigo: 'text-indigo-400',
  };
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/50 px-4 py-3">
      <p className="label-industrial mb-1">{label}</p>
      <p className={`font-mono-data ${small ? 'text-lg' : 'text-2xl'} font-bold ${toneMap[tone]}`}>
        {value}
        {unit && <span className="ml-1 text-sm font-normal text-slate-500">{unit}</span>}
      </p>
    </div>
  );
}

export function AlertBanner({ tone = 'rose', icon: Icon, children }) {
  const toneMap = {
    rose: 'border-rose-crit/30 bg-rose-crit/8 text-rose-200 shadow-glow-rose',
    amber: 'border-amber-warn/30 bg-amber-warn/8 text-amber-100 shadow-glow-amber',
    emerald: 'border-emerald-neon/30 bg-emerald-neon/8 text-emerald-100 shadow-glow-emerald',
    indigo: 'border-indigo-500/30 bg-indigo-500/8 text-indigo-100 shadow-glow',
  };
  return (
    <div className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${toneMap[tone]}`}>
      {Icon && <Icon size={18} className="mt-0.5 flex-shrink-0" />}
      <span className="font-mono-data text-xs leading-relaxed md:text-sm">{children}</span>
    </div>
  );
}

export function Badge({ children, tone = 'indigo' }) {
  const toneMap = {
    indigo: 'text-indigo-300 bg-indigo-500/10 border-indigo-500/30',
    emerald: 'text-emerald-300 bg-emerald-neon/10 border-emerald-neon/30',
    amber: 'text-amber-200 bg-amber-warn/10 border-amber-warn/30',
    rose: 'text-rose-200 bg-rose-crit/10 border-rose-crit/30',
    slate: 'text-slate-300 bg-slate-800/50 border-slate-700',
  };
  return (
    <span className={`inline-flex items-center rounded-md border px-2 py-0.5 font-mono-data text-[10px] font-semibold uppercase tracking-wide ${toneMap[tone]}`}>
      {children}
    </span>
  );
}
