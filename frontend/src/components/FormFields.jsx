import React from 'react';

export function StepHeader({ icon: Icon, title, subtitle }) {
  return (
    <div className="mb-8 flex items-start gap-4">
      {Icon && (
        <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-indigo-500/30 bg-indigo-500/10 text-indigo-400 shadow-glow">
          <Icon size={22} />
        </div>
      )}
      <div>
        <h2 className="text-xl font-bold text-slate-100 md:text-2xl">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
      </div>
    </div>
  );
}

const GRID_COLS = {
  1: 'md:grid-cols-1',
  2: 'md:grid-cols-2',
  3: 'md:grid-cols-3',
  4: 'md:grid-cols-4',
};

export function FieldGrid({ children, cols = 2 }) {
  return (
    <div className={`grid grid-cols-1 gap-5 ${GRID_COLS[cols] || GRID_COLS[2]}`}>{children}</div>
  );
}

export function TextField({ label, value, onChange, placeholder, type = 'text', suffix }) {
  return (
    <div>
      <label className="label-industrial">{label}</label>
      <div className="relative">
        <input
          type={type}
          className="input-industrial font-mono-data"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(type === 'number' ? Number(e.target.value) : e.target.value)}
        />
        {suffix && (
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-500">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

export function SelectField({ label, value, onChange, options }) {
  return (
    <div>
      <label className="label-industrial">{label}</label>
      <select
        className="input-industrial font-mono-data"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-slate-900">
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

export function SliderField({ label, value, onChange, min = 0, max = 100, unit = '%' }) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label className="label-industrial mb-0">{label}</label>
        <span className="font-mono-data text-sm font-semibold text-indigo-400">
          {value}
          {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-slate-800 accent-indigo-500"
      />
      <div className="mt-1 flex justify-between text-[10px] text-slate-600">
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

export function ChipSelect({ label, options, selected, onToggle, multi = true }) {
  return (
    <div>
      {label && <label className="label-industrial">{label}</label>}
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => {
          const isActive = multi ? selected.includes(opt) : selected === opt;
          return (
            <button
              type="button"
              key={opt}
              onClick={() => onToggle(opt)}
              className={`chip ${isActive ? 'active' : ''} text-slate-300`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function ToggleField({ label, value, onChange, hint }) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900/40 px-4 py-3">
      <div>
        <p className="text-sm font-medium text-slate-200">{label}</p>
        {hint && <p className="text-xs text-slate-500">{hint}</p>}
      </div>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={`relative h-6 w-11 rounded-full transition-colors ${
          value ? 'bg-indigo-500' : 'bg-slate-700'
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${
            value ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </button>
    </div>
  );
}
