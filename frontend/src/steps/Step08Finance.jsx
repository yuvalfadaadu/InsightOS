import React from 'react';
import { Wallet } from 'lucide-react';
import { StepHeader, FieldGrid, TextField } from '../components/FormFields';

export default function Step08Finance({ data, update }) {
  return (
    <div>
      <StepHeader icon={Wallet} title="Finance" subtitle="Operational spend, credit exposure, and capex capacity." />
      <FieldGrid>
        <TextField label="Monthly Operational Expenses" type="number" value={data.monthlyOpex} onChange={(v) => update('monthlyOpex', v)} suffix="₹" />
        <TextField label="Active Loans / Credit" type="number" value={data.activeLoans} onChange={(v) => update('activeLoans', v)} suffix="₹" />
        <TextField label="CAPEX Allocation Limit" type="number" value={data.capexLimit} onChange={(v) => update('capexLimit', v)} suffix="₹" />
        <TextField label="Utility / Electricity Cost" type="number" value={data.utilityCost} onChange={(v) => update('utilityCost', v)} suffix="₹/mo" />
      </FieldGrid>
    </div>
  );
}
