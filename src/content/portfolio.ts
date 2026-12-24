// All portfolio copy lives here. Facts come from Ram's CV; do not add numbers that are not in it.
export const profile = {
  name: "Ram Kumar Anandan",
  title: "Product Manager",
  tagline: "Product Strategy & Digital Innovation",
  location: "Chennai, India",
  email: "ramkanandan@gmail.com",
  phone: "+91 7305615831",
  phoneHref: "tel:+917305615831",
  linkedin: "https://www.linkedin.com/in/ram-kumar-anandan",
  linkedinLabel: "linkedin.com/in/ram-kumar-anandan",
  headline: "I take products from concept to launch — digital, AI-enabled and physical.",
  summary:
    "Product management and business development professional experienced in bringing physical, digital and AI-enabled products from concept to launch. I translate customer needs and market opportunities into commercially viable products, with a particular interest in software product development, emerging technologies and AI-driven innovation.",
} as const;

export const stats = [
  { value: "0→1", label: "D2C e-commerce platform launched in 3 months" },
  { value: "12+ hrs", label: "saved every week by a Generative AI tool I built" },
  { value: "40 SKUs", label: "medical device portfolio managed commercially" },
  { value: "2", label: "new products launched to market" },
] as const;

export type CaseStudy = {
  slug: string;
  title: string;
  category: string;
  company: string;
  period: string;
  summary: string;
  headlineResult: string;
  context: string;
  role: string;
  approach: { step: string; detail: string }[];
  outcomes: string[];
  skills: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "d2c-ecommerce-launch",
    title: "Launching a company's first D2C e-commerce platform",
    category: "0→1 digital product",
    company: "Regenxgen Biosolutions",
    period: "2025 – 2026",
    summary:
      "Led the 0-to-1 launch of the company's first direct-to-consumer store, from customer journey to live product, in three months.",
    headlineResult: "Concept to launch in 3 months",
    context:
      "Regenxgen sold its products through distributors and had no direct channel to end customers. The company wanted its first D2C e-commerce platform, and it needed to go live quickly.",
    role: "I owned the product end to end: customer journey design, UX/UI prototyping, feature prioritization, requirements and coordination with developers.",
    approach: [
      {
        step: "Map the journey",
        detail:
          "Designed the customer journey from discovery to checkout to define what the first version had to do well.",
      },
      {
        step: "Prototype",
        detail:
          "Built UX/UI prototypes to align the business and developers on the experience before build.",
      },
      {
        step: "Prioritize",
        detail:
          "Prioritized features for launch and wrote the requirements developers built against.",
      },
      { step: "Test", detail: "Ran pre-launch testing to catch issues before customers did." },
      {
        step: "Iterate",
        detail:
          "Monitored product performance after launch and iterated the platform in line with business requirements.",
      },
    ],
    outcomes: [
      "Company's first D2C e-commerce platform launched in 3 months.",
      "A new direct sales channel alongside the existing distributor network.",
      "A post-launch loop of monitoring and iteration tied to business requirements.",
    ],
    skills: [
      "Customer Journey Mapping",
      "UX/UI Prototyping",
      "Feature Prioritization",
      "Requirements Definition",
      "Developer Coordination",
    ],
  },
  {
    slug: "genai-operations-tool",
    title: "A Generative AI tool that automates purchase orders and QMS documents",
    category: "AI product",
    company: "Regenxgen Biosolutions",
    period: "2025 – 2026",
    summary:
      "Developed and deployed an internal Generative AI tool that automates purchase order processing and quality documentation.",
    headlineResult: "12+ hours saved per week",
    context:
      "Purchase order processing and Quality Management System (QMS) documentation were manual, repetitive tasks that took time away from higher-value work.",
    role: "I identified the opportunity, then developed and deployed the tool myself and drove its adoption.",
    approach: [
      {
        step: "Find the pain",
        detail:
          "Identified purchase order processing and QMS documentation as repetitive work suited to automation.",
      },
      {
        step: "Build",
        detail: "Developed a Generative AI-powered internal tool to automate both workflows.",
      },
      { step: "Deploy", detail: "Rolled the tool out for day-to-day use inside the company." },
      { step: "Drive adoption", detail: "Got the tool adopted across the marketing team." },
    ],
    outcomes: [
      "12+ hours saved per week.",
      "Adopted across the marketing team.",
      "Purchase order processing and QMS documentation automated.",
    ],
    skills: ["Generative AI", "Workflow Automation", "Claude", "Product Discovery", "Adoption"],
  },
  {
    slug: "veterinary-wound-care",
    title: "Repositioning a human wound care product for the veterinary market",
    category: "New market launch",
    company: "Regenxgen Biosolutions",
    period: "2025 – 2026",
    summary:
      "Supported the launch of a veterinary OTC wound care product by repurposing an existing human wound care offering.",
    headlineResult: "Existing product, new market",
    context:
      "The company had a proven human wound care product and saw an opportunity to serve a new customer group: animal owners and vets, over the counter.",
    role: "I supported the launch through customer discovery, product repositioning and omnichannel commercialization.",
    approach: [
      {
        step: "Discover",
        detail: "Ran customer discovery to understand the needs of the veterinary market.",
      },
      {
        step: "Reposition",
        detail: "Repositioned the existing human wound care offering as a veterinary OTC product.",
      },
      {
        step: "Commercialize",
        detail: "Supported an omnichannel go-to-market for the new product.",
      },
    ],
    outcomes: [
      "A veterinary OTC wound care product brought to market.",
      "A new market opened by reusing an existing product rather than building from scratch.",
    ],
    skills: [
      "Customer Discovery",
      "Product Positioning",
      "GTM Strategy",
      "Omnichannel Commercialization",
    ],
  },
  {
    slug: "medical-device-portfolio",
    title: "Managing a 40-SKU medical device portfolio and two product launches",
    category: "Product lifecycle",
    company: "Regenxgen Biosolutions",
    period: "2025 – 2026",
    summary:
      "Managed the commercial lifecycle of a 40-SKU medical device portfolio and launched two new products.",
    headlineResult: "40 SKUs · 2 launches",
    context:
      "A regulated medical device portfolio where every product decision has to work for clinicians, distributors, the business and quality requirements at once.",
    role: "I managed the commercial lifecycle of the portfolio and turned customer and distributor needs into product concepts, packaging, positioning and cross-functional GTM execution.",
    approach: [
      {
        step: "Discovery",
        detail: "Interviewed clinicians and distributors to understand unmet needs.",
      },
      {
        step: "Size and benchmark",
        detail:
          "Ran market sizing, competitive benchmarking and commercial feasibility assessments to inform positioning and market prioritization.",
      },
      {
        step: "Define",
        detail: "Translated needs into product concepts, packaging and positioning.",
      },
      {
        step: "Launch",
        detail: "Drove cross-functional go-to-market execution for two new products.",
      },
      {
        step: "Quality",
        detail:
          "Executed product verification and validation (V&V) and owned change control and document control.",
      },
    ],
    outcomes: [
      "Two new products launched.",
      "40-SKU portfolio managed across its commercial lifecycle.",
      "Quality and regulatory requirements supported throughout the device lifecycle.",
    ],
    skills: [
      "Product Lifecycle Management",
      "User Research",
      "Competitive Analysis",
      "Market Sizing",
      "GTM Strategy",
      "V&V",
    ],
  },
];

export const experience = [
  {
    company: "Regenxgen Biosolutions Pvt. Ltd.",
    location: "Chennai, India",
    roles: [
      { title: "Business Development Executive", period: "Jan 2026 – Nov 2026" },
      { title: "Business Development & Product Management Intern", period: "Oct 2025 – Jan 2026" },
    ],
    bullets: [
      "Led the 0-to-1 launch of the company's first D2C e-commerce platform in 3 months, owning customer journey design, UX/UI prototyping, feature prioritization, requirements and developer coordination.",
      "Conducted pre-launch testing, monitored product performance and iterated the D2C platform after launch in alignment with business requirements.",
      "Developed and deployed a Generative AI-powered internal tool to automate purchase order processing and QMS documentation, saving 12+ hours per week and achieving adoption across the marketing team.",
      "Managed the commercial lifecycle of a 40-SKU medical device portfolio and launched two new products, translating customer and distributor needs into product concepts, packaging, positioning and cross-functional GTM execution.",
      "Conducted product discovery through clinician and distributor interviews, market sizing, competitive benchmarking and commercial feasibility assessments to inform product positioning and market prioritization.",
      "Supported the launch of a veterinary OTC wound care product by repurposing an existing human wound care offering through customer discovery, product repositioning and omnichannel commercialization.",
      "Executed product verification and validation (V&V) and owned change control and document control processes, supporting quality and regulatory requirements throughout the medical device lifecycle.",
    ],
  },
  {
    company: "CuraTeQ Biologics",
    location: "Hyderabad, India",
    roles: [{ title: "R&D Intern – Bioassay", period: "Jun 2025 – Oct 2025" }],
    bullets: [
      "Supported monoclonal antibody biosimilar development through functional characterization, potency assessment, cell-based reporter gene assays and ELISA; contributed to assay workflow optimization and scientific data interpretation.",
    ],
  },
] as const;

export const skillGroups = [
  {
    name: "Product Management",
    items: [
      "Product Discovery",
      "Requirements Definition",
      "Feature Prioritization",
      "Product Lifecycle Management",
      "GTM Strategy",
    ],
  },
  {
    name: "Research & Design",
    items: [
      "User Research",
      "Competitive Analysis",
      "Customer Journey Mapping",
      "UX/UI Prototyping",
    ],
  },
  {
    name: "Analytics & Tools",
    items: [
      "Excel",
      "SQL",
      "R",
      "Tableau",
      "Jira",
      "Claude",
      "Generative AI",
      "Workflow Automation",
    ],
  },
] as const;

export const process = [
  {
    step: "Discover",
    detail:
      "Interviews with customers, clinicians and distributors; market sizing and competitive benchmarking.",
  },
  {
    step: "Define",
    detail: "Customer journeys, requirements and ruthless feature prioritization.",
  },
  {
    step: "Design",
    detail: "UX/UI prototypes that align the business and developers before anything is built.",
  },
  {
    step: "Deliver",
    detail:
      "Close coordination with developers and cross-functional teams, plus pre-launch testing.",
  },
  {
    step: "Iterate",
    detail: "Monitor performance after launch and keep improving against business goals.",
  },
] as const;

export const research = {
  intro:
    "Computational drug discovery research: biological database mining, protein interaction networks and molecular docking to prioritize antimicrobial drug targets.",
  publications: [
    {
      title: "Unleashing the anti-tumor angiogenic potential of nano-formulated orientin",
      role: "Co-author",
      journal: "PLoS ONE, 20(7): e0322564",
      year: "2025",
    },
    {
      title: "Understanding antibiotic challenges in Indian livestock",
      role: "Co-author",
      journal: "Indian Journal of Microbiology Research, 12(2): 161–171",
      year: "2025",
    },
  ],
} as const;

export const education = {
  school: "SRM Institute of Science and Technology",
  degree: "B.Tech Biotechnology",
  period: "2021 – 2025",
  grade: "CGPA 8.4/10",
  honours: [
    "Chancellor's Award for Excellence in Undergraduate Research",
    "Final Year Class Representative",
  ],
} as const;

export const story = [
  "I trained as a biotechnologist and started in the lab, working on biosimilar development and publishing research in drug discovery. That taught me to form a hypothesis, test it and let the evidence decide.",
  "At Regenxgen I moved to where science meets customers. I joined as a business development and product management intern and was soon leading the launch of the company's first D2C e-commerce platform, building an AI tool that gives the team back 12+ hours every week, and taking new medical products to market.",
  "Now I want to do this full time as a product manager, building software and AI-enabled products that solve real customer problems.",
] as const;

// "This portfolio is a product" brief. Drafted for Ram to review; targets are intentions, not results.
export const siteBrief = {
  problem:
    "Hiring teams skim dozens of PM applications. A CV lists what I did; it doesn't show how I think. This site exists to close that gap in under two minutes.",
  users: [
    {
      who: "Recruiter",
      time: "30 seconds",
      job: "Decide whether this person is worth a screening call.",
      answer: "Headline, four proof numbers and a resume download — all on the first screen.",
    },
    {
      who: "Hiring manager",
      time: "3 minutes",
      job: "Check that the candidate has actually shipped, and owned the hard parts.",
      answer: "Case studies in one fixed format: problem, my role, what I did, outcome.",
    },
    {
      who: "PM interviewer",
      time: "10 minutes",
      job: "Find something specific to dig into during the interview.",
      answer: "Step-by-step approach in each case study, plus this brief on how I make decisions.",
    },
  ],
  decisions: [
    {
      decision: "Four case studies, not a long list",
      why: "Depth beats volume. Every case study has to earn its place with a clear outcome.",
    },
    {
      decision: "Only numbers that come from real work",
      why: "A portfolio is a trust product. One inflated metric costs more than ten modest ones gain.",
    },
    {
      decision: "No photo, work first",
      why: "The first screen is the scarcest space on the site, so it goes to evidence.",
    },
    {
      decision: "Email and LinkedIn instead of a contact form",
      why: "Recruiters already live in those tools. Fewer steps means more replies.",
    },
  ],
  metrics: [
    { name: "North star", detail: "Interview invitations that mention the portfolio." },
    { name: "Activation", detail: "Visitors who open at least one case study." },
    { name: "Conversion", detail: "Resume downloads and clicks on email or LinkedIn." },
    { name: "Guardrail", detail: "A recruiter can find the resume in under 10 seconds." },
  ],
  next: [
    "Add a product teardown of an app I use every day.",
    "Publish a sample product requirements document.",
    "Collect feedback from the first five hiring managers who view it, then iterate.",
  ],
} as const;
