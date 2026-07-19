import React from 'react';
import { Megaphone, Sparkles, TrendingUp } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ModuleCard, StatTile, Badge } from './DashboardUI';

export default function MarketingModule({ ppc }) {
  const latest = ppc.weeks[ppc.weeks.length - 1];
  const first = ppc.weeks[0];

  return (
    <ModuleCard title="Digital PPC Marketing Performance Engine" subtitle="Module 10 · E-commerce ad spend optimization" icon={Megaphone} tone="indigo">
      <div className="mb-5 grid grid-cols-3 gap-3">
        <StatTile
          label="Customer Acquisition Cost"
          value={`₹${latest.cac}`}
          tone={latest.cac < first.cac ? 'emerald' : 'rose'}
          small
        />
        <StatTile label="Click-Through Rate" value={`${latest.ctr}%`} tone="indigo" small />
        <StatTile label="Return on Ad Spend" value={`${latest.roas}x`} tone="emerald" small />
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={ppc.weeks}>
            <defs>
              <linearGradient id="roasGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#34d399" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#34d399" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="cacGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="week" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={{ stroke: '#1e293b' }} tickLine={false} />
            <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 8 }} labelStyle={{ color: '#e2e8f0' }} />
            <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
            <Area type="monotone" dataKey="cac" stroke="#f43f5e" fill="url(#cacGrad)" strokeWidth={2} name="CAC (₹)" />
            <Area type="monotone" dataKey="roas" stroke="#34d399" fill="url(#roasGrad)" strokeWidth={2} name="ROAS (x)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-5 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4">
        <div className="mb-3 flex items-center gap-2">
          <Sparkles size={16} className="text-indigo-400" />
          <p className="text-xs font-bold uppercase tracking-wide text-indigo-300">AI Market Scraper — Demand Signals</p>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {ppc.scraperInsights.map((s) => (
            <div key={s.category} className="flex items-start gap-2 rounded-lg bg-slate-950/50 p-3">
              <TrendingUp size={15} className="mt-0.5 flex-shrink-0 text-emerald-neon" />
              <div>
                <p className="text-xs font-semibold text-slate-200">
                  {s.category} <Badge tone="emerald">{s.trend}</Badge>
                </p>
                <p className="mt-1 font-mono-data text-[11px] text-slate-500">{s.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </ModuleCard>
  );
}
