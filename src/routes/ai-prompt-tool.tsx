import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  CONTEXT_FIELDS,
  EMPTY_CONTEXT,
  WORKFLOWS,
  type ContextFieldKey,
  type ContextFile,
} from "#/lib/coachPrompts";

export const Route = createFileRoute("/ai-prompt-tool")({
  component: AiPromptTool,
  head: () => ({
    meta: [
      { title: "Coach AI Prompt Tool — Turn Your Expertise Into AI-Ready Prompts" },
      {
        name: "description",
        content:
          "Fill in your Coach Context File once, then generate ready-to-paste ChatGPT/Claude prompt chains for content, offers, discovery calls, session follow-ups, and program design.",
      },
    ],
  }),
});

const STORAGE_KEY = "coach-ai-context-file";

function loadContext(): ContextFile {
  if (typeof window === "undefined") return EMPTY_CONTEXT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_CONTEXT;
    const parsed = JSON.parse(raw);
    return { ...EMPTY_CONTEXT, ...parsed };
  } catch {
    return EMPTY_CONTEXT;
  }
}

function AiPromptTool() {
  const [context, setContext] = useState<ContextFile>(EMPTY_CONTEXT);
  const [hydrated, setHydrated] = useState(false);
  const [activeWorkflowId, setActiveWorkflowId] = useState(WORKFLOWS[0].id);
  const [workflowInputs, setWorkflowInputs] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setContext(loadContext());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(context));
  }, [context, hydrated]);

  const activeWorkflow = useMemo(
    () => WORKFLOWS.find((w) => w.id === activeWorkflowId) ?? WORKFLOWS[0],
    [activeWorkflowId],
  );

  const contextFilled = CONTEXT_FIELDS.filter((f) => context[f.key].trim().length > 0).length;
  const contextComplete = contextFilled === CONTEXT_FIELDS.length;

  const prompt = useMemo(
    () => activeWorkflow.buildPrompt(context, workflowInputs),
    [activeWorkflow, context, workflowInputs],
  );

  const setField = (key: ContextFieldKey, value: string) => {
    setContext((prev) => ({ ...prev, [key]: value }));
  };

  const setInput = (key: string, value: string) => {
    setWorkflowInputs((prev) => ({ ...prev, [key]: value }));
  };

  const copyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05050a] text-white">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="animate-float-slow absolute -left-40 top-[10%] h-96 w-96 rounded-full bg-fuchsia-600/20 blur-[110px]" />
        <div className="animate-float-slower absolute -right-32 top-[45%] h-[28rem] w-[28rem] rounded-full bg-violet-600/15 blur-[130px]" />
      </div>

      <div className="relative z-10">
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#05050a]/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <a href="/" className="flex items-center gap-2.5">
              <span className="font-semibold tracking-tight">Coach AI Prompt Tool</span>
            </a>
            <span className="hidden text-xs uppercase tracking-widest text-white/40 sm:inline">
              Context saved on this device
            </span>
          </div>
        </header>

        <section className="border-b border-white/10">
          <div className="mx-auto max-w-4xl px-6 py-16 text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-400/10 px-4 py-1 text-xs font-medium uppercase tracking-widest text-fuchsia-300">
              Coach AI Operating System
            </span>
            <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Turn your expertise into{" "}
              <span className="bg-gradient-to-r from-fuchsia-400 via-pink-400 to-violet-400 bg-clip-text text-transparent">
                AI-ready prompts
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg text-white/70">
              This isn't a prompt list. Fill in your Coach Context File once, pick a workflow, and get
              a complete prompt built around your niche, voice, and offer — ready to paste into
              ChatGPT or Claude.
            </p>
          </div>
        </section>

        <section className="border-b border-white/10 bg-[#08080f]">
          <div className="mx-auto max-w-4xl px-6 py-16">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">1. Your Coach Context File</h2>
              <span
                className={`rounded-full border px-3 py-1 text-xs font-medium ${
                  contextComplete
                    ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
                    : "border-white/10 bg-white/5 text-white/50"
                }`}
              >
                {contextFilled}/{CONTEXT_FIELDS.length} filled
              </span>
            </div>
            <p className="mt-3 text-sm text-white/60">
              Fill this in once — every prompt below reuses it, so outputs sound like you instead of a
              generic chatbot. It's saved only in your browser, never sent anywhere.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {CONTEXT_FIELDS.map((field) => (
                <label key={field.key} className="flex flex-col gap-1.5">
                  <span className="text-sm font-medium text-white/85">{field.label}</span>
                  <textarea
                    value={context[field.key]}
                    onChange={(e) => setField(field.key, e.target.value)}
                    placeholder={field.placeholder}
                    rows={3}
                    className="resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-fuchsia-400/40 focus:bg-white/[0.05]"
                  />
                  <span className="text-xs text-white/40">{field.helper}</span>
                </label>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/10">
          <div className="mx-auto max-w-4xl px-6 py-16">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">2. Pick a workflow</h2>
            <p className="mt-3 text-sm text-white/60">
              Five flagship workflows cover the full arc from expertise to client delivery.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-5">
              {WORKFLOWS.map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => {
                    setActiveWorkflowId(w.id);
                    setWorkflowInputs({});
                    setCopied(false);
                  }}
                  className={`rounded-xl border p-4 text-left transition ${
                    w.id === activeWorkflowId
                      ? "border-fuchsia-400/40 bg-fuchsia-400/10"
                      : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-violet-500 text-xs font-bold shadow-lg shadow-fuchsia-500/20">
                    {w.number}
                  </div>
                  <p className="mt-3 text-sm font-semibold leading-snug">{w.name}</p>
                </button>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-8">
              <h3 className="text-xl font-semibold">{activeWorkflow.name}</h3>
              <p className="mt-2 text-sm text-white/60">{activeWorkflow.summary}</p>

              <div className="mt-5 flex flex-wrap gap-2">
                {activeWorkflow.deliverables.map((d) => (
                  <span
                    key={d}
                    className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-white/70"
                  >
                    {d}
                  </span>
                ))}
              </div>

              <p className="mt-5 rounded-lg border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3 text-xs text-amber-200/90">
                Guardrail: {activeWorkflow.guardrail}
              </p>

              <div className="mt-8 space-y-5">
                {activeWorkflow.inputs.map((input) => (
                  <label key={input.key} className="flex flex-col gap-1.5">
                    <span className="text-sm font-medium text-white/85">{input.label}</span>
                    {input.multiline ? (
                      <textarea
                        value={workflowInputs[input.key] ?? ""}
                        onChange={(e) => setInput(input.key, e.target.value)}
                        placeholder={input.placeholder}
                        rows={4}
                        className="resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-fuchsia-400/40 focus:bg-white/[0.05]"
                      />
                    ) : (
                      <input
                        value={workflowInputs[input.key] ?? ""}
                        onChange={(e) => setInput(input.key, e.target.value)}
                        placeholder={input.placeholder}
                        className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-white/30 outline-none transition focus:border-fuchsia-400/40 focus:bg-white/[0.05]"
                      />
                    )}
                  </label>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-white/10 bg-[#08080f]">
          <div className="mx-auto max-w-4xl px-6 py-16">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">3. Your prompt</h2>
              <button
                type="button"
                onClick={copyPrompt}
                className="rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/20 transition hover:shadow-fuchsia-500/40 hover:opacity-90"
              >
                {copied ? "Copied ✓" : "Copy prompt"}
              </button>
            </div>
            {!contextComplete ? (
              <p className="mt-3 text-sm text-amber-200/80">
                Tip: fill in every field of your Coach Context File above for the most specific
                output — missing fields show as [not provided].
              </p>
            ) : null}
            <pre className="mt-6 max-h-[32rem] overflow-auto whitespace-pre-wrap rounded-2xl border border-white/10 bg-black/40 p-6 font-mono text-xs leading-relaxed text-white/80">
              {prompt}
            </pre>
            <p className="mt-4 text-xs text-white/40">
              Paste this into ChatGPT or Claude. Always review the output before sending it to a
              client or publishing it — AI supports your coaching, it doesn't replace your judgment.
            </p>
          </div>
        </section>

        <footer className="relative px-6 py-10 text-center text-sm text-white/30">
          <div className="mx-auto mb-6 h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <a href="/" className="hover:text-white/60">
            ← Back to home
          </a>
        </footer>
      </div>
    </div>
  );
}
