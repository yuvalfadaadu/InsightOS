import React from 'react';
import { Radar, Wrench, AlertTriangle } from 'lucide-react';
import { ModuleCard, Badge } from './DashboardUI';

const severityTone = { critical: 'rose', warning: 'amber', low: 'emerald' };
const severityIconClass = { critical: 'text-rose-crit', warning: 'text-amber-warn', low: 'text-emerald-neon' };
const severityBarClass = { critical: 'bg-rose-crit', warning: 'bg-amber-warn', low: 'bg-emerald-neon' };

export default function RiskSolutionModule({ risks, solutions }) {
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
      <ModuleCard title="Risk Analyzer" subtitle="Module 7 · Real-time threat signals" icon={Radar} tone="rose" className="xl:col-span-2">
        <div className="space-y-3">
          {risks.map((r) => (
            <div key={r.id} className="rounded-lg border border-slate-800 bg-slate-950/40 p-3.5">
              <div className="mb-1.5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <AlertTriangle size={13} className={severityIconClass[r.severity]} />
                  <span className="text-xs font-bold text-slate-200">{r.title}</span>
                </div>
                <Badge tone={severityTone[r.severity]}>{r.severity}</Badge>
              </div>
              <p className="font-mono-data text-xs leading-relaxed text-slate-500">{r.detail}</p>
              <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full ${severityBarClass[r.severity]}`}
                  style={{ width: `${r.probability}%` }}
                />
              </div>
              <p className="mt-1 text-right font-mono-data text-[10px] text-slate-600">{r.probability}% probability</p>
            </div>
          ))}
        </div>
      </ModuleCard>

      <ModuleCard title="Solution Generator" subtitle="Module 8 · Prescriptive options matrix" icon={Wrench} tone="indigo" className="xl:col-span-3">
        <div className="space-y-3">
          {solutions.map((s, i) => (
            <div key={s.option} className="rounded-lg border border-slate-800 bg-slate-950/40 p-4">
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-bold text-slate-100">
                  Option {i + 1}: {s.option}
                </p>
                <Badge tone={s.risk === 'Low' ? 'emerald' : s.risk === 'Medium' ? 'amber' : 'rose'}>Risk: {s.risk}</Badge>
              </div>
              <p className="mb-3 text-xs text-slate-500">Targets: {s.problem}</p>
              <div className="grid grid-cols-3 gap-2 font-mono-data text-xs">
                <div className="rounded-md bg-slate-900/60 px-2.5 py-2">
                  <p className="text-slate-600">Cost</p>
                  <p className="font-semibold text-slate-200">₹{s.cost.toLocaleString('en-IN')}</p>
                </div>
                <div className="rounded-md bg-slate-900/60 px-2.5 py-2">
                  <p className="text-slate-600">Confidence</p>
                  <p className="font-semibold text-indigo-300">{s.confidence}%</p>
                </div>
                <div className="rounded-md bg-slate-900/60 px-2.5 py-2">
                  <p className="text-slate-600">Savings</p>
                  <p className="font-semibold text-emerald-neon">₹{s.savings.toLocaleString('en-IN')}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ModuleCard>
    </div>
  );
}
