import React from 'react';
import { LayoutGrid } from 'lucide-react';
import { StepHeader, SliderField } from '../components/FormFields';

export default function Step12FactorsAudit({ data, update }) {
  return (
    <div>
      <StepHeader
        icon={LayoutGrid}
        title="Factors of Production Audit"
        subtitle="Self-assess the four classical factors of production on a 1–10 scale."
      />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <div className="panel p-5">
          <SliderField label="Land Efficiency" value={data.landEfficiency} onChange={(v) => update('landEfficiency', v)} min={1} max={10} unit="/10" />
        </div>
        <div className="panel p-5">
          <SliderField label="Labor Skill Threshold" value={data.laborSkill} onChange={(v) => update('laborSkill', v)} min={1} max={10} unit="/10" />
        </div>
        <div className="panel p-5">
          <SliderField label="Capital Tech Level" value={data.capitalTech} onChange={(v) => update('capitalTech', v)} min={1} max={10} unit="/10" />
        </div>
        <div className="panel p-5">
          <SliderField label="Entrepreneurship / Innovation" value={data.entrepreneurship} onChange={(v) => update('entrepreneurship', v)} min={1} max={10} unit="/10" />
        </div>
      </div>
    </div>
  );
}
