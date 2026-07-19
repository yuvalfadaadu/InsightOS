import React from 'react';
import { Factory } from 'lucide-react';
import { StepHeader, FieldGrid, TextField, ChipSelect } from '../components/FormFields';
import { TOY_GROUPS } from '../data/initialFormData';

export default function Step02Company({ data, update }) {
  const toggleToy = (toy) => {
    const has = data.toyGroups.includes(toy);
    update('toyGroups', has ? data.toyGroups.filter((t) => t !== toy) : [...data.toyGroups, toy]);
  };

  return (
    <div>
      <StepHeader icon={Factory} title="Company Profile" subtitle="Tell us about your manufacturing operation." />
      <FieldGrid>
        <TextField label="Company Name" value={data.companyName} onChange={(v) => update('companyName', v)} placeholder="e.g. Sunrise Toys Pvt Ltd" />
        <TextField label="Factory Location" value={data.factoryLocation} onChange={(v) => update('factoryLocation', v)} placeholder="City, State" />
        <TextField label="Years Active" type="number" value={data.yearsActive} onChange={(v) => update('yearsActive', v)} suffix="years" />
        <TextField label="Employee Count" type="number" value={data.employeeCount} onChange={(v) => update('employeeCount', v)} suffix="people" />
      </FieldGrid>
      <div className="mt-6">
        <ChipSelect label="Target Toy Groups" options={TOY_GROUPS} selected={data.toyGroups} onToggle={toggleToy} />
      </div>
    </div>
  );
}
