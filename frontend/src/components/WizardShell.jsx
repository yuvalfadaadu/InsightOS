import React from 'react';
import { ChevronLeft, ChevronRight, Cpu } from 'lucide-react';

const STEP_LABELS = [
  'Welcome',
  'Company',
  'Goals',
  'Factory',
  'Production',
  'Inventory',
  'Sales',
  'Finance',
  'Labor',
  'Suppliers',
  'Quality',
  'Factors',
  'Opportunity',
  'Problems',
];

export default function WizardShell({ step, totalSteps, onBack, onNext, nextLabel, nextDisabled, children }) {
  const progress = Math.round((step / totalSteps) * 100);

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-4 py-8 md:px-8">
      <header className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-indigo-500/30 bg-indigo-500/10 text-indigo-400">
            <Cpu size={18} />
          </div>
          <span className="text-lg font-bold tracking-tight text-slate-100">
            Insight<span className="text-indigo-400">OS</span>
          </span>
        </div>
        {step > 1 && (
          <span className="font-mono-data text-xs text-slate-500">
            STEP {step.toString().padStart(2, '0')} / {totalSteps.toString().padStart(2, '0')} · {STEP_LABELS[step - 1]}
          </span>
        )}
      </header>

      {step > 1 && (
        <div className="mb-8 h-1.5 w-full overflow-hidden rounded-full bg-slate-900">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-indigo-400 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      )}

      <div className="panel panel-glow flex-1 p-6 md:p-10">{children}</div>

      {step > 1 && (
        <div className="mt-8 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-1.5 rounded-lg border border-slate-800 px-4 py-2.5 text-sm font-medium text-slate-400 transition-colors hover:border-slate-700 hover:text-slate-200"
          >
            <ChevronLeft size={16} /> Back
          </button>
          <button
            onClick={onNext}
            disabled={nextDisabled}
            className="flex items-center gap-1.5 rounded-lg bg-indigo-500 px-6 py-2.5 text-sm font-bold text-white shadow-glow transition-all hover:bg-indigo-400 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {nextLabel || 'Continue'} <ChevronRight size={16} />
          </button>
        </div>
      )}
    </div>
  );
}
