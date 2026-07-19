import React from 'react';
import { PackageSearch, TrendingUp, Clock } from 'lucide-react';
import { ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { ModuleCard, StatTile, AlertBanner, Badge } from './DashboardUI';

export default function InventoryDemandModule({ inventory, demand }) {
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
      <ModuleCard
        title="Inventory Depletion"
        subtitle="Module 3 · Raw material burn-down"
        icon={PackageSearch}
        tone="amber"
        className="xl:col-span-2"
      >
        <AlertBanner tone="amber" icon={Clock}>
          {inventory.criticalMaterial} depletes in {inventory.daysToDepletion} days. Recommended purchase: {inventory.recommendedPurchaseKg} kg.
        </AlertBanner>

        <div className="mt-5 space-y-3">
          {inventory.materials.map((m) => (
            <div key={m.name} className="rounded-lg border border-slate-800 bg-slate-950/40 p-3">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-300">{m.name}</span>
                <Badge tone={m.days <= 6 ? 'rose' : m.days <= 14 ? 'amber' : 'emerald'}>{m.days}d left</Badge>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full ${m.days <= 6 ? 'bg-rose-crit' : m.days <= 14 ? 'bg-amber-warn' : 'bg-emerald-neon'}`}
                  style={{ width: `${Math.min(100, (m.days / 30) * 100)}%` }}
                />
              </div>
              <p className="mt-1 font-mono-data text-[10px] text-slate-500">
                {m.stock.toLocaleString()} {m.unit} in stock · {m.daily}/{m.unit} per day
              </p>
            </div>
          ))}
        </div>
      </ModuleCard>

      <ModuleCard
        title="Demand Forecast"
        subtitle="Module 4 · Prophet time-series projection"
        icon={TrendingUp}
        tone="indigo"
        className="xl:col-span-3"
      >
        <div className="mb-4 flex items-center justify-between">
          <StatTile label="Remote Control Cars — Peak Spike" value="+42%" tone="emerald" small />
          <Badge tone="indigo">Diwali / Christmas Window</Badge>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={demand}>
              <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={{ stroke: '#1e293b' }} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 8 }} labelStyle={{ color: '#e2e8f0' }} />
              <Legend wrapperStyle={{ fontSize: 11, color: '#94a3b8' }} />
              <Bar dataKey="historicalSales" fill="#334155" radius={[4, 4, 0, 0]} name="Historical Sales" />
              <Line type="monotone" dataKey="forecastSales" stroke="#34d399" strokeWidth={2.5} dot={{ r: 3, fill: '#34d399' }} name="Forecast (Prophet)" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </ModuleCard>
    </div>
  );
}
