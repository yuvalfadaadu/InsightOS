import React from 'react';
import { LineChart } from 'lucide-react';
import { StepHeader, FieldGrid, TextField, SelectField, SliderField } from '../components/FormFields';
import { SEASONAL_INDICES } from '../data/initialFormData';

export default function Step07Sales({ data, update }) {
  const setSplit = (key, value) => {
    const rest = 100 - value;
    const others = ['onlinePct', 'dealerPct', 'exportPct'].filter((k) => k !== key);
    const currentOthersTotal = others.reduce((s, k) => s + data[k], 0) || 1;
    const next = { ...data, [key]: value };
    others.forEach((k) => {
      next[k] = Math.round((data[k] / currentOthersTotal) * rest);
    });
    update('onlinePct', next.onlinePct);
    update('dealerPct', next.dealerPct);
    update('exportPct', next.exportPct);
  };

  return (
    <div>
      <StepHeader icon={LineChart} title="Sales & Marketing Channel Split" subtitle="Revenue, top sellers, and channel distribution." />
      <FieldGrid>
        <TextField label="Monthly Revenue" type="number" value={data.monthlyRevenue} onChange={(v) => update('monthlyRevenue', v)} suffix="₹" />
        <TextField label="Top Sellers" value={data.topSellers} onChange={(v) => update('topSellers', v)} placeholder="e.g. Remote Control Cars" />
        <SelectField label="Seasonal Holiday Index" value={data.seasonalIndex} onChange={(v) => update('seasonalIndex', v)} options={SEASONAL_INDICES} />
      </FieldGrid>
      <div className="mt-6 space-y-5 rounded-xl border border-slate-800 bg-slate-900/40 p-5">
        <p className="label-industrial mb-0">Channel Split (auto-balances to 100%)</p>
        <SliderField label="Online Sales" value={data.onlinePct} onChange={(v) => setSplit('onlinePct', v)} />
        <SliderField label="Dealer Sales" value={data.dealerPct} onChange={(v) => setSplit('dealerPct', v)} />
        <SliderField label="Export" value={data.exportPct} onChange={(v) => setSplit('exportPct', v)} />
      </div>
    </div>
  );
}
