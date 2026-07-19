import React from 'react';
import { Users } from 'lucide-react';
import { StepHeader, FieldGrid, TextField, SliderField } from '../components/FormFields';

export default function Step09Labor({ data, update }) {
  return (
    <div>
      <StepHeader icon={Users} title="Labor" subtitle="Workforce composition and attendance signals." />
      <FieldGrid>
        <TextField label="Line Operators" type="number" value={data.lineOperators} onChange={(v) => update('lineOperators', v)} suffix="people" />
        <TextField label="Supervisors" type="number" value={data.supervisors} onChange={(v) => update('supervisors', v)} suffix="people" />
        <TextField label="Avg Weekly Overtime" type="number" value={data.avgOvertimeHours} onChange={(v) => update('avgOvertimeHours', v)} suffix="hrs" />
      </FieldGrid>
      <div className="mt-6">
        <SliderField label="Attendance Rate" value={data.attendanceRate} onChange={(v) => update('attendanceRate', v)} />
      </div>
    </div>
  );
}
