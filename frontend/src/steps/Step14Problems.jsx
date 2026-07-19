import React from 'react';
import { AlertTriangle } from 'lucide-react';
import { StepHeader } from '../components/FormFields';
import { PROBLEMS } from '../data/initialFormData';

export default function Step14Problems({ data, update }) {
  const toggle = (p) => {
    const has = data.problems.includes(p);
    update('problems', has ? data.problems.filter((x) => x !== p) : [...data.problems, p]);
  };

  return (
    <div>
      <StepHeader icon={AlertTriangle} title="Active Problem Checklist" subtitle="What's actively hurting the business right now? Select all that apply." />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {PROBLEMS.map((p) => {
          const active = data.problems.includes(p);
          return (
            <button
              key={p}
              type="button"
              onClick={() => toggle(p)}
              className={`chip flex items-center justify-between text-left ${active ? 'active' : ''}`}
            >
              <span className="text-slate-200">{p}</span>
              {active && <span className="text-indigo-400">✓</span>}
            </button>
          );
        })}
      </div>
      <div className="mt-8 rounded-xl border border-indigo-500/20 bg-indigo-500/5 p-4 text-sm text-slate-400">
        You're all set. Click <span className="font-semibold text-indigo-300">Generate AI Report</span> to compile your Executive Summary Dashboard.
      </div>
    </div>
  );
}
