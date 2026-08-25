export const STARTER_PLAN_ID = "plan_Gb0bCk35eYIrh";
export const GROWTH_PLAN_ID = "plan_bpvIo75DiFVsQ";

export const CHAPTERS = [
  {
    number: 1,
    title: "Why Your Old Strategy Stopped Working",
    blurb:
      "Why posting often and chasing likes now actively works against you — and the one question Instagram's 2026 ranking systems ask about every post.",
  },
  {
    number: 2,
    title: "The Interest Graph: How Discovery Actually Happens Now",
    blurb:
      "The shift from the follower graph to the interest graph — and why brand-new accounts can now outperform accounts with 10x the followers.",
  },
  {
    number: 3,
    title: "Niche Clarity Beats Content Volume",
    blurb:
      "Why posting across five unrelated topics actively slows your growth, and how to pick a lane the algorithm can build conviction around.",
  },
  {
    number: 4,
    title: "The Watch Time Trap (and How to Use It on Purpose)",
    blurb:
      "Why longer videos don't win — and how to engineer rewatch value on purpose instead of padding runtime.",
  },
  {
    number: 5,
    title: "Turning Followers Into Buyers: Trust Signals That Convert",
    blurb:
      "Reach solves discovery, not revenue. The specific trust signals that move an audience from watching to buying.",
  },
  {
    number: 6,
    title: "The First 30 Days: A Framework for Starting From Zero",
    blurb:
      "A day-by-day framework for the first month on a new or stalled account — including exactly what to do in weeks 1 through 4.",
  },
  {
    number: 7,
    title: "The Mistakes That Quietly Kill Your Reach",
    blurb:
      "The five habits that leak reach slowly without ever looking like a big mistake — and how to spot which one you're making.",
  },
] as const;

export const QUIZ_QUESTIONS = [
  {
    q: "How much time can you dedicate to content each week?",
    options: [
      { label: "An hour or two — I need the fast, clear path", weight: 0 },
      { label: "Several hours — I want to build a real system", weight: 1 },
    ],
  },
  {
    q: "What's your biggest goal right now?",
    options: [
      { label: "Understand what actually changed on Instagram", weight: 0 },
      { label: "Turn my content into consistent buyers, starting this week", weight: 1 },
    ],
  },
  {
    q: "Do you already have a posting habit?",
    options: [
      { label: "Not really — I'm close to starting from zero", weight: 0 },
      { label: "Yes, I post regularly and want to scale what's working", weight: 1 },
    ],
  },
] as const;

export const FAQS = [
  {
    q: "What's the difference between Starter and Growth?",
    a: "Starter gets you the full 7-chapter playbook — every chapter covered above, in full. Growth includes everything in Starter plus a 20+ hook swipe file for your first 3 seconds and a 30-day content calendar template, so you're not just reading the strategy — you're posting it the same day.",
  },
  {
    q: "Is this a one-time payment?",
    a: "Yes. Starter is a one-time $15 payment and Growth is a one-time $30 payment. No subscription, no recurring charge.",
  },
  {
    q: "How do I get the ebook after I buy?",
    a: "Instantly. After checkout you get access to a private area on Whop with the PDF (and bonuses, if you bought Growth) ready to download immediately.",
  },
  {
    q: "Is this for personal influencer accounts or brand pages?",
    a: "This is written specifically for people running a real brand or business account — not full-time influencers. Every chapter's \"apply this today\" step assumes you have a product, service, or offer behind your content.",
  },
  {
    q: "Will this still work after the algorithm changes again?",
    a: "The tactics are built around the core mechanics driving 2026 discovery — the interest graph, watch-time signals, and trust signals — not a single trending format. When Instagram shifts again, Growth members get priority access to updates.",
  },
  {
    q: "What if it's not useful to me?",
    a: "Every purchase runs through Whop's checkout, so your payment method and order are protected the same way as everywhere else on the platform. Reach out through the community and we'll make it right.",
  },
] as const;
