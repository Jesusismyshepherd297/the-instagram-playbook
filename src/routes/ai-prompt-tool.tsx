import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { WhopCheckoutEmbed } from "@whop/checkout/react";
import {
  COACH_CORE_PLAN_ID,
  COACH_CORE_PRICE,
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

const CONTEXT_STORAGE_KEY = "coach-ai-context-file";
const UNLOCK_STORAGE_KEY = "coach-ai-unlocked";
const FREE_WORKFLOW_NUMBER = 1;

function loadContext(): ContextFile {
  if (typeof window === "undefined") return EMPTY_CONTEXT;
  try {
    const raw = window.localStorage.getItem(CONTEXT_STORAGE_KEY);
    if (!raw) return EMPTY_CONTEXT;
    const parsed = JSON.parse(raw);
    return { ...EMPTY_CONTEXT, ...parsed };
  } catch {
    return EMPTY_CONTEXT;
  }
}

function loadUnlocked(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(UNLOCK_STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

function AiPromptTool() {
  const [context, setContext] = useState<ContextFile>(EMPTY_CONTEXT);
  const [hydrated, setHydrated] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [activeWorkflowId, setActiveWorkflowId] = useState(WORKFLOWS[0].id);
  const [workflowInputs, setWorkflowInputs] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setContext(loadContext());
    setUnlocked(loadUnlocked());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || typeof window === "undefined") return;
    window.localStorage.setItem(CONTEXT_STORAGE_KEY, JSON.stringify(context));
  }, [context, hydrated]);

  const activeWorkflow = useMemo(
    () => WORKFLOWS.find((w) => w.id === activeWorkflowId) ?? WORKFLOWS[0],
    [activeWorkflowId],
  );
  const activeIsLocked = activeWorkflow.number !== FREE_WORKFLOW_NUMBER && !unlocked;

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

  const unlockAll = () => {
    setUnlocked(true);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(UNLOCK_STORAGE_KEY, "true");
    }
    setCheckoutOpen(false);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05050a] text-white">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="animate-float-slow absolute -left-40 top-[10%] h-96 w-96 rounded-full bg-fuchsia-600/20 blur-[110px]" />
        <div className="animate-float-slower absolute -right-32 top-[45%] h-[28rem] w-[28rem] rounded-full bg-violet-600/15 blur-[130px]" />
      </div>

      <div className="relative z-10">
        <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} onComplete={unlockAll} />

        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#05050a]/80 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <a href="/" className="flex items-center gap-2.5">
              <span className="font-semibold tracking-tight">Coach AI Prompt Tool</span>
            </a>
            {unlocked ? (
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
                All 5 workflows unlocked
              </span>
            ) : (
              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/20 transition hover:shadow-fuchsia-500/40 hover:opacity-90"
              >
                Unlock all — {COACH_CORE_PRICE}
              </button>
            )}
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
            <p className="mx-auto mt-4 max-w-xl text-sm text-white/40">
              Workflow 1 is free forever. Unlock the other 4 — audience-to-offer, discovery-call
              follow-up, session-to-action-plan, and program builder — for a one-time {COACH_CORE_PRICE}.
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
              generic chatbot. It's saved only in your browser, never sent anywhere. Free, no unlock
              needed.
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
              {WORKFLOWS.map((w) => {
                const locked = w.number !== FREE_WORKFLOW_NUMBER && !unlocked;
                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => {
                      setActiveWorkflowId(w.id);
                      setWorkflowInputs({});
                      setCopied(false);
                    }}
                    className={`relative rounded-xl border p-4 text-left transition ${
                      w.id === activeWorkflowId
                        ? "border-fuchsia-400/40 bg-fuchsia-400/10"
                        : "border-white/10 bg-white/[0.02] hover:border-white/20 hover:bg-white/[0.05]"
                    }`}
                  >
                    {locked ? (
                      <span className="absolute right-3 top-3 text-white/30" aria-label="Locked">
                        🔒
                      </span>
                    ) : null}
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-violet-500 text-xs font-bold shadow-lg shadow-fuchsia-500/20">
                      {w.number}
                    </div>
                    <p className="mt-3 pr-4 text-sm font-semibold leading-snug">{w.name}</p>
                  </button>
                );
              })}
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

              {activeIsLocked ? (
                <div className="mt-8 rounded-xl border border-fuchsia-400/20 bg-fuchsia-400/[0.04] p-6 text-center">
                  <p className="text-2xl">🔒</p>
                  <p className="mt-3 text-sm text-white/80">
                    This workflow is part of the unlocked Core set.
                  </p>
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(true)}
                    className="mt-5 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/20 transition hover:shadow-fuchsia-500/40 hover:opacity-90"
                  >
                    Unlock all 5 workflows — {COACH_CORE_PRICE}
                  </button>
                  <p className="mt-3 text-xs text-white/40">One-time payment. Instant access, right here.</p>
                </div>
              ) : (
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
              )}
            </div>
          </div>
        </section>

        {!activeIsLocked ? (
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
        ) : null}

        <PricingSection unlocked={unlocked} onBuy={() => setCheckoutOpen(true)} />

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

function CheckoutModal(props: { open: boolean; onClose: () => void; onComplete: () => void }) {
  if (!props.open) return null;
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={props.onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-[#0c0c14] border border-white/10 shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={props.onClose}
          aria-label="Close checkout"
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
        >
          ✕
        </button>
        <WhopCheckoutEmbed
          planId={COACH_CORE_PLAN_ID}
          theme="dark"
          themeOptions={{ accentColor: "#d926c9", backgroundColor: "#0c0c14" }}
          skipRedirect
          onComplete={() => props.onComplete()}
          fallback={
            <div className="flex h-96 items-center justify-center text-sm text-white/60">
              Loading checkout…
            </div>
          }
        />
      </div>
    </div>
  );
}

function PricingSection(props: { unlocked: boolean; onBuy: () => void }) {
  return (
    <section className="border-b border-white/10">
      <div className="mx-auto max-w-4xl px-6 py-16">
        <div className="text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Pricing</h2>
          <p className="mt-3 text-sm text-white/60">One-time payment. No subscription.</p>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-8">
            <h3 className="text-lg font-semibold text-white/80">Free</h3>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-4xl font-bold">$0</span>
            </div>
            <ul className="mt-6 flex-1 space-y-3 text-sm text-white/70">
              <li className="flex gap-2.5">
                <span className="text-fuchsia-400">✓</span>
                Full Coach Context File, saved to your browser
              </li>
              <li className="flex gap-2.5">
                <span className="text-fuchsia-400">✓</span>
                Workflow 1 — one idea to a week of content
              </li>
            </ul>
          </div>

          <div className="relative flex flex-col rounded-2xl border-2 border-fuchsia-400/40 bg-gradient-to-b from-fuchsia-500/[0.08] to-transparent p-8 shadow-2xl shadow-fuchsia-500/10">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-4 py-1 text-xs font-semibold uppercase tracking-wide">
              Core
            </span>
            <h3 className="text-lg font-semibold text-white">Coach AI Operating System</h3>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-4xl font-bold">{COACH_CORE_PRICE}</span>
              <span className="text-white/40">one-time</span>
            </div>
            <ul className="mt-6 flex-1 space-y-3 text-sm text-white/80">
              <li className="flex gap-2.5">
                <span className="text-fuchsia-400">✓</span>
                Everything in Free
              </li>
              <li className="flex gap-2.5">
                <span className="text-fuchsia-400">✓</span>
                Workflow 2 — audience language to a clear offer
              </li>
              <li className="flex gap-2.5">
                <span className="text-fuchsia-400">✓</span>
                Workflow 3 — discovery call to ethical follow-up
              </li>
              <li className="flex gap-2.5">
                <span className="text-fuchsia-400">✓</span>
                Workflow 4 — session to client action plan
              </li>
              <li className="flex gap-2.5">
                <span className="text-fuchsia-400">✓</span>
                Workflow 5 — expertise to a four-week program
              </li>
            </ul>
            <button
              type="button"
              onClick={props.onBuy}
              disabled={props.unlocked}
              className="mt-8 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-default disabled:opacity-50"
            >
              {props.unlocked ? "Unlocked ✓" : `Unlock all — ${COACH_CORE_PRICE}`}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
