import React from 'react';
import { ShieldAlert } from 'lucide-react';
import { StepHeader, FieldGrid, TextField, TextField as InputField, SelectField } from '../components/FormFields';
import { QA_PROTOCOLS } from '../data/initialFormData';

export default function Step11Quality({ data, update }) {
  return (
    <div>
      <StepHeader icon={ShieldAlert} title="Quality" subtitle="Defect metrics and current inspection protocols." />
      <FieldGrid>
        <TextField label="Defect / Reject Rate" type="number" value={data.defectRate} onChange={(v) => update('defectRate', v)} suffix="%" />
        <TextField label="Product Return Rate" type="number" value={data.returnRate} onChange={(v) => update('returnRate', v)} suffix="%" />
        <InputField label="Main Failure Mode" value={data.failureMode} onChange={(v) => update('failureMode', v)} placeholder="e.g. Paint peeling" />
        <SelectField label="Current QA Protocol" value={data.qaProtocol} onChange={(v) => update('qaProtocol', v)} options={QA_PROTOCOLS} />
      </FieldGrid>
    </div>
  );
}
