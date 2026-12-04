export const profile = {
  name: "Satyam",
  headline: "Hands-on senior engineer · Fintech, rewards & AI · End-to-end systems",
  intro: [
    "I take ambiguous product ideas to production systems used by real customers, and I stay close to the code the whole way. I build complete systems where correctness matters: money movement, rewards ledgers, bookings and partner integrations, where retries, duplicate webhooks and half-finished partner calls are normal and have to be designed for.",
    "As a founding engineer at ANQ, I built the Rewards & Custody system of a multi-tenant fintech platform, from the rules engine that decides what customers earn to gold and crypto custody backed by real assets at partners. I've also built a microservice flight-booking platform, and AlphaTribe, an AI pipeline that turns stock-exchange filings into a social feed.",
    "AI coding tools are part of my daily workflow: exploring requirements, drafting implementation plans, writing tests, debugging and reviewing code. I use them to move faster, and I still check every change with tests and my own judgment.",
  ],
  // Leave a field empty to hide it on the site.
  links: {
    email: "",
    linkedin: "",
    github: "",
    resume: "",
  },
};

export const fit = [
  {
    title: "From ambiguous idea to shipped outcome",
    body: "As a founding engineer, there was rarely a finished spec. Requirements like \"reward card spends in gold or Bitcoin\" became schemes, rules, lock-in, custody and partner integrations that real customers used. I'm comfortable owning a feature from the first conversation to production and the metrics after it.",
  },
  {
    title: "Fintech and rewards: the bonus",
    body: "I've built rewards that are earned, locked, unlocked, expired and backed by real assets, with issuance pools, ledgers, idempotent allocation and reconciliation against partners. A miles currency that never expires needs the same exact, auditable balances. My flight-booking work covers the other end: getting a redemption to a confirmed seat.",
  },
  {
    title: "Technical depth across systems, data and AI",
    body: "Concurrency-safe seat holds, sagas with explicit undo steps, the outbox pattern, payment idempotency enforced by the database. On the AI side, AlphaTribe runs PDF extraction and LLM summarisation of ~5,000 filings a day, with model fallback and per-call cost tracking.",
  },
  {
    title: "AI-augmented, with judgment",
    body: "I use AI coding tools every day for planning, implementation, tests, debugging and review. The speed is real, but the output still has to pass tests, match the design and make sense to the next engineer. I'm happy to share the patterns that work for me with the team.",
  },
  {
    title: "Fast, but not careless",
    body: "I ship simple first and make it safe: idempotency keys, reconciliation jobs, dead-letter queues, structured logs and alerts for stuck states. Every system here has its trade-offs written down, like PostgreSQL over Redis locks for seats, RabbitMQ over Kafka, and a synchronous path for Mint.",
  },
  {
    title: "Ownership and clear communication",
    body: "I care about outcomes, not tickets: noticing reliability gaps before customers do, writing designs others can review, and explaining trade-offs to product, business and operations in plain language. This site is one example of how I like to communicate technical work.",
  },
];

export const homework = {
  intro:
    "Before this conversation I read the MaxOS series, the open-source spec and First time CTO. These are the ideas I'd bring into the job, and where they already show up in my work.",
  notes: [
    {
      source: "First time CTO, Part 1",
      quote: "Momentum > Perfection.",
      takeaway:
        "Pick the familiar tool, write down the assumptions behind it, and revisit them when they're proven wrong. Every design here has its assumptions labelled as assumptions.",
    },
    {
      source: "First time CTO, Part 2",
      quote: "I would pick Postgres from day one.",
      takeaway:
        "Noted, and agreed. ANQ and the flight-booking platform keep money and seats in PostgreSQL. AlphaTribe uses MongoDB, and its trade-off table already says Postgres wins once billing grows.",
    },
    {
      source: "MaxOS, Part 2",
      quote: "Every system you build is a system you maintain.",
      takeaway:
        "The first question in a design review is what we can avoid building. The second is what the smallest working version looks like.",
    },
    {
      source: "MaxOS, Part 4",
      quote: "30+ services, two tools.",
      takeaway:
        "One chokepoint for credentials, audit and rate limits. Same reason every Koshex and Mudrex call at ANQ goes through one connector layer with a log for each call. The Google Docs incident is now my favourite argument for it.",
    },
    {
      source: "MaxOS, Part 5",
      quote: "Parts of your system end up being opinions rather than guarantees.",
      takeaway:
        "In AlphaTribe, LLM output is treated as an opinion: retries, a fallback provider, documents skipped when they aren't worth the cost, and the cost of every call logged.",
    },
    {
      source: "The 18,000-line post",
      quote: "Is this worth it, given how often this actually happens?",
      takeaway:
        "So I re-reviewed my own designs at HeyMax scale. The verdicts are just below.",
    },
  ],
};

export const worthIt = [
  {
    mechanism: "Outbox relay + Redis queue + dead-letter queue",
    project: "ANQ Rewards",
    verdict: "Trim",
    reason:
      "At ~2 allocations a second, a Postgres outbox table polled by a worker (FOR UPDATE SKIP LOCKED) is enough. A status column plus an alert does the dead-letter job. I'd add the separate queue when the backlog is measured, not imagined.",
  },
  {
    mechanism: "Freeze money movement when a ledger invariant breaks",
    project: "ANQ Custody",
    verdict: "Keep",
    reason:
      "Wrong money is expensive and hard to undo, and a frozen account is cheap to unfreeze. It's the same asymmetry as keeping a human in charge of promoting learnings.",
  },
  {
    mechanism: "Two-channel OTP + 24-hour cool-down on crypto withdrawals",
    project: "ANQ Custody",
    verdict: "Depends",
    reason:
      "I'd ask for the fraud and support-ticket numbers first. If fraud is rare, the cool-down costs every honest user and protects almost no one.",
  },
  {
    mechanism: "Pre-computed one-stop routes in Redis",
    project: "Flight booking",
    verdict: "Keep",
    reason:
      "At ~100 searches per booking, the cache pays for itself. At low traffic I'd compute routes on request and delete the Route Builder.",
  },
];

export const autopilot = {
  ticket: "HEY-2026 · Hire a hands-on senior engineer",
  columns: [
    { state: "Backlog", note: "Ambiguous idea: \"we need another engineer\"." },
    {
      state: "In Planning",
      note: "Plan drafted (this site) and signed off by a human, the most consequential moment in the pipeline.",
    },
    { state: "In Coding", note: "Earlier rounds done. Owned the PR through review." },
    {
      state: "In Testing",
      note: "Final round: checked against staging by the people who'd work with it.",
    },
    { state: "Verified", note: "Reflection: write down what's worth not repeating." },
  ],
  current: "In Testing",
};

export const confession = {
  title: "Yes, I built a website for one interview",
  lines: [
    "I know. A few slides would have done the job, and a whole website for one conversation is a little extra. Possibly cringe. I made peace with that somewhere around the third Mermaid diagram.",
    "But code is cheap now, and I'd rather show my trade-offs than describe them. I'm also aware of the irony of over-building something for a team that values knowing when not to build. This is what commitment looks like when it's written in TypeScript.",
  ],
  facts: [
    "No bird strikes or CrowdStrikes happened during the making of this site.",
    "Built with an AI coding agent as my pair programmer, which felt right for a role that asks for exactly that.",
    "Every diagram zooms, in case you want to go down the rabbit hole.",
    "Database used by this site: none. If it ever needs one, it's Postgres from day one.",
    "No product for parents matching their kids' playmates was pitched in the making of this site.",
    "Max Miles issued by this website: zero. Unless you sneeze ↓",
  ],
};
