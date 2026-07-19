import React from 'react';
import { IndianRupee } from 'lucide-react';
import { StepHeader } from '../components/FormFields';

const OPTIONS = [
  { key: 'buyMachine', label: 'Buy Machine' },
  { key: 'hireWorkers', label: 'Hire Workers' },
  { key: 'marketing', label: 'Marketing' },
  { key: 'export', label: 'Export' },
  { key: 'expandFactory', label: 'Expand Factory' },
];

export default function Step13OpportunityCost({ data, update }) {
  const allocation = data.allocation;
  const total = Object.values(allocation).reduce((s, v) => s + Number(v), 0);
  const remaining = 10 - total;

  const setAlloc = (key, value) => {
    update('allocation', { ...allocation, [key]: Number(value) });
  };

  return (
    <div>
      <StepHeader
        icon={IndianRupee}
        title="Opportunity Cost Simulation"
        subtitle="Hypothetically allocate ₹10 Lakhs of capital across these growth levers."
      />
      <div className="space-y-4">
        {OPTIONS.map((opt) => (
          <div key={opt.key} className="flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
            <span className="w-40 flex-shrink-0 text-sm font-medium text-slate-200">{opt.label}</span>
            <input
              type="range"
              min={0}
              max={10}
              step={0.5}
              value={allocation[opt.key]}
              onChange={(e) => setAlloc(opt.key, e.target.value)}
              className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-slate-800 accent-indigo-500"
            />
            <span className="w-20 flex-shrink-0 text-right font-mono-data text-sm font-semibold text-indigo-400">
              ₹{allocation[opt.key]}L
            </span>
          </div>
        ))}
      </div>
      <div
        className={`mt-6 rounded-xl border p-4 text-sm font-mono-data ${
          remaining === 0
            ? 'border-emerald-neon/30 bg-emerald-neon/5 text-emerald-neon'
            : remaining < 0
            ? 'border-rose-crit/30 bg-rose-crit/5 text-rose-crit'
            : 'border-amber-warn/30 bg-amber-warn/5 text-amber-warn'
        }`}
      >
        Total Allocated: ₹{total.toFixed(1)}L / ₹10L &nbsp;·&nbsp; {remaining === 0 ? 'Fully allocated' : remaining > 0 ? `₹${remaining.toFixed(1)}L remaining` : `₹${Math.abs(remaining).toFixed(1)}L over budget`}
      </div>
    </div>
  );
}
