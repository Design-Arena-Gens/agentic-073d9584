"use client";

import { FormEvent, useMemo, useState } from "react";
import { getGreeting } from "../lib/getGreeting";

type HistoryItem = {
  id: number;
  name: string;
  message: string;
  createdAt: Date;
};

export function GreetingForm() {
  const [name, setName] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [message, setMessage] = useState<string>("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = name.trim();
    const greeting = getGreeting(trimmed);
    setMessage(greeting);
    setHistory((items) => [
      {
        id: Date.now(),
        name: trimmed || "friend",
        message: greeting,
        createdAt: new Date()
      },
      ...items
    ]);
  }

  const isDisabled = useMemo(() => name.trim().length === 0, [name]);

  return (
    <div className="flex flex-col gap-6">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 text-slate-700 dark:text-slate-100"
        aria-label="Greeting form"
      >
        <label className="flex flex-col gap-2">
          <span className="text-sm font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-300">
            Enter your name
          </span>
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Ada Lovelace"
            className="w-full rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-base shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400/60 dark:border-slate-700 dark:bg-slate-900/50 dark:shadow-slate-900/40"
            aria-describedby="greeting-helper"
          />
        </label>
        <div
          id="greeting-helper"
          className="text-xs text-slate-500 dark:text-slate-400"
        >
          Type a name to receive a personalized hello.
        </div>
        <button
          type="submit"
          disabled={isDisabled}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-blue-500 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-lg shadow-blue-500/30 transition hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 disabled:cursor-not-allowed disabled:bg-slate-400 disabled:text-slate-200 dark:focus:ring-offset-slate-900"
        >
          Say hello
        </button>
      </form>

      <section
        aria-live="polite"
        className="min-h-[3rem] rounded-2xl border border-blue-100 bg-blue-50/70 px-5 py-4 text-lg font-medium text-blue-950 shadow-inner dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-100"
      >
        {message || "Your personalized greeting will appear here."}
      </section>

      {history.length > 0 && (
        <section aria-label="Greeting history" className="space-y-3">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            Recent hellos
          </h2>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-200">
            {history.map((item) => (
              <li
                key={item.id}
                className="flex items-center justify-between rounded-xl border border-slate-100 bg-white/60 px-4 py-2 shadow-sm dark:border-slate-800 dark:bg-slate-900/30"
              >
                <span className="font-semibold text-slate-800 dark:text-slate-100">
                  {item.message}
                </span>
                <time className="text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500">
                  {item.createdAt.toLocaleTimeString(undefined, {
                    hour: "2-digit",
                    minute: "2-digit"
                  })}
                </time>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
