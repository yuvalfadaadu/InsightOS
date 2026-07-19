import React from 'react';
import { Target } from 'lucide-react';
import { StepHeader, ChipSelect } from '../components/FormFields';
import { GOALS } from '../data/initialFormData';

export default function Step03Goals({ data, update }) {
  const toggleGoal = (goal) => {
    const has = data.goals.includes(goal);
    update('goals', has ? data.goals.filter((g) => g !== goal) : [...data.goals, goal]);
  };

  return (
    <div>
      <StepHeader
        icon={Target}
        title="Business Goals"
        subtitle="These priorities act as weights inside the AI recommendation engine."
      />
      <ChipSelect options={GOALS} selected={data.goals} onToggle={toggleGoal} />
      <div className="mt-6 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4 text-sm text-slate-400">
        Selected priorities: <span className="font-mono-data text-indigo-300">{data.goals.join(', ') || 'None selected'}</span>
        <p className="mt-1 text-xs text-slate-500">
          The opportunity-cost and solution-ranking modules will weight recommendations toward these goals.
        </p>
      </div>
    </div>
  );
}
