import { GreetingForm } from "../components/GreetingForm";

export default function HomePage() {
  return (
    <main>
      <div className="glass-panel mx-auto max-w-2xl space-y-8 text-center">
        <header className="space-y-3">
          <p className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-blue-500 dark:border-blue-900 dark:bg-blue-950/50 dark:text-blue-200">
            Agentic hello
          </p>
          <h1 className="text-4xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-5xl">
            Hello, traveler!
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-300">
            This playful greeter remembers the people it has welcomed. Share
            your name and receive a friendly hello crafted just for you.
          </p>
        </header>

        <GreetingForm />

        <footer className="text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500">
          Built with Next.js and a dash of agentic charm.
        </footer>
      </div>
    </main>
  );
}
