import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { WhopCheckoutEmbed } from "@whop/checkout/react";
import { CHAPTERS, FAQS, GROWTH_PLAN_ID, QUIZ_QUESTIONS, STARTER_PLAN_ID } from "#/lib/content";

export const Route = createFileRoute("/")({
  component: Home,
  head: () => ({
    meta: [
      { title: "The New Instagram Playbook: What Actually Works in 2026" },
      {
        name: "description",
        content:
          "Instagram rebuilt how it decides what to show people in 2026. This 7-chapter guide breaks down exactly what changed and what to do about it — built for real brands, not full-time influencers.",
      },
    ],
  }),
});

const LOGO_URL =
  "https://assets-2-prod.whop.com/public/uploads/user_33928864/image/ai_prompts/2026-08-18/c379673f-f94c-43e2-87c0-f7ea4a432605.png";
const BANNER_URL =
  "https://assets-2-prod.whop.com/public/uploads/user_33928864/image/ai_prompts/2026-08-18/0119a4f0-f4ed-4cef-8fec-f4bde12a1c8e.png";
const COVER_URL =
  "https://assets-2-prod.whop.com/public/uploads/user_33928864/image/ai_prompts/2026-08-18/b2a25f3d-f122-4e91-ae24-fe47f502f792.png";
const HERO_MOCKUP_URL =
  "https://assets-2-prod.whop.com/public/uploads/user_33928864/image/ai_prompts/2026-08-18/8582b491-1d90-49d7-91ec-668097e9ff28.png";
const GROWTH_COVER_URL =
  "https://assets-2-prod.whop.com/public/uploads/user_33928864/image/ai_prompts/2026-08-18/cefabc3c-89a4-4e30-9e99-89cc4bddc6fc.png";

function Home() {
  const [checkoutPlan, setCheckoutPlan] = useState<string | null>(null);

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#05050a] text-white">
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="animate-float-slow absolute -left-40 top-[10%] h-96 w-96 rounded-full bg-fuchsia-600/20 blur-[110px]" />
        <div className="animate-float-slower absolute -right-32 top-[45%] h-[28rem] w-[28rem] rounded-full bg-violet-600/15 blur-[130px]" />
        <div className="animate-float-slow absolute left-1/3 bottom-0 h-80 w-80 rounded-full bg-fuchsia-500/10 blur-[100px]" />
      </div>

      <div className="relative z-10">
        <CheckoutModal planId={checkoutPlan} onClose={() => setCheckoutPlan(null)} />

        <PromoBanner />
        <Nav onBuy={() => setCheckoutPlan(STARTER_PLAN_ID)} />
        <Hero onBuy={setCheckoutPlan} />
        <ProblemSection />
        <StatsSection />
        <CredibilitySection />
        <WhatsInside />
        <WhoFor />
        <PlanQuiz onBuy={setCheckoutPlan} />
        <Pricing onBuy={setCheckoutPlan} />
        <Faq />
        <QuoteSection />
        <ClosingCta onBuy={() => setCheckoutPlan(STARTER_PLAN_ID)} />
        <Footer />
      </div>
    </div>
  );
}

function CheckoutModal(props: { planId: string | null; onClose: () => void }) {
  if (!props.planId) return null;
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
          key={props.planId}
          planId={props.planId}
          theme="dark"
          themeOptions={{ accentColor: "#d926c9", backgroundColor: "#0c0c14" }}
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

function PromoBanner() {
  return (
    <div className="sticky top-0 z-50 border-b border-fuchsia-400/20 bg-gradient-to-r from-fuchsia-500 to-violet-500 px-4 py-2 text-center text-sm font-semibold text-white">
      Use code <span className="font-bold">LAUNCH20</span> for 20% off —{" "}
      <a href="#pricing" className="underline underline-offset-2">
        get the playbook
      </a>
    </div>
  );
}

function Nav(props: { onBuy: () => void }) {
  return (
    <header className="sticky top-[37px] z-40 border-b border-white/10 bg-[#05050a]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2.5">
          <img
            src={LOGO_URL}
            alt="The Instagram Playbook"
            className="h-8 w-8 rounded-md ring-1 ring-white/10"
          />
          <span className="font-semibold tracking-tight">The Instagram Playbook</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/jarvis"
            className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-cyan-400/20"
          >
            Ask JARVIS
          </Link>
          <button
            type="button"
            onClick={props.onBuy}
            className="rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/20 transition hover:shadow-fuchsia-500/40 hover:opacity-90"
          >
            Get the guide
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero(props: { onBuy: (planId: string) => void }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `url(${BANNER_URL})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="bg-grid absolute inset-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#05050a]/40 via-[#05050a]/85 to-[#05050a]" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 sm:py-32 lg:grid-cols-[1.1fr_0.9fr] lg:text-left">
        <div className="animate-fade-in-up text-center lg:text-left">
          <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-400/10 px-4 py-1 text-xs font-medium uppercase tracking-widest text-fuchsia-300">
            <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
            2026 Edition
          </span>
          <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            The New Instagram Playbook:
            <br />
            <span className="bg-gradient-to-r from-fuchsia-400 via-pink-400 to-violet-400 bg-clip-text text-transparent">
              What Actually Works in 2026
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-white/70 sm:text-xl lg:mx-0">
            Instagram rebuilt how it decides what to show people — and almost nobody explained the
            new rules in plain English. This is the plain-English version, for people running a real
            brand or business, not full-time influencers.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row lg:justify-start">
            <button
              type="button"
              onClick={() => props.onBuy(STARTER_PLAN_ID)}
              className="w-full rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-fuchsia-500/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-fuchsia-500/40 sm:w-auto"
            >
              Get Starter — $15
            </button>
            <button
              type="button"
              onClick={() => props.onBuy(GROWTH_PLAN_ID)}
              className="w-full rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-base font-semibold text-white transition hover:-translate-y-0.5 hover:bg-white/10 sm:w-auto"
            >
              Get Growth — $30
            </button>
          </div>
          <p className="mt-4 text-center text-sm text-white/40 lg:text-left">
            One-time payment. Instant access. No subscription.
          </p>
        </div>
        <div className="animate-fade-in-up relative hidden lg:block" style={{ animationDelay: "0.15s" }}>
          <div className="absolute -inset-10 rounded-full bg-fuchsia-500/20 blur-3xl" />
          <img
            src={HERO_MOCKUP_URL}
            alt="Instagram growth dashboard mockup"
            className="relative w-full rounded-3xl border border-white/10 shadow-2xl transition duration-500 hover:-translate-y-1 hover:shadow-fuchsia-500/20"
          />
        </div>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className="border-b border-white/10 bg-[#08080f]">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          You're posting consistently. You're doing everything the "gurus" told you to do a few
          years ago.
        </h2>
        <p className="mt-6 text-lg text-white/70">
          And your reach is still flat. That's not because you're bad at content. It's because
          you're optimizing for signals the algorithm stopped caring about.
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            {
              icon: "📉",
              stat: "Follower count",
              detail: "stopped being the gate. Topic relevance and engagement depth are the gate now.",
            },
            {
              icon: "⏱️",
              stat: "Longer videos",
              detail: "don't win. Completion rate relative to length and replays do.",
            },
            {
              icon: "❤️",
              stat: "Chasing likes",
              detail: "tells the algorithm almost nothing. Saves and shares tell it everything.",
            },
          ].map((item) => (
            <div
              key={item.stat}
              className="group rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-fuchsia-400/30 hover:bg-white/[0.06]"
            >
              <span className="text-2xl">{item.icon}</span>
              <p className="mt-3 text-lg font-semibold text-fuchsia-300">{item.stat}</p>
              <p className="mt-2 text-sm text-white/60">{item.detail}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-lg text-white/70">
          This guide breaks down exactly what changed, and exactly what to do about it. Every
          chapter ends with something you can apply the same day.
        </p>
      </div>
    </section>
  );
}

function useCountUp(target: number, duration = 1400) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let started = false;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !started) {
          started = true;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - (1 - progress) ** 3;
            setValue(Math.round(target * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { value, ref };
}

function StatCard(props: { target: number; suffix?: string; prefix?: string; label: string }) {
  const { value, ref } = useCountUp(props.target);
  return (
    <div
      ref={ref}
      className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-fuchsia-400/30"
    >
      <p className="bg-gradient-to-r from-fuchsia-400 to-violet-400 bg-clip-text text-4xl font-bold text-transparent sm:text-5xl">
        {props.prefix}
        {value}
        {props.suffix}
      </p>
      <p className="mt-2 text-sm text-white/60">{props.label}</p>
    </div>
  );
}

function StatsSection() {
  return (
    <section className="border-b border-white/10">
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <StatCard target={7} label="No-fluff chapters" />
          <StatCard target={30} label="Day execution framework" />
          <StatCard target={22} suffix="+" label="Swipe-file hooks (Growth)" />
          <StatCard target={100} suffix="%" label="Practical — apply-it-today steps" />
        </div>
      </div>
    </section>
  );
}

function PlanQuiz(props: { onBuy: (planId: string) => void }) {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const answer = (weight: number) => {
    const nextScore = score + weight;
    if (step + 1 < QUIZ_QUESTIONS.length) {
      setScore(nextScore);
      setStep(step + 1);
    } else {
      setScore(nextScore);
      setDone(true);
    }
  };

  const restart = () => {
    setStep(0);
    setScore(0);
    setDone(false);
  };

  const recommendGrowth = score >= Math.ceil(QUIZ_QUESTIONS.length / 2); // majority of "go deeper" answers
  const progress = ((done ? QUIZ_QUESTIONS.length : step) / QUIZ_QUESTIONS.length) * 100;

  return (
    <section className="border-b border-white/10 bg-[#08080f]">
      <div className="mx-auto max-w-2xl px-6 py-20">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-400/10 px-4 py-1 text-xs font-medium uppercase tracking-widest text-fuchsia-300">
            60-second quiz
          </span>
          <h2 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
            Not sure which edition fits you?
          </h2>
          <p className="mt-4 text-white/60">Answer 3 quick questions and we'll tell you.</p>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.03] p-8">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>

          {!done ? (
            <div className="mt-8">
              <p className="text-xs font-medium uppercase tracking-widest text-white/40">
                Question {step + 1} of {QUIZ_QUESTIONS.length}
              </p>
              <h3 className="mt-3 text-xl font-semibold">{QUIZ_QUESTIONS[step].q}</h3>
              <div className="mt-6 space-y-3">
                {QUIZ_QUESTIONS[step].options.map((opt) => (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => answer(opt.weight)}
                    className="w-full rounded-xl border border-white/10 bg-white/[0.02] px-5 py-4 text-left text-sm font-medium text-white/85 transition hover:-translate-y-0.5 hover:border-fuchsia-400/40 hover:bg-white/[0.06]"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="mt-8 text-center">
              <p className="text-xs font-medium uppercase tracking-widest text-fuchsia-300">
                Your recommendation
              </p>
              <h3 className="mt-3 text-2xl font-bold">
                {recommendGrowth ? "Growth — $30" : "Starter — $15"}
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm text-white/60">
                {recommendGrowth
                  ? "You're ready to execute, not just read. Growth adds the swipe file, calendar template, and the 3 Premium chapters so you can move same-day."
                  : "You want the core strategy shift explained clearly first. Starter gives you the full 7-chapter framework to start applying immediately."}
              </p>
              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => props.onBuy(recommendGrowth ? GROWTH_PLAN_ID : STARTER_PLAN_ID)}
                  className="w-full rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-fuchsia-500/40 sm:w-auto"
                >
                  Get {recommendGrowth ? "Growth" : "Starter"} now
                </button>
                <button
                  type="button"
                  onClick={restart}
                  className="text-sm font-medium text-white/50 underline underline-offset-4 hover:text-white/80"
                >
                  Retake quiz
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function CredibilitySection() {
  return (
    <section className="border-b border-white/10">
      <div className="mx-auto max-w-4xl px-6 py-20 text-center">
        <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Built around one core question the 2026 algorithm asks about every post
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-white/70">
          Not "did a lot of people glance at it" — <span className="text-white">"did this
          change someone's behavior."</span> Did they save it, share it, rewatch it, or message
          someone about it. Everything in this guide is built around that shift: from a follower
          graph to an interest graph, from raw reach to trust signals that actually convert to
          revenue.
        </p>
        <div className="relative mx-auto mt-10 max-w-3xl overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-fuchsia-500/10">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          <img src={COVER_URL} alt="The Instagram Playbook cover" className="w-full object-cover" />
        </div>
      </div>
    </section>
  );
}

function WhatsInside() {
  return (
    <section className="border-b border-white/10 bg-[#08080f]">
      <div className="mx-auto max-w-4xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">What's inside</h2>
          <p className="mt-4 text-white/60">7 no-fluff chapters. Every one ends with an apply-it-today step.</p>
          <p className="mt-2 text-sm text-white/40">
            Read it as a PDF, or take it as an interactive lesson-by-lesson course with progress
            tracking and a completion certificate — your choice after checkout.
          </p>
        </div>
        <div className="mt-12 space-y-4">
          {CHAPTERS.map((chapter) => (
            <div
              key={chapter.number}
              className="group relative flex gap-5 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-0.5 hover:border-fuchsia-400/30 hover:bg-white/[0.05]"
            >
              <div className="absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-fuchsia-500 to-violet-500 opacity-0 transition group-hover:opacity-100" />
              <div className="flex h-10 w-10 flex-none items-center justify-center rounded-full bg-gradient-to-br from-fuchsia-500 to-violet-500 text-sm font-bold shadow-lg shadow-fuchsia-500/20">
                {chapter.number}
              </div>
              <div>
                <h3 className="text-lg font-semibold">{chapter.title}</h3>
                <p className="mt-1.5 text-sm text-white/60">{chapter.blurb}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhoFor() {
  return (
    <section className="border-b border-white/10">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-8 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/[0.04] p-8">
            <h3 className="text-xl font-bold text-emerald-300">This is for you if...</h3>
            <ul className="mt-5 space-y-3 text-white/75">
              {[
                "You run a real brand, product, or service on Instagram",
                "You're posting consistently but reach has plateaued or dropped",
                "You want to know what actually changed in 2026, not recycled 2022 advice",
                "You want growth that converts to revenue, not just impressions",
                "You're starting from zero and want to skip the trial-and-error phase",
              ].map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="text-emerald-400">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-8">
            <h3 className="text-xl font-bold text-white/70">This isn't for you if...</h3>
            <ul className="mt-5 space-y-3 text-white/50">
              {[
                "You want a hack for going viral overnight with zero strategy",
                "You're looking for a full-time influencer growth playbook",
                "You're not willing to actually apply the daily action steps",
                "You expect the algorithm to never change again after this",
              ].map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="text-white/30">✕</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function Pricing(props: { onBuy: (planId: string) => void }) {
  return (
    <section className="border-b border-white/10 bg-[#08080f]" id="pricing">
      <div className="mx-auto max-w-5xl px-6 py-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Get the playbook</h2>
          <p className="mt-4 text-white/60">One-time payment. Instant access. No subscription.</p>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          <div className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:-translate-y-1 hover:border-white/20">
            <img
              src={COVER_URL}
              alt="Starter edition cover"
              className="mb-6 h-40 w-full rounded-xl object-cover"
            />
            <h3 className="text-lg font-semibold text-white/80">Starter</h3>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-4xl font-bold">$15</span>
              <span className="text-white/40">one-time</span>
            </div>
            <ul className="mt-6 flex-1 space-y-3 text-sm text-white/70">
              <li className="flex gap-2.5">
                <span className="text-fuchsia-400">✓</span>
                Full 7-chapter 2026 Instagram algorithm breakdown
              </li>
              <li className="flex gap-2.5">
                <span className="text-fuchsia-400">✓</span>
                Apply-it-today action step in every chapter
              </li>
              <li className="flex gap-2.5">
                <span className="text-fuchsia-400">✓</span>
                Instant PDF access after checkout
              </li>
            </ul>
            <button
              type="button"
              onClick={() => props.onBuy(STARTER_PLAN_ID)}
              className="mt-8 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Get Starter — $15
            </button>
          </div>

          <div className="relative flex flex-col rounded-2xl border-2 border-fuchsia-400/40 bg-gradient-to-b from-fuchsia-500/[0.08] to-transparent p-8 shadow-2xl shadow-fuchsia-500/10 transition duration-300 hover:-translate-y-1 hover:shadow-fuchsia-500/20">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-4 py-1 text-xs font-semibold uppercase tracking-wide">
              Most popular
            </span>
            <img
              src={GROWTH_COVER_URL}
              alt="Growth edition cover"
              className="mb-6 h-40 w-full rounded-xl object-cover"
            />
            <h3 className="text-lg font-semibold text-white">Growth</h3>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-4xl font-bold">$30</span>
              <span className="text-white/40">one-time</span>
            </div>
            <ul className="mt-6 flex-1 space-y-3 text-sm text-white/80">
              <li className="flex gap-2.5">
                <span className="text-fuchsia-400">✓</span>
                Everything in Starter, plus the 10-chapter Growth Premium Edition
              </li>
              <li className="flex gap-2.5">
                <span className="text-fuchsia-400">✓</span>
                Ch. 8 — The Advanced Monetization Playbook
              </li>
              <li className="flex gap-2.5">
                <span className="text-fuchsia-400">✓</span>
                Ch. 9 — The Content Systemization Blueprint
              </li>
              <li className="flex gap-2.5">
                <span className="text-fuchsia-400">✓</span>
                Ch. 10 — Paid Growth &amp; Cross-Platform Amplification
              </li>
              <li className="flex gap-2.5">
                <span className="text-fuchsia-400">✓</span>
                Bonus pack: 20+ hook swipe file + 30-day content calendar
              </li>
            </ul>
            <button
              type="button"
              onClick={() => props.onBuy(GROWTH_PLAN_ID)}
              className="mt-8 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Get Growth — $30
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="border-b border-white/10">
      <div className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Frequently asked questions
        </h2>
        <div className="mt-10 space-y-3">
          {FAQS.map((item) => (
            <FaqItem key={item.q} question={item.q} answer={item.a} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItem(props: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className={`rounded-xl border bg-white/[0.02] transition ${
        open ? "border-fuchsia-400/30 bg-white/[0.04]" : "border-white/10"
      }`}
    >
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="font-medium">{props.question}</span>
        <span
          className={`flex h-6 w-6 flex-none items-center justify-center rounded-full bg-white/5 text-white/50 transition duration-300 ${
            open ? "rotate-45 bg-fuchsia-500/20 text-fuchsia-300" : ""
          }`}
        >
          +
        </span>
      </button>
      {open ? <p className="px-5 pb-4 text-sm leading-relaxed text-white/60">{props.answer}</p> : null}
    </div>
  );
}

function QuoteSection() {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-[#08080f]">
      <div className="bg-grid absolute inset-0 opacity-60" />
      <div className="relative mx-auto max-w-3xl px-6 py-20 text-center">
        <span className="mx-auto text-4xl text-fuchsia-400/60">"</span>
        <p className="mt-4 text-2xl font-semibold leading-snug tracking-tight text-white/90 sm:text-3xl">
          If you work hard in all God has called you to do,
          <br className="hidden sm:block" /> you will achieve it.
        </p>
        <div className="mx-auto mt-6 h-px w-16 bg-gradient-to-r from-fuchsia-500 to-violet-500" />
      </div>
    </section>
  );
}

function ClosingCta(props: { onBuy: () => void }) {
  return (
    <section className="relative overflow-hidden border-b border-white/10">
      <div className="absolute left-1/2 top-0 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-fuchsia-500/10 blur-[100px]" />
      <div className="relative mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Instagram will change again. It always does.
        </h2>
        <p className="mt-6 text-lg text-white/70">
          Right now, most accounts are still optimizing for a version of the platform that doesn't
          exist anymore — which means the accounts that adapt first get the reach the slow ones are
          leaving on the table. You now know what actually works in 2026. Go apply it.
        </p>
        <button
          type="button"
          onClick={props.onBuy}
          className="mt-8 rounded-full bg-gradient-to-r from-fuchsia-500 to-violet-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-fuchsia-500/25 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-fuchsia-500/40"
        >
          Get the playbook
        </button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative px-6 py-10 text-center text-sm text-white/30">
      <div className="mx-auto mb-6 h-px w-full max-w-6xl bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      © 2026 The Instagram Playbook. Powered by Whop.
    </footer>
  );
}
