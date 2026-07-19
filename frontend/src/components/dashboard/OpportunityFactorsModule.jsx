import React from 'react';
import { Landmark, LayoutGrid, Trophy, MapPin, Users2 } from 'lucide-react';
import { ModuleCard, Badge } from './DashboardUI';

export default function OpportunityFactorsModule({ opportunities, factors }) {
  const top = opportunities[0];

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
      <ModuleCard
        title="Opportunity Cost Matrix"
        subtitle="Module 5 · ₹10L simulated capital allocation ranking"
        icon={Landmark}
        tone="emerald"
        className="xl:col-span-3"
      >
        <div className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-neon/25 bg-emerald-neon/5 p-4">
          <Trophy className="mt-0.5 flex-shrink-0 text-emerald-neon" size={20} />
          <div>
            <p className="text-sm font-bold text-emerald-200">
              Top Ranked: {top.label} <span className="font-mono-data text-emerald-neon">({top.score}/100)</span>
            </p>
            <p className="mt-1 font-mono-data text-xs leading-relaxed text-slate-400">{top.rationale}</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500">
                <th className="py-2 pr-3 font-semibold uppercase tracking-wide">Option</th>
                <th className="py-2 pr-3 font-semibold uppercase tracking-wide">Alloc.</th>
                <th className="py-2 pr-3 font-semibold uppercase tracking-wide">ROI</th>
                <th className="py-2 pr-3 font-semibold uppercase tracking-wide">Payback</th>
                <th className="py-2 pr-3 font-semibold uppercase tracking-wide">Vol. ↑</th>
                <th className="py-2 font-semibold uppercase tracking-wide">Score</th>
              </tr>
            </thead>
            <tbody className="font-mono-data">
              {opportunities.map((o, i) => (
                <tr key={o.key} className={`border-b border-slate-900 ${i === 0 ? 'bg-emerald-neon/5' : ''}`}>
                  <td className="py-2.5 pr-3 font-sans text-slate-200">{o.label}</td>
                  <td className="py-2.5 pr-3 text-slate-400">₹{o.allocatedLakhs}L</td>
                  <td className="py-2.5 pr-3 text-slate-300">{o.roi}%</td>
                  <td className="py-2.5 pr-3 text-slate-300">{o.paybackMonths}mo</td>
                  <td className="py-2.5 pr-3 text-slate-300">+{o.volumeIncrease}%</td>
                  <td className="py-2.5">
                    <Badge tone={i === 0 ? 'emerald' : i < 2 ? 'indigo' : 'slate'}>{o.score}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ModuleCard>

      <ModuleCard
        title="Factors of Production"
        subtitle="Module 6 · Structural efficiency audit"
        icon={LayoutGrid}
        tone="indigo"
        className="xl:col-span-2"
      >
        <div className="space-y-4">
          <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3.5">
            <div className="mb-1.5 flex items-center gap-2">
              <MapPin size={14} className="text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-wide text-slate-300">Land · {factors.land.score}/10</span>
            </div>
            <p className="font-mono-data text-xs leading-relaxed text-slate-400">{factors.land.recommendation}</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3.5">
            <div className="mb-1.5 flex items-center gap-2">
              <Users2 size={14} className="text-indigo-400" />
              <span className="text-xs font-bold uppercase tracking-wide text-slate-300">Labor · {factors.labor.score}/10</span>
            </div>
            <p className="font-mono-data text-xs leading-relaxed text-slate-400">{factors.labor.recommendation}</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3.5">
            <div className="mb-1.5 flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wide text-slate-300">Capital · {factors.capital.score}/10</span>
              <Badge tone="slate">{factors.capital.automationTier}</Badge>
            </div>
            <p className="font-mono-data text-xs leading-relaxed text-slate-400">{factors.capital.recommendation}</p>
          </div>
          <div className="rounded-lg border border-slate-800 bg-slate-950/40 p-3.5">
            <span className="text-xs font-bold uppercase tracking-wide text-slate-300">Entrepreneurship · {factors.entrepreneurship.score}/10</span>
            <p className="mt-1.5 font-mono-data text-xs leading-relaxed text-slate-400">{factors.entrepreneurship.recommendation}</p>
          </div>
        </div>
      </ModuleCard>
    </div>
  );
}
