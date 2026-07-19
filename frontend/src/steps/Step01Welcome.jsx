import React from 'react';
import { Cpu, ShieldCheck, Timer, Sparkles } from 'lucide-react';

export default function Step01Welcome({ onStart }) {
  return (
    <div className="flex flex-col items-center px-4 py-10 text-center">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-indigo-500/40 bg-indigo-500/10 shadow-glow">
        <Cpu className="text-indigo-400" size={30} />
      </div>
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-50 md:text-4xl">
        Welcome to <span className="text-indigo-400">InsightOS</span>
      </h1>
      <p className="mt-3 max-w-xl text-slate-400">
        The AI Decision Intelligence Platform built specifically for MSME toy manufacturers.
        We'll run a short guided consultation to map your factory's production, inventory, sales, and
        financial signals into one executive command center.
      </p>

      <div className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="panel panel-glow flex flex-col items-center gap-2 p-5">
          <Timer className="text-indigo-400" size={22} />
          <p className="text-sm font-semibold text-slate-200">8–10 Minutes</p>
          <p className="text-xs text-slate-500">14 quick guided steps, no spreadsheets required.</p>
        </div>
        <div className="panel panel-glow flex flex-col items-center gap-2 p-5">
          <ShieldCheck className="text-emerald-neon" size={22} />
          <p className="text-sm font-semibold text-slate-200">Absolute Data Privacy</p>
          <p className="text-xs text-slate-500">Your data stays local to this session. Nothing is shared externally.</p>
        </div>
        <div className="panel panel-glow flex flex-col items-center gap-2 p-5">
          <Sparkles className="text-amber-warn" size={22} />
          <p className="text-sm font-semibold text-slate-200">Instant AI Report</p>
          <p className="text-xs text-slate-500">Get a full executive dashboard the moment you finish.</p>
        </div>
      </div>

      <button
        onClick={onStart}
        className="mt-10 rounded-xl bg-indigo-500 px-8 py-3.5 text-sm font-bold tracking-wide text-white shadow-glow transition-transform hover:scale-[1.02] hover:bg-indigo-400 active:scale-[0.98]"
      >
        Begin Guided Consultation →
      </button>
      <p className="mt-4 text-xs text-slate-600">Step 1 of 15 · Onboarding Wizard</p>
    </div>
  );
}
