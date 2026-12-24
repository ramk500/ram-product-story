// Elicit case study. Independent, self-initiated study by Ram; not affiliated with Elicit.
// Rules (from Ram's brief): no invented company data, interviews or baselines. Every claim carries a label.
export type Label = "Verified" | "Vendor claim" | "User-reported" | "Hypothesis" | "Illustrative";
export type Claim = { text: string; label: Label; src?: number[] };

export const meta = {
  slug: "elicit",
  product: "Elicit",
  category: "AI research assistant · B2B SaaS",
  title: "Making AI-extracted research data faster to verify in Elicit",
  kicker: "Independent product case study",
  summary:
    "Elicit pulls data out of research papers into tables. Reviewers still have to check every value against the source, one cell at a time. I propose a verification mode that tells reviewers where to look first and records what was checked.",
  disclaimer:
    "This is a self-initiated study based on public sources. I am not affiliated with Elicit and have no access to its internal data. I have used the product lightly; a full hands-on audit is listed as an open task.",
  researched: "December 2026",
  facts: [
    { k: "Type", v: "Self-initiated case study" },
    { k: "Method", v: "Desk research, 26 public sources" },
    { k: "Primary research", v: "Designed, not yet run" },
    { k: "Output", v: "Case study, PRD, wireframes" },
  ],
};

export const execSummary = {
  problem:
    "Evidence-synthesis reviewers using Elicit must verify every extracted value against its source paper. Elicit shows the supporting quote for each cell, but every cell looks equally trustworthy and nothing records which ones a human has checked.",
  evidence:
    "Four independent studies found extraction quality that is useful but uneven: strong on study design and population, weaker on outcomes and intervention effects. Elicit's own guidance tells reviewers to verify extracted answers against the source.",
  solution:
    "Verification mode: a risk-ordered review queue inside the extraction table, a one-keystroke confirm or correct action beside the source quote, and an exportable verification log for the review's methods section.",
  why: "It fits Elicit's stated priority of accuracy and defendability, it builds on signals the product already has, and it needs no new model for a first version.",
  measure:
    "Share of extracted cells with a human verification status, and median time per verified cell, with a guardrail on errors missed in cells marked lower risk.",
  ask: "Run the offline test of the risk rules on published human-checked datasets first. Build only if the rules catch most errors while flagging a minority of cells.",
};

export const productUnderstanding: { heading: string; claims: Claim[] }[] = [
  {
    heading: "Vision and value proposition",
    claims: [
      {
        text: "Elicit describes itself as an AI research assistant; its mission is to scale up good reasoning, starting with evidence synthesis.",
        label: "Verified",
        src: [2, 3],
      },
      {
        text: "It was spun out of the non-profit Ought and is a public benefit corporation.",
        label: "Verified",
        src: [2],
      },
    ],
  },
  {
    heading: "Core functionality",
    claims: [
      {
        text: "Search across 138M+ papers and 500K+ clinical trials, data extraction into tables, cited research reports, a systematic review workflow, a Research Agent, an API and an MCP server.",
        label: "Verified",
        src: [1, 4],
      },
      {
        text: "The systematic review workflow runs search, abstract and full-text screening, extraction and reporting, and was updated for PRISMA 2020 in May 2026.",
        label: "Verified",
        src: [3],
      },
    ],
  },
  {
    heading: "Customers",
    claims: [
      {
        text: "Primary: academic researchers and students running literature and systematic reviews. Secondary: life-science, medical affairs, market access and policy teams.",
        label: "Verified",
        src: [2, 3],
      },
      {
        text: "Elicit reported 400,000+ monthly researchers in February 2025, and more than $3M annual revenue in a January 2025 hiring post.",
        label: "Vendor claim",
        src: [2, 25],
      },
    ],
  },
  {
    heading: "Business model",
    claims: [
      {
        text: "Freemium, per-seat subscriptions: Basic (free), Plus, Pro, Scale and Enterprise, with separate academic and industry prices. Systematic reviews, API access and collaboration sit in higher tiers.",
        label: "Verified",
        src: [1],
      },
      {
        text: "Reports, the agent and reviews draw on a monthly usage allowance.",
        label: "Verified",
        src: [1, 6],
      },
    ],
  },
  {
    heading: "Positioning and differentiation",
    claims: [
      {
        text: "The CEO's 2025 strategy talk states Elicit explicitly prioritises accuracy and defendability over raw speed, for users who need to get it right.",
        label: "Verified",
        src: [5],
      },
      {
        text: "Elicit says every extraction is one click from the quote, table or figure it came from.",
        label: "Vendor claim",
        src: [3],
      },
    ],
  },
  {
    heading: "Likely strategic objectives",
    claims: [
      {
        text: "Move up-market from individual academics to enterprise teams in pharma and biotech, where audit trails and compliance are buying criteria.",
        label: "Hypothesis",
        src: [2, 3, 5],
      },
      {
        text: "Become the evidence layer other AI agents call, through the API and MCP server.",
        label: "Hypothesis",
        src: [4],
      },
    ],
  },
  {
    heading: "Maturity and growth constraints",
    claims: [
      {
        text: "Product-market fit with academics, with growth reported as word of mouth.",
        label: "Vendor claim",
        src: [5],
      },
      {
        text: "Growth into regulated, high-stakes work is limited by how much reviewers and methodologists trust the output without re-doing the work.",
        label: "Hypothesis",
        src: [8, 18],
      },
    ],
  },
];

export const competitors = [
  {
    name: "Covidence",
    type: "Direct · review workflow",
    value: "Standard systematic review platform with human-led screening and extraction.",
    extraction:
      "AI suggests values for set fields with a supporting quote; a reviewer accepts or rejects each one. No user-facing export of the accept/reject log yet.",
    gap: "Human-first and trusted, but AI covers fixed fields only.",
    src: [16],
  },
  {
    name: "Rayyan",
    type: "Direct · review workflow",
    value: "Screening platform that added AI extraction.",
    extraction: "Markets AI extraction 'with human verification', linked to source studies.",
    gap: "Details of the verification flow not confirmed from public pages.",
    src: [17],
  },
  {
    name: "Consensus",
    type: "Indirect · evidence answers",
    value: "Fast answers on what the literature says about a question.",
    extraction: "Summarises top papers; offers data extraction on paid plans.",
    gap: "Built for orientation, not an auditable extraction table.",
    src: [21, 22],
  },
  {
    name: "Undermind",
    type: "Indirect · discovery",
    value: "High-recall search on narrow scientific questions.",
    extraction: "Focus is finding papers rather than extracting from them.",
    gap: "Complements rather than replaces extraction.",
    src: [22],
  },
  {
    name: "ChatGPT and other general assistants",
    type: "Indirect · substitute",
    value: "General-purpose, already paid for by many researchers.",
    extraction:
      "One study found extraction performance similar to Elicit on 30 articles (F1 90% vs 92%).",
    gap: "No structured review workflow or per-cell audit trail.",
    src: [12],
  },
];

export const marketTrends: Claim[] = [
  {
    text: "Cochrane, Campbell, JBI and CEE issued a joint 2025 position: AI may be used in evidence synthesis with human oversight, and its use must be transparently reported.",
    label: "Verified",
    src: [18],
  },
  {
    text: "In a 2026 survey preprint of 594 researchers, 53% had used AI in systematic reviews; non-adopters cited reliability and hallucination as the main barriers.",
    label: "Verified",
    src: [20],
  },
  {
    text: "A 2026 study of a human-AI review system found that mandatory checkpoints alone do not ensure oversight actually happens; checkpoint design matters.",
    label: "Verified",
    src: [19],
  },
  {
    text: "The opportunity gap is not 'who extracts data' (several tools do) but 'who makes human verification cheap and provable'.",
    label: "Hypothesis",
  },
];

export const research = {
  method: [
    "Secondary research only, December 2026: Elicit's pricing page, blog, help centre and a public talk; peer-reviewed and preprint evaluations; a university library guide; competitor help pages; Reddit threads; independent review sites.",
    "26 sources in total, listed in the bibliography with links.",
  ],
  limits: [
    "Most independent evaluations tested earlier versions of Elicit; current accuracy may differ.",
    "Public user reviews are thin: Capterra shows one review, and the G2 listing found appears to be a different product of the same name. About six relevant Reddit threads were found.",
    "No interviews or surveys have been run. The guide and questionnaire below are ready to use.",
    "I have not audited the current extraction screen hands-on, so what Elicit already offers beyond per-cell quotes is an open assumption.",
  ],
  themes: [
    {
      theme: "Extraction is good on simple fields, weaker on nuanced ones",
      points: [
        {
          text: "On 20 trials, 45.7% of Elicit's extractions were 'partially equal' to a human's and 4.3% 'deviating'; intervention effects were 'partially equal' in 95% of cases.",
          label: "Verified",
          src: [9],
        },
        {
          text: "On 30 articles, recall was 100% for study design and population but 77% for review-specific variables, with four confabulations.",
          label: "Verified",
          src: [12],
        },
        {
          text: "A glaucoma study rated 51.4% of extractions accurate, 12.5% incorrect and 22.4% missing.",
          label: "Verified",
          src: [10],
        },
      ] as Claim[],
    },
    {
      theme: "Verification is expected, and it is where the time goes",
      points: [
        {
          text: "Elicit's own 2026 slides for reviewers say: verify extracted answers against the source, including outcome data.",
          label: "Verified",
          src: [8],
        },
        {
          text: "Elicit states PRISMA 2020 requires verifying every extracted value, and that manual checking 'eats up much of the time saved by using AI' in tools without source links.",
          label: "Vendor claim",
          src: [3],
        },
        {
          text: "Independent reviewers advise reinvesting saved time into checking fields against PDFs.",
          label: "User-reported",
          src: [24],
        },
      ] as Claim[],
    },
    {
      theme: "Agreement is a usable trust signal",
      points: [
        {
          text: "Across 602 data points, when Elicit and a human reviewer extracted the same value it was correct in 100% of cases; the authors propose Elicit as a second reviewer.",
          label: "Verified",
          src: [11],
        },
      ] as Claim[],
    },
    {
      theme: "Contradictory evidence",
      points: [
        {
          text: "Elicit reports 96% accuracy on methods, participants and interventions, and cites a preprint trial in which its 1.0% hallucination rate matched experienced human reviewers across 5,100 data points.",
          label: "Vendor claim",
          src: [3, 26],
        },
        {
          text: "If current accuracy is that high, the problem shifts from 'find the errors' to 'prove the checking was done' — which the proposed log still addresses.",
          label: "Hypothesis",
        },
      ] as Claim[],
    },
    {
      theme: "Missing full text lowers quality",
      points: [
        {
          text: "Without the PDF, Elicit can only extract from the abstract, and may not find the value.",
          label: "Verified",
          src: [6],
        },
      ] as Claim[],
    },
  ],
  interviewGuide: [
    "Tell me about the last review where you extracted data from papers. What tools did you use at each step?",
    "Walk me through how you checked the extracted values. Show me if you can.",
    "Which fields do you trust least, and how did you learn that?",
    "How do you decide a value is 'checked'? Where do you record that?",
    "Have you ever found an error late? What happened next?",
    "What does your supervisor, journal or client ask you to report about AI use and checking?",
    "If you had half the time, which cells would you check and which would you skip?",
    "What would make you comfortable checking fewer cells?",
  ],
  survey: [
    "What is your role? (student, academic researcher, methodologist or librarian, industry reviewer, other)",
    "How many reviews with data extraction did you complete in the last 12 months?",
    "Which tools did you use for extraction? (multi-select)",
    "What share of AI-extracted values do you check against the source? (all, most, a sample, few, none)",
    "Roughly how long does checking one paper's extracted row take you?",
    "Which fields most often need correction? (design, population, intervention, outcomes, effect sizes, other)",
    "How do you record which values were checked? (not recorded, spreadsheet column, notes, tool feature, other)",
    "How confident are you that your final extraction table is error-free? (1–5)",
  ],
};

export const segments = [
  {
    name: "Evidence-synthesis reviewer",
    who: "PhD students, research assistants and methodologists running systematic or scoping reviews.",
    need: "A table they can defend to supervisors and journals.",
    primary: true,
  },
  {
    name: "Industry evidence team",
    who: "Medical affairs, HEOR and market access analysts producing regulated reports.",
    need: "Audit trail and speed across many reviews.",
    primary: false,
  },
  {
    name: "Exploring researcher",
    who: "Academics and students mapping a topic before committing to a review.",
    need: "A quick, good-enough overview.",
    primary: false,
  },
];

export const segmentWhy =
  "I prioritise the evidence-synthesis reviewer: the independent evidence is about this user, they feel verification cost most directly, and a solution for them is the foundation enterprise teams need. Explorers tolerate small errors; industry teams have the same need but are harder to reach for research.";

export const persona = {
  name: "Dr. Meera, postdoctoral reviewer",
  note: "Provisional persona. Built from published studies and public commentary, not interviews.",
  context:
    "Leading a systematic review with one co-reviewer and a deadline. 60–100 included papers, 15–20 extraction columns.",
  jobs: [
    {
      type: "Functional",
      text: "Produce a complete, correct extraction table I can analyse and export.",
    },
    { type: "Emotional", text: "Feel sure I have not let an AI error into a published review." },
    {
      type: "Social",
      text: "Show my supervisor, co-authors and peer reviewers that the data was checked properly.",
    },
  ],
  motivations: [
    "Finish the review faster without lowering its standard.",
    "Spend expert time on judgement, not on copying numbers.",
  ],
  frustrations: [
    "Every cell needs a click and a read, even obvious ones.",
    "No easy record of what was checked and by whom.",
    "Errors hide in outcome and effect-size columns, which matter most.",
  ],
  workarounds: [
    "Extra spreadsheet column for 'checked'.",
    "Extracting again by hand as the second reviewer.",
    "Spot-checking a sample and hoping.",
  ],
  assumptions: [
    "Review size and column count.",
    "That checking status is tracked outside Elicit.",
    "That outcome columns are checked last.",
  ],
};

export const journey = [
  {
    stage: "Define columns",
    goal: "Decide what to extract.",
    actions: "Edits suggested columns, pilots on a few papers.",
    touch: "Extraction setup.",
    friction: "Vague column definitions cause drift later.",
    feel: "Hopeful",
    fail: "Skips the pilot.",
    metric: "Columns edited after first run",
  },
  {
    stage: "Run extraction",
    goal: "Fill the table.",
    actions: "Runs extraction across included papers.",
    touch: "Extraction table.",
    friction: "Papers without full text use the abstract only.",
    feel: "Impressed",
    fail: "Does not notice abstract-only rows.",
    metric: "Share of rows with full text",
  },
  {
    stage: "Scan the table",
    goal: "Judge overall quality.",
    actions: "Reads down columns looking for odd values.",
    touch: "Extraction table.",
    friction: "All cells look equally confident.",
    feel: "Uncertain",
    fail: "Assumes a clean table is a correct table.",
    metric: "Time before first cell opened",
  },
  {
    stage: "Check a cell",
    goal: "Confirm a value is right.",
    actions: "Clicks the cell, reads supporting quotes, opens the PDF if unsure.",
    touch: "Quote panel.",
    friction: "One at a time; no state saved after checking.",
    feel: "Tired",
    fail: "Stops checking part-way.",
    metric: "Cells opened per session",
  },
  {
    stage: "Correct",
    goal: "Fix wrong or partial values.",
    actions: "Edits the value or exports and fixes in a spreadsheet.",
    touch: "Table or CSV.",
    friction: "Corrections and reasons live outside the tool.",
    feel: "Frustrated",
    fail: "Fix is lost when extraction re-runs.",
    metric: "Cells edited after extraction",
  },
  {
    stage: "Export and report",
    goal: "Use and defend the data.",
    actions: "Exports the table, writes the methods section.",
    touch: "Export.",
    friction: "Has to describe checking from memory.",
    feel: "Anxious",
    fail: "Cannot evidence human oversight.",
    metric: "Exports per completed review",
  },
];
export const journeyNote =
  "Frictions at 'Scan', 'Check' and 'Correct' are hypotheses drawn from public descriptions of the workflow and need a hands-on audit and interviews to confirm.";

export const rootCause = [
  {
    q: "Symptom",
    a: "Checking extracted data takes back much of the time AI saved, or gets cut short.",
  },
  { q: "Why?", a: "Reviewers check cell by cell, in table order." },
  { q: "Why?", a: "Nothing tells them which cells are more likely to be wrong." },
  {
    q: "Why?",
    a: "The product shows evidence for each answer, but not the relative risk across answers.",
  },
  {
    q: "Why?",
    a: "The workflow is designed around producing extractions; reviewing them has no state, order or output of its own.",
  },
  {
    q: "Root cause",
    a: "Verification is treated as something the user does around the product, not as a step in the product.",
  },
];

export const problems = [
  {
    name: "Verifying extracted data is slow and unrecorded",
    scores: [5, 5, 4, 4, 5, 4],
    chosen: true,
    note: "Strongest independent evidence; fits stated strategy.",
  },
  {
    name: "Search misses studies a formal review needs",
    scores: [5, 4, 4, 4, 4, 2],
    chosen: false,
    note: "Elicit shipped keyword search and reports 95% recall in May 2026; remaining gap depends on database licensing.",
  },
  {
    name: "Usage allowance and price changes make value hard to judge",
    scores: [3, 3, 2, 3, 2, 4],
    chosen: false,
    note: "Evidence is mostly third-party reviews; a pricing decision more than a product one.",
  },
  {
    name: "Newcomers doubt result quality",
    scores: [2, 3, 2, 2, 2, 3],
    chosen: false,
    note: "Thin evidence from a few threads; explorers are not the strategic segment.",
  },
  {
    name: "Abstract-only extraction when full text is missing",
    scores: [4, 3, 3, 3, 3, 2],
    chosen: false,
    note: "Real, but driven by publisher access; folded into the chosen solution as a risk signal.",
  },
];
export const problemCriteria = [
  "User impact",
  "Frequency / severity",
  "Evidence",
  "Business impact",
  "Strategic fit",
  "Feasibility",
];

export const problemStatement =
  "Evidence-synthesis reviewers experience slow, unrecorded, cell-by-cell checking when verifying AI-extracted data against source papers in Elicit, resulting in lost time savings or incomplete checks, and potentially contributing to lower trust, weaker adoption for formal reviews and slower expansion into teams that need an audit trail.";

export const goal = {
  objective:
    "Make human verification of extracted data a fast, ordered and recorded step inside Elicit's systematic review workflow.",
  hypothesis:
    "If reviewers are shown which cells to check first and can confirm or correct each in one action beside its source, then more extracted cells will carry a human verification status and time per verified cell will fall, without more errors slipping through unflagged cells.",
  falsified:
    "The hypothesis fails if the risk ordering does not find errors faster than table order in the offline test, or if reviewers in usability tests ignore the queue.",
  metrics: [
    {
      type: "North Star (inferred)",
      name: "Reviews completed with a verified, exported extraction table",
      why: "Ties user value (a defensible table) to Elicit's value (a finished paid workflow).",
    },
    {
      type: "Primary",
      name: "Verification coverage",
      why: "Cells with a human status ÷ cells extracted, per review.",
    },
    {
      type: "Primary",
      name: "Median time per verified cell",
      why: "Time from opening a cell to confirming or correcting it.",
    },
    {
      type: "Supporting",
      name: "Share of corrections found in 'check first' cells",
      why: "Shows whether the ordering puts errors early.",
    },
    {
      type: "Guardrail",
      name: "Miss rate in standard cells",
      why: "Errors found in a random audit of cells not flagged; must not rise.",
    },
    {
      type: "Guardrail",
      name: "Extraction step completion and usage consumed",
      why: "The feature must not make reviews slower to finish or more expensive.",
    },
  ],
  note: "No current baselines are known. Targets would be set after instrumenting the existing flow.",
};

export const solutions = [
  {
    name: "Verification mode: risk-ordered queue and log",
    root: "Gives verification its own order, state and output.",
    user: "Find errors sooner; prove checking was done.",
    biz: "Supports accuracy positioning and enterprise audit needs.",
    complexity: "Medium",
    deps: "Extraction metadata; export pipeline.",
    risk: "False reassurance if risk rules are weak.",
    scores: [5, 4, 5, 3, 3],
  },
  {
    name: "Second AI pass with disagreement flags",
    root: "Surfaces uncertainty where two extractions differ.",
    user: "Clear signal on where to look.",
    biz: "Differentiating, but adds inference cost.",
    complexity: "Medium–high",
    deps: "Extra model runs; usage pricing.",
    risk: "Both passes can agree and be wrong.",
    scores: [4, 4, 4, 2, 3],
  },
  {
    name: "Column definition coach",
    root: "Prevents errors from vague columns before they happen.",
    user: "Fewer partial answers.",
    biz: "Cheap quality gain.",
    complexity: "Low–medium",
    deps: "Pilot subset flow (already advised by Elicit).",
    risk: "Does not reduce checking that standards require.",
    scores: [2, 3, 3, 4, 4],
  },
  {
    name: "Sampling-based quality check",
    root: "Replaces checking everything with a measured sample per column.",
    user: "Large time saving for rapid reviews.",
    biz: "Appeals to industry speed.",
    complexity: "Medium",
    deps: "Statistical design; clear reporting.",
    risk: "Conflicts with full-verification norms for formal reviews.",
    scores: [3, 2, 3, 3, 2],
  },
  {
    name: "Verification playbook (no feature)",
    root: "Teaches a checking routine through guidance and templates.",
    user: "Better habits at no cost.",
    biz: "Fast to ship; low differentiation.",
    complexity: "Low",
    deps: "Help centre, onboarding.",
    risk: "Relies on users reading and following it.",
    scores: [2, 3, 2, 5, 5],
  },
];
export const solutionCriteria = [
  { name: "Addresses root cause", weight: 30 },
  { name: "Evidence support", weight: 20 },
  { name: "Strategic fit", weight: 20 },
  { name: "Feasibility", weight: 20 },
  { name: "Low risk", weight: 10 },
];
export const prioritisationWhy =
  "I used weighted scoring rather than RICE. RICE needs reach and effort figures I cannot know from outside the company; inventing them would give false precision. Weighted scoring makes my judgement visible and easy to challenge. Scores are my own estimates on a 1–5 scale and are uncertain by at least one point each.";

export const mvp = {
  overview:
    "A 'Verify' mode on the extraction step of a systematic review. Each cell gets a status and a risk group; the reviewer works through a queue with the source quote beside the value; the result is a verification log that exports with the table.",
  value:
    "Check the cells most likely to be wrong first, in one keystroke each, and leave with proof of what was checked.",
  scope: [
    "Cell status: Unchecked, Confirmed, Corrected, Not reported in paper.",
    "Risk group per cell: 'Check first' or 'Standard', with the reason shown.",
    "Queue view: value, supporting quote and link to the passage side by side; keyboard shortcuts to confirm, correct or skip.",
    "Progress per column and per review.",
    "Export: verification log (CSV) and a methods paragraph summarising what was checked.",
  ],
  riskRules: [
    "No supporting quote was found for the value.",
    "The value came from the abstract because no full text was available.",
    "The column is an outcome, effect or other numeric result.",
    "The column is user-defined rather than a standard field.",
  ],
  riskRulesNote:
    "These rules use information the product already holds, and follow where independent studies found most errors. They are hypotheses to test offline before build.",
  out: [
    "Auto-accepting any value without a human.",
    "A numeric confidence score per cell.",
    "Assigning cells to team members and resolving conflicts between reviewers.",
    "Risk of bias and GRADE support.",
    "Changes to the extraction models themselves.",
  ],
  flows: {
    current: [
      "Run extraction",
      "Scan table",
      "Click a cell",
      "Read quotes",
      "Fix elsewhere or in cell",
      "Repeat for every cell",
      "Export table",
    ],
    proposed: [
      "Run extraction",
      "Open Verify mode",
      "Work 'Check first' queue",
      "Confirm or correct beside the quote",
      "Work or sample 'Standard' cells",
      "Export table + verification log",
    ],
  },
};

export const analytics = {
  events: [
    { name: "verify_mode_opened", props: "review_id, cells_total, cells_check_first" },
    { name: "cell_viewed", props: "review_id, column_type, risk_group, risk_reason" },
    { name: "cell_confirmed", props: "review_id, column_type, risk_group, seconds_open" },
    {
      name: "cell_corrected",
      props: "review_id, column_type, risk_group, seconds_open, change_type",
    },
    { name: "cell_marked_not_reported", props: "review_id, column_type, risk_group" },
    { name: "verification_log_exported", props: "review_id, coverage, corrected_share, format" },
  ],
  formulas: [
    { name: "Verification coverage", f: "cells with status ≠ Unchecked ÷ cells extracted" },
    { name: "Time per verified cell", f: "median(seconds_open) over confirmed + corrected cells" },
    {
      name: "Correction rate by group",
      f: "cells corrected ÷ cells verified, split by risk group",
    },
    { name: "Queue lift", f: "correction rate in 'Check first' ÷ correction rate in 'Standard'" },
    { name: "Adoption", f: "reviews with Verify mode opened ÷ reviews reaching extraction" },
  ],
  chain:
    "Behaviour: reviewers verify more cells in less time. Product: more reviews finish with an exported, verified table. Business: stronger case for paid plans in formal and regulated reviews. Each link is a hypothesis until measured.",
  illustrative:
    "Illustrative only, not a forecast: a review of 60 papers with 20 columns has 1,200 cells. If the rules flag 30%, the reviewer starts with 360 cells instead of 1,200. Whether those 360 hold most of the errors is exactly what the offline test must show.",
};

export const validation = {
  assumptions: [
    "Elicit does not already offer cell status, risk ordering or a verification log.",
    "Errors concentrate in cells the proposed rules can identify.",
    "Reviewers will change their checking order when given a queue.",
    "A verification log is valued by supervisors, journals or clients.",
  ],
  steps: [
    {
      name: "Hands-on audit",
      detail:
        "Run a small review in Elicit Pro and document the current extraction and checking flow.",
    },
    {
      name: "Offline rule test",
      detail:
        "Use published datasets where humans double-extracted the same papers. Apply the rules and measure how many known errors fall in 'Check first' and what share of cells is flagged.",
    },
    {
      name: "Interviews",
      detail:
        "8–10 reviewers across students, methodologists and industry, using the guide in this study.",
    },
    {
      name: "Prototype test",
      detail:
        "Clickable prototype with 5–8 reviewers on a prepared table containing seeded errors. Compare errors found and time against table-order checking.",
    },
    {
      name: "Staged release",
      detail:
        "Opt-in beta for Pro reviews, then compare coverage and completion with matched reviews not using the mode.",
    },
  ],
  experiment: {
    hypothesis:
      "Reviewers using the queue find more seeded errors per minute than reviewers checking in table order.",
    groups:
      "Control: current table and quote panel. Treatment: Verify mode prototype. Same table, same seeded errors.",
    success:
      "Proposed thresholds, to be confirmed with the team: 'Check first' holds at least 80% of known errors while flagging at most 40% of cells, and treatment finds errors faster with no more misses.",
    failure:
      "Rules perform no better than random ordering, or reviewers skip standard cells and miss errors there.",
    confounders:
      "Reviewer experience, topic familiarity, paper quality, PDF parsing quality, learning effects between tasks.",
  },
  decisions: [
    "Rules work and reviewers use the queue → build the MVP.",
    "Rules are weak but the log is valued → ship status and log without risk ordering.",
    "Elicit already covers this → pivot the study to improving what exists.",
    "Neither holds → stop, and revisit the column coach as a cheaper quality lever.",
  ],
};

export const technical = {
  architecture: [
    "A verification record per cell: status, risk group, reason, reviewer, timestamp, previous value.",
    "A rules service that assigns risk group from extraction metadata at the end of an extraction run.",
    "Queue and progress views reading from those records; export extended with the log.",
  ],
  considerations: [
    {
      k: "Data",
      v: "Needs per-cell metadata that already exists in some form: quote found or not, full text or abstract, column type.",
    },
    {
      k: "Privacy and security",
      v: "The log includes reviewer identity; follow existing workspace permissions and enterprise data terms.",
    },
    {
      k: "Scale",
      v: "Enterprise reviews extract from up to 40,000 papers, so the queue must paginate and rules must run in batch.",
    },
    {
      k: "Reliability",
      v: "Corrections must survive a re-run of extraction; a changed AI value should reset the cell to Unchecked and keep history.",
    },
  ],
  ai: [
    {
      k: "Is AI needed?",
      v: "Not for the MVP. Risk groups come from simple rules. A learned model is a later option once correction data exists.",
    },
    {
      k: "Model considerations",
      v: "If a second extraction pass is added later, use a different model or prompt so disagreements are informative.",
    },
    {
      k: "Grounding and hallucination",
      v: "The feature does not generate new claims. Its main risk is false reassurance: a wrong value in a 'Standard' cell.",
    },
    {
      k: "Evaluation",
      v: "Offline datasets with human double extraction; metrics are share of errors captured and share of cells flagged, by column type.",
    },
    {
      k: "Latency and cost",
      v: "Rules add negligible cost. A second pass would roughly double extraction inference and must be priced into usage.",
    },
    {
      k: "Human in the loop",
      v: "The human decides every status. The product never marks a cell verified on its own.",
    },
    {
      k: "Failure and fallback",
      v: "If metadata is missing, default the cell to 'Check first' and say why.",
    },
  ],
};

export const rollout = {
  impact: [
    {
      text: "Strengthens the accuracy and defendability positioning Elicit has publicly committed to.",
      label: "Hypothesis",
      src: [5],
    },
    {
      text: "Gives enterprise and institutional buyers an artefact (the log) that maps to human-oversight and reporting expectations.",
      label: "Hypothesis",
      src: [18],
    },
    {
      text: "Correction data becomes a private evaluation set for improving extraction models.",
      label: "Hypothesis",
    },
    {
      text: "I give no revenue estimate: without conversion or retention data any figure would be invented.",
      label: "Verified",
    },
  ] as Claim[],
  phases: [
    { name: "Discovery", detail: "Hands-on audit, interviews, offline rule test." },
    { name: "MVP", detail: "Cell status, rule-based risk groups, queue, log export." },
    { name: "Pilot", detail: "Opt-in for Pro reviews and two or three enterprise teams." },
    {
      name: "Launch",
      detail:
        "On by default in the systematic review workflow; help article and methods-text template.",
    },
    {
      name: "Iterate",
      detail: "Second-pass disagreement signal, team assignment, learned risk model.",
    },
  ],
  stakeholders: [
    "Product and design",
    "ML and evaluation",
    "Engineering",
    "Customer success for enterprise pilots",
    "Methodologists and librarians as advisers",
  ],
  risks: [
    {
      r: "False reassurance from weak rules",
      m: "Offline test before build; guardrail audit of standard cells; never hide any cell.",
    },
    {
      r: "Seen as encouraging less checking",
      m: "Position as ordering and recording, not skipping; default goal is full coverage.",
    },
    {
      r: "Already exists or is planned",
      m: "Hands-on audit first; adjust scope to the gap that remains.",
    },
    {
      r: "Adds friction to quick reviews",
      m: "Mode is optional outside the systematic review workflow.",
    },
  ],
};

export const assumptionsOpen = [
  "Confirm current Elicit extraction UI: is there any cell status, flag or checking history today?",
  "Confirm what metadata is available per cell (quote found, source section, full text or abstract).",
  "Validate the persona and journey with 8–10 interviews.",
  "Run the survey with at least 30 reviewers.",
  "Run the offline rule test on at least two published human-extracted datasets.",
  "Check whether journals and institutions would accept a tool-generated verification log.",
];

export const slides = [
  "Title: Making AI-extracted data faster to verify in Elicit",
  "Why this product and why now",
  "Elicit in one slide: product, users, business model",
  "Market: tools compared and the real gap",
  "Research method and its limits",
  "What independent studies found",
  "Who we are solving for: segment and persona",
  "Journey: where verification breaks down",
  "Root cause",
  "Problems considered and why this one",
  "Problem statement, goal and hypothesis",
  "Five solution options",
  "Prioritisation and the choice",
  "Verification mode: MVP and wireframes",
  "Metrics and event plan",
  "Validation plan and decision rules",
  "Technical and AI considerations",
  "Rollout, risks and open questions",
];

export const interviewQs = [
  "Elicit already shows supporting quotes for every cell. Why is that not enough?",
  "Standards expect every value to be verified. Is your feature encouraging people to check less?",
  "How would you know your risk rules are any good before writing code?",
  "What if Elicit's current accuracy really is 96%? Does the problem still exist?",
  "Why weighted scoring instead of RICE? What would change your ranking?",
  "Which single metric would make you stop the project after launch?",
  "You did no interviews. What is the riskiest thing you assumed about the user?",
  "How does this help Elicit's business, not just the user?",
  "Why not just show a confidence score on each cell?",
  "What would you cut if engineering gave you half the time?",
];

export const bibliography = [
  { n: 1, t: "Elicit — Pricing", u: "https://elicit.com/pricing" },
  { n: 2, t: "Elicit — Series A announcement (Feb 2025)", u: "https://elicit.com/blog/series-a" },
  {
    n: 3,
    t: "Elicit — Systematic Review: Now Built for PRISMA 2020 (May 2026)",
    u: "https://elicit.com/blog/systematic-review-for-prisma-2020",
  },
  {
    n: 4,
    t: "Elicit Help Center — Changelog",
    u: "https://support.elicit.com/en/articles/14823097-changelog",
  },
  {
    n: 5,
    t: "A. Stuhlmüller — Product Strategy, CogSci 2025 Startup Workshop (slides)",
    u: "https://kyberknight.com/wp-content/uploads/2025/08/Product-Strategy-Andreas-Stuhlmueller.pdf",
  },
  {
    n: 6,
    t: "Elicit Help Center — Improve column results",
    u: "https://support.elicit.com/en/articles/14758163-improve-column-results",
  },
  {
    n: 7,
    t: "Elicit Help Center — Evaluating Elicit",
    u: "https://support.elicit.com/en/articles/14758226-evaluating-elicit",
  },
  {
    n: 8,
    t: "Elicit — Elicit for systematic literature reviews, ESG working group slides (Sep 2026)",
    u: "https://eppi.ioe.ac.uk/CMS/Portals/0/Elicit%20LACES%20ESG.pdf",
  },
  {
    n: 9,
    t: "Bianchi et al. (2025) Data extractions using Elicit and human reviewers in RCTs. Cochrane Evidence Synthesis and Methods",
    u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12462964/",
  },
  {
    n: 10,
    t: "Meliante et al. (2025) Evaluation of AI tools versus the PRISMA method in glaucoma systematic reviews. JMIR AI",
    u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12413140/",
  },
  {
    n: 11,
    t: "Hilkenmeier et al. (2025) Evaluating Elicit as a semi-automated second reviewer for data extraction. Social Science Computer Review",
    u: "https://journals.sagepub.com/doi/10.1177/08944393251404052",
  },
  {
    n: 12,
    t: "Andersen et al. (2025) Using AI tools as second reviewers for data extraction. Cochrane Evidence Synthesis and Methods",
    u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12257877/",
  },
  {
    n: 13,
    t: "Lau & Golder (2025) Comparison of Elicit AI and traditional literature searching. Cochrane Evidence Synthesis and Methods",
    u: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12483133/",
  },
  {
    n: 14,
    t: "Wei et al. (2026) Evaluation of Elicit as an adjunct search, screening and data extraction tool. medRxiv preprint",
    u: "https://www.medrxiv.org/content/10.64898/2026.10.02.26364621v1",
  },
  {
    n: 15,
    t: "Stanford Lane Medical Library — Evidence synthesis platforms guide: Elicit",
    u: "https://laneguides.stanford.edu/c.php?g=1510721&p=11361998",
  },
  {
    n: 16,
    t: "Covidence Help — AI feature: Extraction suggestions",
    u: "https://support.covidence.org/help/ai-feature-extraction-suggestions",
  },
  { n: 17, t: "Rayyan — Data extraction", u: "https://www.rayyan.ai/data-extraction" },
  {
    n: 18,
    t: "Cochrane, Campbell, JBI, CEE (2025) Position statement on AI use in evidence synthesis",
    u: "https://www.cochranelibrary.com/cdsr/doi/10.1002/14651858.ED000178/full",
  },
  {
    n: 19,
    t: "Islam et al. (2026) Usable Is Not Enough: trust in unchecked AI synthesis in CoSLR. arXiv",
    u: "https://arxiv.org/abs/2609.22248",
  },
  {
    n: 20,
    t: "Liu et al. (2026) Mapping researchers' adoption and perceptions of AI in systematic literature reviews. Research Square preprint",
    u: "https://www.researchsquare.com/article/rs-11305449/v1",
  },
  {
    n: 21,
    t: "Consensus Help Center — Subscription plans",
    u: "https://help.consensus.app/en/articles/10087865-subscription-plans",
  },
  {
    n: 22,
    t: "AI research assistants pricing tracker (2026)",
    u: "https://tracker.kimsalmi.com/pricing/ai-research-assistants",
  },
  {
    n: 23,
    t: "Reddit r/PhD — Thoughts on Elicit.com's research results",
    u: "https://www.reddit.com/r/PhD/comments/1istbkr/thoughts_on_elicitcoms_research_results/",
  },
  {
    n: 24,
    t: "AI Research Reviews — Elicit for systematic reviews: limits and checklist",
    u: "https://www.airesearchreviews.com/reviews/elicit-systematic-review-limitations-human-checklist",
  },
  {
    n: 25,
    t: "Hacker News — Elicit hiring post (Jan 2025)",
    u: "https://news.ycombinator.com/item?id=42576133",
  },
  {
    n: 26,
    t: "Randomized noninferiority trial preprint cited by Elicit (medRxiv, 2026)",
    u: "https://www.medrxiv.org/content/10.64898/2026.02.25.26347053v1",
  },
];

export const prd = {
  title: "PRD: Verification mode for extracted data",
  status: "Draft v0.1 · concept, not an Elicit document",
  background:
    "Reviewers must verify AI-extracted values against source papers. Elicit links each value to supporting quotes, but verification has no order, state or output of its own.",
  goals: [
    "Raise the share of extracted cells that carry a human verification status.",
    "Reduce time per verified cell.",
    "Produce an exportable record of human oversight.",
  ],
  nonGoals: [
    "Improving extraction model accuracy.",
    "Automating verification.",
    "Multi-reviewer assignment and conflict resolution.",
  ],
  users:
    "Primary: evidence-synthesis reviewers on Pro, Scale and Enterprise plans using the systematic review workflow.",
  stories: [
    "As a reviewer, I want to see which cells to check first so that I find errors early.",
    "As a reviewer, I want to confirm or correct a value beside its source quote so that each check takes seconds.",
    "As a reviewer, I want to mark a value as not reported in the paper so that blanks are deliberate, not missed.",
    "As a reviewer, I want to see my progress by column so that I know what is left.",
    "As a lead author, I want to export a verification log so that I can report human oversight in the methods section.",
  ],
  functional: [
    {
      id: "FR1",
      text: "Every extracted cell has a status: Unchecked (default), Confirmed, Corrected, Not reported.",
    },
    {
      id: "FR2",
      text: "Every cell is assigned 'Check first' or 'Standard' at the end of an extraction run, with a visible reason.",
    },
    {
      id: "FR3",
      text: "A cell is 'Check first' if any rule applies: no supporting quote; abstract-only source; outcome or numeric result column; user-defined column.",
    },
    {
      id: "FR4",
      text: "Verify mode shows a queue ordered by risk group, then by column, with the value, quotes and a link to the passage.",
    },
    { id: "FR5", text: "Keyboard shortcuts: confirm, edit, mark not reported, skip, previous." },
    {
      id: "FR6",
      text: "Correcting a value stores the previous AI value, the new value, reviewer and time.",
    },
    { id: "FR7", text: "Progress is shown per column and per review, split by risk group." },
    {
      id: "FR8",
      text: "Re-running extraction keeps human-verified values; if the AI value changes, the cell is flagged for re-check with history kept.",
    },
    {
      id: "FR9",
      text: "Export includes status columns, a verification log file and a short methods paragraph with coverage figures.",
    },
  ],
  nonFunctional: [
    "Queue loads the next cell in under one second on a 5,000-paper review.",
    "Fully usable by keyboard; status not conveyed by colour alone.",
    "Verification records follow workspace permissions and are included in data export and deletion.",
    "No verification data is lost on browser refresh or connection drop.",
  ],
  acceptance: [
    "Given a completed extraction, when I open Verify mode, then I see counts of 'Check first' and 'Standard' cells and the first queued cell.",
    "Given a queued cell, when I press confirm, then its status becomes Confirmed and the next cell opens.",
    "Given a queued cell, when I edit the value and save, then status becomes Corrected and the original value is kept in history.",
    "Given a cell with no supporting quote, then it is in 'Check first' with the reason 'No supporting quote found'.",
    "Given verified cells, when I export, then the log lists each cell's status, reviewer and time, and the methods paragraph states coverage.",
  ],
  edge: [
    "Paper has no full text: all its cells are 'Check first' with reason 'Abstract only'.",
    "Value is blank: reviewer can confirm blank as 'Not reported' or enter a value.",
    "Column added after verification started: new cells are Unchecked; progress recalculates.",
    "Two reviewers open the same cell: last save wins in MVP, with history; warn the second reviewer.",
    "Extraction metadata missing: cell defaults to 'Check first' with reason 'Could not assess'.",
    "Very large reviews: queue paginates; bulk confirm is not offered.",
  ],
  dependencies: [
    "Per-cell extraction metadata",
    "Extraction table and quote panel",
    "Export pipeline",
    "Analytics events",
  ],
  open: [
    "Does any of this exist today?",
    "Should 'Standard' cells allow sampled checking for rapid reviews?",
    "Which plan tiers get the log export?",
  ],
};
