// Data model for the Coach AI Prompt Tool.
// Based on the "Coach AI Operating System" blueprint: a reusable Coach Context
// File plus a small library of complete prompt chains (not a bag of loose prompts).

// TODO: replace with the real plan id from your Whop dashboard
// (Products → create a one-time $49 plan → copy its plan_... id here).
// Checkout will not work until this is a real plan id.
export const COACH_CORE_PLAN_ID = "plan_REPLACE_WITH_COACH_CORE_PLAN_ID";
export const COACH_CORE_PRICE = "$49";

export type ContextFieldKey =
  | "niche"
  | "idealClient"
  | "methodology"
  | "offer"
  | "brandVoice"
  | "boundaries"
  | "proof"
  | "faqs"
  | "cta";

export interface ContextField {
  key: ContextFieldKey;
  label: string;
  placeholder: string;
  helper: string;
}

export const CONTEXT_FIELDS: ContextField[] = [
  {
    key: "niche",
    label: "Your niche",
    placeholder: "e.g. Executive coach for first-time SaaS founders scaling past $1M ARR",
    helper: "Who you serve and the transformation you're known for.",
  },
  {
    key: "idealClient",
    label: "Ideal client",
    placeholder: "e.g. Founder-CEOs, 3-8 years in, strong product but struggling to lead a team past 15 people",
    helper: "Be specific — role, stage, and the moment they realize they need you.",
  },
  {
    key: "methodology",
    label: "Your methodology",
    placeholder: "e.g. The 3-part Clarity → Capacity → Command framework I use in every engagement",
    helper: "The named process or point of view that makes your coaching yours.",
  },
  {
    key: "offer",
    label: "Current offer(s)",
    placeholder: "e.g. 12-week 1:1 executive coaching package, $6,000. Also run a quarterly group cohort.",
    helper: "What you're actually selling right now, with format and price if relevant.",
  },
  {
    key: "brandVoice",
    label: "Brand voice",
    placeholder: "e.g. Direct, warm, no jargon. Short sentences. Zero hustle-culture language.",
    helper: "How you sound — tone, sentence style, words you'd never use.",
  },
  {
    key: "boundaries",
    label: "Boundaries and do-not-use-AI-for list",
    placeholder: "e.g. Never diagnose, never give legal/financial/medical advice, never promise a guaranteed outcome",
    helper: "What AI output must never claim or do on your behalf.",
  },
  {
    key: "proof",
    label: "Proof points",
    placeholder: "e.g. Helped 40+ founders through Series A leadership transitions; 9.7/10 avg client rating",
    helper: "Results, credentials, or testimonials worth referencing.",
  },
  {
    key: "faqs",
    label: "Frequently asked questions",
    placeholder: "e.g. \"How is this different from therapy?\" \"Do you work with non-technical founders?\"",
    helper: "Questions prospects or clients ask most often.",
  },
  {
    key: "cta",
    label: "Preferred call to action",
    placeholder: "e.g. Book a free 20-minute fit call at the link in bio",
    helper: "The action you want every piece of content or message to point to.",
  },
];

export type ContextFile = Record<ContextFieldKey, string>;

export const EMPTY_CONTEXT: ContextFile = {
  niche: "",
  idealClient: "",
  methodology: "",
  offer: "",
  brandVoice: "",
  boundaries: "",
  proof: "",
  faqs: "",
  cta: "",
};

export interface WorkflowInput {
  key: string;
  label: string;
  placeholder: string;
  multiline?: boolean;
}

export interface Workflow {
  id: string;
  number: number;
  name: string;
  summary: string;
  deliverables: string[];
  guardrail: string;
  inputs: WorkflowInput[];
  buildPrompt: (context: ContextFile, inputs: Record<string, string>) => string;
}

const CONTEXT_BLOCK = (c: ContextFile) => `COACH CONTEXT FILE
- Niche: ${c.niche || "[not provided]"}
- Ideal client: ${c.idealClient || "[not provided]"}
- Methodology: ${c.methodology || "[not provided]"}
- Current offer(s): ${c.offer || "[not provided]"}
- Brand voice: ${c.brandVoice || "[not provided]"}
- Boundaries / do-not-use-AI-for: ${c.boundaries || "[not provided]"}
- Proof points: ${c.proof || "[not provided]"}
- Common FAQs: ${c.faqs || "[not provided]"}
- Preferred call to action: ${c.cta || "[not provided]"}`;

const GUARDRAIL_FOOTER = `Rules:
- Write in the brand voice above, not a generic AI tone. Do not invent client details, results, or credentials beyond what's listed.
- Do not diagnose, give medical/legal/financial advice, or promise a guaranteed outcome.
- Flag anything you're unsure of instead of making it up.
- I will review and edit everything before it goes out.`;

export const WORKFLOWS: Workflow[] = [
  {
    id: "content-week",
    number: 1,
    name: "One idea to a week of content",
    summary: "Turn a single client problem or lesson into a full week of ready-to-edit content.",
    deliverables: [
      "A clear point of view",
      "A short-form post",
      "A longer-form post",
      "An email",
      "A video outline",
      "A call to action",
      "A repurposing checklist",
    ],
    guardrail: "Review every output for accuracy and your real voice before publishing.",
    inputs: [
      {
        key: "idea",
        label: "The client problem or lesson",
        placeholder: "e.g. Founders wait too long to hire their first ops hire and burn out doing $20/hr work",
        multiline: true,
      },
    ],
    buildPrompt: (c, i) => `${CONTEXT_BLOCK(c)}

TASK: One idea to a week of content

Here is one client problem or lesson from my coaching practice:
"${i.idea || "[describe the problem or lesson]"}"

Using my context above, turn this single idea into a full week of content:
1. A clear point of view (1-2 sentences I could say out loud)
2. A short-form post (Instagram/LinkedIn, under 150 words)
3. A longer-form post (600-900 words, my methodology woven in)
4. A short email to my list built around this idea
5. A video/reel outline (hook, 3 beats, close) — no full script, just beats
6. A call to action that points to: ${c.cta || "[my preferred CTA]"}
7. A repurposing checklist — 5 quick ways to reuse this idea elsewhere

${GUARDRAIL_FOOTER}`,
  },
  {
    id: "offer-from-audience",
    number: 2,
    name: "Audience language to a clear offer",
    summary: "Cluster real client language into pains, outcomes, and objections — then draft an offer.",
    deliverables: [
      "Clustered recurring pains",
      "Clustered desired outcomes",
      "Clustered objections and phrases",
      "A draft package page",
      "Discovery-call questions",
    ],
    guardrail: "Ground the offer in what people actually said — don't invent a market from imagination.",
    inputs: [
      {
        key: "raw",
        label: "Raw audience language (interviews, survey answers, comments, notes)",
        placeholder: "Paste quotes, comments, or notes — one per line works well",
        multiline: true,
      },
    ],
    buildPrompt: (c, i) => `${CONTEXT_BLOCK(c)}

TASK: Audience language to a clear offer

Here is raw language from my audience (interviews, survey answers, comments, or notes):
"""
${i.raw || "[paste interview notes, survey answers, comments, or DMs]"}
"""

Using my context above:
1. Cluster the recurring pains you see, in their own words where possible
2. Cluster the desired outcomes they're describing
3. Cluster objections and the exact phrases they use for them
4. Using only what's actually in this language (don't invent needs I haven't seen evidence for), draft a package/offer page: promise, who it's for, what's included, and price framing based on my current offer(s): ${c.offer || "[my current offer]"}
5. Write 6 discovery-call questions that would confirm whether a prospect matches this pattern

${GUARDRAIL_FOOTER}`,
  },
  {
    id: "discovery-followup",
    number: 3,
    name: "Discovery call to ethical follow-up",
    summary: "Prep for a discovery call and draft a personalized, non-pressuring follow-up.",
    deliverables: [
      "A call preparation sheet",
      "A summary of stated goals",
      "A personalized follow-up draft",
      "Questions for you to verify",
    ],
    guardrail: "Must not fabricate a diagnosis or use pressure-based sales tactics.",
    inputs: [
      {
        key: "notes",
        label: "What the prospect said (their stated goals, situation, questions)",
        placeholder: "e.g. Wants to scale past 10 employees, currently doing everything herself, worried about letting go",
        multiline: true,
      },
    ],
    buildPrompt: (c, i) => `${CONTEXT_BLOCK(c)}

TASK: Discovery call to ethical follow-up

Here is what the prospect told me (their stated goals and situation):
"""
${i.notes || "[what the prospect said]"}
"""

Using my context above:
1. Build a short call preparation sheet: what to listen for, and 3 questions I should ask to understand their real situation
2. Summarize their stated goals in plain language — do not add interpretation I haven't given you
3. Draft a personalized follow-up message (not generic) that references what they actually said, addresses common FAQs where relevant (${c.faqs || "[my FAQs]"}), and ends with: ${c.cta || "[my preferred CTA]"}
4. List anything in their goals I should verify directly with them rather than assume

Do not diagnose their situation, imply a guaranteed outcome, or use urgency/pressure tactics in the follow-up.

${GUARDRAIL_FOOTER}`,
  },
  {
    id: "session-to-plan",
    number: 4,
    name: "Session to client action plan",
    summary: "Turn approved, minimized session notes into a summary and next steps.",
    deliverables: [
      "A session summary",
      "Reflection questions",
      "Next actions",
      "A check-in message",
    ],
    guardrail: "Only use notes you've already approved and minimized. Verify everything before sending to the client.",
    inputs: [
      {
        key: "sessionNotes",
        label: "Approved, minimized session notes (no identifying client details)",
        placeholder: "e.g. Client committed to delegating hiring decisions this month; struggles with trusting the team lead",
        multiline: true,
      },
    ],
    buildPrompt: (c, i) => `${CONTEXT_BLOCK(c)}

TASK: Session to client action plan

Here are my approved, minimized notes from a coaching session (already stripped of identifying details):
"""
${i.sessionNotes || "[approved, de-identified session notes]"}
"""

Using my context above:
1. Draft a short session summary in my voice
2. Write 3-5 reflection questions to send the client
3. List clear next actions based only on what's in the notes
4. Draft a brief check-in message I can send in a few days

Do not infer anything about the client's mental health, diagnose, or add commitments they didn't actually make. I will verify and edit everything before sending.

${GUARDRAIL_FOOTER}`,
  },
  {
    id: "program-builder",
    number: 5,
    name: "Expertise to a four-week program",
    summary: "Structure a defined outcome and method into a multi-week program.",
    deliverables: [
      "Weekly objectives",
      "Exercises and worksheets",
      "Reminders",
      "Facilitator notes",
    ],
    guardrail: "You remain responsible for the intellectual quality, suitability, and delivery of the program.",
    inputs: [
      {
        key: "outcome",
        label: "Defined outcome",
        placeholder: "e.g. Founders leave able to run a delegation-first leadership rhythm with their team",
      },
      {
        key: "weeks",
        label: "Number of weeks",
        placeholder: "e.g. 4",
      },
    ],
    buildPrompt: (c, i) => `${CONTEXT_BLOCK(c)}

TASK: Expertise to a ${i.weeks || "4"}-week program

Outcome I want participants to reach: "${i.outcome || "[the defined outcome]"}"
Using my methodology: ${c.methodology || "[my methodology]"}

Using my context above, structure a ${i.weeks || "4"}-week program:
1. A weekly objective for each week, building toward the outcome
2. One core exercise or worksheet per week (describe it, don't just name it)
3. A short reminder/nudge message to send participants each week
4. Facilitator notes for me — what to watch for, common sticking points, and how to adapt

I remain responsible for the intellectual quality and suitability of this program for my specific participants — flag anywhere you're guessing rather than working from my methodology.

${GUARDRAIL_FOOTER}`,
  },
];
