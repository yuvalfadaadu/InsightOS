import React, { useEffect, useRef, useState } from 'react';
import { TerminalSquare, Send, Sparkles } from 'lucide-react';
import { ModuleCard } from './DashboardUI';
import { generateAdvisorResponse, ADVISOR_SUGGESTIONS } from '../../data/mockEngine';

export default function AdvisorConsole({ formData }) {
  const [messages, setMessages] = useState([
    {
      role: 'system',
      text: `InsightOS Advisor Console initialized for ${formData.companyName || 'your facility'}.\nAsk a structural business question below, or pick a suggested query.`,
    },
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, thinking]);

  const submitQuery = (query) => {
    const q = query.trim();
    if (!q) return;
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    setInput('');
    setThinking(true);
    setTimeout(() => {
      const response = generateAdvisorResponse(q, formData);
      setMessages((prev) => [...prev, { role: 'ai', text: response }]);
      setThinking(false);
    }, 700);
  };

  return (
    <ModuleCard title="AI Business Advisor Console" subtitle="Module 11 · Explainable conversational reasoning" icon={TerminalSquare} tone="indigo">
      <div
        ref={scrollRef}
        className="scrollbar-none h-72 overflow-y-auto rounded-lg border border-slate-800 bg-black/60 p-4 font-mono-data text-xs leading-relaxed"
      >
        {messages.map((m, i) => (
          <div key={i} className="mb-3">
            {m.role === 'system' && <p className="whitespace-pre-wrap text-slate-500">{m.text}</p>}
            {m.role === 'user' && (
              <p className="text-indigo-300">
                <span className="text-slate-600">user@insightos ~$</span> {m.text}
              </p>
            )}
            {m.role === 'ai' && (
              <p className="whitespace-pre-wrap text-emerald-300">
                <span className="mb-1 flex items-center gap-1 text-emerald-neon">
                  <Sparkles size={11} /> insightos-ai
                </span>
                {m.text}
              </p>
            )}
          </div>
        ))}
        {thinking && (
          <p className="animate-pulseGlow text-slate-500">insightos-ai is reasoning…</p>
        )}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {ADVISOR_SUGGESTIONS.map((s) => (
          <button
            key={s}
            onClick={() => submitQuery(s)}
            className="rounded-full border border-slate-800 bg-slate-900/50 px-3 py-1.5 text-[11px] text-slate-400 transition-colors hover:border-indigo-500/50 hover:text-indigo-300"
          >
            {s}
          </button>
        ))}
      </div>

      <form
        className="mt-4 flex items-center gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          submitQuery(input);
        }}
      >
        <input
          className="input-industrial font-mono-data text-sm"
          placeholder="Ask InsightOS a structural question…"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          type="submit"
          className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-500 text-white shadow-glow transition-colors hover:bg-indigo-400"
        >
          <Send size={16} />
        </button>
      </form>
    </ModuleCard>
  );
}
