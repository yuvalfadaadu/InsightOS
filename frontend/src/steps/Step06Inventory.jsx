import React from 'react';
import { Boxes } from 'lucide-react';
import { StepHeader, FieldGrid, TextField, ToggleField } from '../components/FormFields';

export default function Step06Inventory({ data, update }) {
  return (
    <div>
      <StepHeader icon={Boxes} title="Inventory" subtitle="Granular raw-material levels and supplier lead times." />
      <FieldGrid>
        <TextField label="Plastic Stock" type="number" value={data.plasticKg} onChange={(v) => update('plasticKg', v)} suffix="kg" />
        <TextField label="Wood Stock" type="number" value={data.woodKg} onChange={(v) => update('woodKg', v)} suffix="kg" />
        <TextField label="Paint Stock" type="number" value={data.paintLiters} onChange={(v) => update('paintLiters', v)} suffix="L" />
        <TextField label="Packaging Stock" type="number" value={data.packagingUnits} onChange={(v) => update('packagingUnits', v)} suffix="units" />
        <TextField label="Supplier Lead Time" type="number" value={data.supplierLeadTime} onChange={(v) => update('supplierLeadTime', v)} suffix="days" />
      </FieldGrid>
      <div className="mt-6">
        <ToggleField
          label="Enable Depletion Alarms"
          hint="Get flagged when a raw material is projected to run out within lead-time window."
          value={data.depletionAlarm}
          onChange={(v) => update('depletionAlarm', v)}
        />
      </div>
    </div>
  );
}
