import React from 'react';
import { Activity } from 'lucide-react';
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from 'recharts';
import { ModuleCard } from './DashboardUI';

export default function HealthScoreModule({ health }) {
  const radarData = [
    { metric: 'Production', value: health.production },
    { metric: 'Inventory', value: health.inventory },
    { metric: 'Finance', value: health.finance },
    { metric: 'Labor', value: health.labor },
    { metric: 'Quality', value: health.quality },
  ];

  return (
    <ModuleCard title="Business Health Score" subtitle="Module 1 · Composite AI rating" icon={Activity} tone="indigo">
      <div className="grid grid-cols-1 items-center gap-6 md:grid-cols-5">
        <div className="flex flex-col items-center justify-center md:col-span-2">
          <div className="relative flex h-40 w-40 items-center justify-center">
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="44" fill="none" stroke="#1e293b" strokeWidth="8" />
              <circle
                cx="50"
                cy="50"
                r="44"
                fill="none"
                stroke="#6366f1"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={`${(health.overall / 100) * 276} 276`}
                style={{ filter: 'drop-shadow(0 0 6px rgba(99,102,241,0.7))' }}
              />
            </svg>
            <div className="text-center">
              <p className="font-mono-data text-4xl font-extrabold text-slate-50">{health.overall}%</p>
              <p className="text-[10px] uppercase tracking-widest text-slate-500">Overall</p>
            </div>
          </div>
          <div className="mt-4 grid w-full grid-cols-5 gap-1.5">
            {radarData.map((r) => (
              <div key={r.metric} className="text-center">
                <p className="font-mono-data text-xs font-bold text-indigo-300">{r.value}</p>
                <p className="text-[9px] uppercase text-slate-600">{r.metric.slice(0, 4)}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="h-72 md:col-span-3">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData} outerRadius="75%">
              <PolarGrid stroke="#1e293b" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#475569', fontSize: 10 }} />
              <Radar name="Score" dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.35} strokeWidth={2} />
              <Tooltip
                contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 8, fontFamily: 'JetBrains Mono' }}
                labelStyle={{ color: '#e2e8f0' }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </ModuleCard>
  );
}
