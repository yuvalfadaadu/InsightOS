import React from 'react';
import { Factory, ShieldAlert, AlertOctagon } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, ComposedChart } from 'recharts';
import { ModuleCard, StatTile, AlertBanner, Badge } from './DashboardUI';

const statusTone = { pass: 'bg-emerald-neon', warning: 'bg-amber-warn', critical: 'bg-rose-crit' };

export default function ProductionQualityModule({ production, quality }) {
  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
      <ModuleCard
        title="Production Analyzer"
        subtitle="Module 2 · Daily throughput vs. target"
        icon={Factory}
        tone="indigo"
        className="xl:col-span-3"
      >
        <div className="mb-5 grid grid-cols-3 gap-3">
          <StatTile label="Achieved Today" value={production.achievedToday.toLocaleString()} unit="units" />
          <StatTile label="Capacity Utilization" value={production.capacityUtilization} unit="%" tone={production.capacityUtilization > 80 ? 'emerald' : 'amber'} />
          <StatTile label="Rejection Rate" value={production.rejectionRate} unit="%" tone="rose" />
        </div>

        <div className="h-56">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={production.dailyLog}>
              <CartesianGrid stroke="#1e293b" strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="day" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={{ stroke: '#1e293b' }} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #334155', borderRadius: 8 }} labelStyle={{ color: '#e2e8f0' }} />
              <Bar dataKey="output" fill="#6366f1" radius={[4, 4, 0, 0]} name="Output (units)" />
              <Line type="monotone" dataKey="target" stroke="#f59e0b" strokeWidth={2} dot={false} name="Target" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        <div className="mt-5">
          <AlertBanner tone="rose" icon={AlertOctagon}>
            AI ALERT — {production.alert}
          </AlertBanner>
        </div>
      </ModuleCard>

      <ModuleCard
        title="Quality Prediction"
        subtitle="Module 9 · Defect risk log grid"
        icon={ShieldAlert}
        tone="rose"
        className="xl:col-span-2"
      >
        <div className="mb-4 grid grid-cols-2 gap-3">
          <StatTile label="Predicted Defect Rate" value={quality.predictedDefectRate} unit="%" tone="rose" small />
          <StatTile label="QA Protocol" value={quality.qaProtocol} small />
        </div>
        <p className="label-industrial">Batch Risk Grid</p>
        <div className="grid grid-cols-6 gap-1.5">
          {quality.grid.map((cell) => (
            <div
              key={cell.id}
              title={`${cell.batch} · ${cell.station} · risk ${cell.risk}%`}
              className={`aspect-square rounded-sm ${statusTone[cell.status]} opacity-80 transition-opacity hover:opacity-100`}
            />
          ))}
        </div>
        <div className="mt-3 flex items-center gap-4 text-[10px] text-slate-500">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-emerald-neon" /> Pass</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-amber-warn" /> Warning</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-rose-crit" /> Critical</span>
        </div>
        <div className="mt-4">
          <Badge tone="rose">Failure Mode: {quality.failureMode}</Badge>
        </div>
      </ModuleCard>
    </div>
  );
}
