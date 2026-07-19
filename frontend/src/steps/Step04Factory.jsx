import React from 'react';
import { Building2 } from 'lucide-react';
import { StepHeader, FieldGrid, TextField, SelectField, SliderField } from '../components/FormFields';
import { AUTOMATION_TIERS } from '../data/initialFormData';

export default function Step04Factory({ data, update }) {
  return (
    <div>
      <StepHeader icon={Building2} title="Factory Info" subtitle="Capture your physical footprint and automation level." />
      <FieldGrid>
        <TextField label="Factory Footprint" type="number" value={data.factoryFootprint} onChange={(v) => update('factoryFootprint', v)} suffix="sq ft" />
        <TextField label="Warehouse Size" type="number" value={data.warehouseSize} onChange={(v) => update('warehouseSize', v)} suffix="sq ft" />
        <TextField label="Machine Count" type="number" value={data.machineCount} onChange={(v) => update('machineCount', v)} suffix="units" />
        <SelectField label="Automation Tier" value={data.automationTier} onChange={(v) => update('automationTier', v)} options={AUTOMATION_TIERS} />
      </FieldGrid>
      <div className="mt-6">
        <SliderField label="Warehouse Utilization" value={data.warehouseUtilization} onChange={(v) => update('warehouseUtilization', v)} />
      </div>
    </div>
  );
}
