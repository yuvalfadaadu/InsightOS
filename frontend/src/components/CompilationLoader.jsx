import React, { useEffect, useState } from 'react';
import { Cpu, Brain, Boxes, LineChart, ShieldCheck, CheckCircle2 } from 'lucide-react';

const TASKS = [
  { label: 'Parsing factory & production telemetry', icon: Boxes },
  { label: 'Running XGBoost inventory depletion model', icon: Brain },
  { label: 'Fitting Prophet demand forecast curves', icon: LineChart },
  { label: 'Scoring quality risk via classification model', icon: ShieldCheck },
  { label: 'Compiling Executive Summary Dashboard', icon: Cpu },
];

export default function CompilationLoader({ onDone }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [doneIndices, setDoneIndices] = useState([]);

  useEffect(() => {
    if (activeIndex >= TASKS.length) {
      const t = setTimeout(onDone, 500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setDoneIndices((prev) => [...prev, activeIndex]);
      setActiveIndex((i) => i + 1);
    }, 650);
    return () => clearTimeout(t);
  }, [activeIndex, onDone]);

  const progress = Math.round((doneIndices.length / TASKS.length) * 100);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4">
      <div className="relative mb-8 flex h-20 w-20 items-center justify-center">
        <div className="absolute inset-0 animate-pulseGlow rounded-2xl border-2 border-indigo-500/50" />
        <Cpu className="relative text-indigo-400" size={36} />
      </div>
      <h1 className="text-2xl font-bold text-slate-100">Compiling InsightOS Report</h1>
      <p className="mt-2 text-sm text-slate-500">Running predictive models against your operational data…</p>

      <div className="mt-10 w-full max-w-md space-y-3">
        {TASKS.map((task, i) => {
          const Icon = task.icon;
          const isDone = doneIndices.includes(i);
          const isActive = i === activeIndex;
          return (
            <div
              key={task.label}
              className={`flex items-center gap-3 rounded-xl border px-4 py-3 transition-all duration-300 ${
                isDone
                  ? 'border-emerald-neon/25 bg-emerald-neon/5'
                  : isActive
                  ? 'border-indigo-500/40 bg-indigo-500/5'
                  : 'border-slate-800 bg-slate-900/30 opacity-40'
              }`}
            >
              {isDone ? (
                <CheckCircle2 className="text-emerald-neon" size={18} />
              ) : (
                <Icon className={isActive ? 'animate-pulseGlow text-indigo-400' : 'text-slate-600'} size={18} />
              )}
              <span className={`font-mono-data text-xs ${isDone ? 'text-emerald-300' : isActive ? 'text-indigo-200' : 'text-slate-600'}`}>
                {task.label}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-8 w-full max-w-md">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-900">
          <div
            className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-emerald-neon transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-2 text-right font-mono-data text-xs text-slate-500">{progress}%</p>
      </div>
    </div>
  );
}
