import React from 'react';
import { Gauge } from 'lucide-react';
import { StepHeader, FieldGrid, TextField, ChipSelect } from '../components/FormFields';
import { LATENCY_CAUSES } from '../data/initialFormData';

export default function Step05Production({ data, update }) {
  return (
    <div>
      <StepHeader icon={Gauge} title="Production" subtitle="Set your throughput targets and downtime signals." />
      <FieldGrid>
        <TextField label="Daily Target" type="number" value={data.dailyTarget} onChange={(v) => update('dailyTarget', v)} suffix="units/day" />
        <TextField label="Monthly Target" type="number" value={data.monthlyTarget} onChange={(v) => update('monthlyTarget', v)} suffix="units/mo" />
        <TextField label="Avg Downtime" type="number" value={data.downtimeHours} onChange={(v) => update('downtimeHours', v)} suffix="hrs/day" />
      </FieldGrid>
      <div className="mt-6">
        <ChipSelect label="Primary Latency Cause" options={LATENCY_CAUSES} selected={data.latencyCause} onToggle={(v) => update('latencyCause', v)} multi={false} />
      </div>
    </div>
  );
}
