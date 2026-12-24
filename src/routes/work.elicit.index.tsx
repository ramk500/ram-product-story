import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Bullets,
  Card,
  Cite,
  ClaimList,
  LabelChip,
  Mono,
  TableWrap,
} from "@/components/case-study-kit";
import { WireExport, WireQueue, WireTable } from "@/components/elicit-wireframes";
import { Section } from "@/components/site-layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import * as e from "@/content/elicit";

export const Route = createFileRoute("/work/elicit/")({
  head: () => ({
    meta: [
      { title: "Elicit case study: verifying AI-extracted data — Ram Kumar Anandan" },
      {
        name: "description",
        content:
          "An independent product case study on Elicit: research, problem selection, solution options, MVP, metrics and validation plan for a verification mode.",
      },
      {
        property: "og:title",
        content: "Elicit case study: making AI-extracted research data faster to verify",
      },
      {
        property: "og:description",
        content:
          "Evidence-led product case study with PRD, wireframes, metrics and validation plan.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ElicitCaseStudy,
});

const toc = [
  ["summary", "Summary"],
  ["product", "Product"],
  ["market", "Market"],
  ["research", "Research"],
  ["users", "Users"],
  ["journey", "Journey"],
  ["problem", "Problem"],
  ["goal", "Goal"],
  ["solutions", "Solutions"],
  ["mvp", "MVP"],
  ["metrics", "Metrics"],
  ["validation", "Validation"],
  ["technical", "Technical"],
  ["rollout", "Rollout"],
  ["appendix", "Appendix"],
  ["sources", "Sources"],
] as const;

const labels = ["Verified", "Vendor claim", "User-reported", "Hypothesis", "Illustrative"] as const;

function ElicitCaseStudy() {
  const weighted = (scores: number[]) =>
    (scores.reduce((sum, s, i) => sum + s * (e.solutionCriteria[i]?.weight ?? 0), 0) / 100).toFixed(
      1,
    );

  return (
    <article>
      <div className="border-b border-border bg-grid">
        <Section>
          <Link to="/work" className="text-sm text-muted-foreground hover:text-foreground">
            ← All work
          </Link>
          <div className="mt-8">
            <Mono>
              {e.meta.kicker} · {e.meta.category}
            </Mono>
          </div>
          <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
            {e.meta.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{e.meta.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/work/elicit/prd">Read the PRD</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="#mvp">See the wireframes</a>
            </Button>
          </div>
          <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-4">
            {e.meta.facts.map((f) => (
              <div key={f.k} className="bg-card p-4">
                <dt className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {f.k}
                </dt>
                <dd className="mt-1 text-sm font-medium">{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 max-w-3xl rounded-md border border-dashed border-muted-foreground p-4 text-sm text-muted-foreground">
            {e.meta.disclaimer} Researched {e.meta.researched}.
          </p>
        </Section>
      </div>

      <nav aria-label="Case study sections" className="mx-auto max-w-5xl px-5 pt-8">
        <ul className="flex flex-wrap gap-2 font-mono text-xs">
          {toc.map(([id, name], i) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="block rounded-md border border-border px-2.5 py-1.5 text-muted-foreground hover:border-primary hover:text-primary"
              >
                {String(i + 1).padStart(2, "0")} {name}
              </a>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
          <span>How to read the labels:</span>
          {labels.map((l) => (
            <LabelChip key={l} label={l} />
          ))}
        </div>
      </nav>

      <Section id="summary" eyebrow="One-page summary" title="The case in six lines">
        <div className="grid gap-5 md:grid-cols-2">
          {(
            [
              ["Problem", e.execSummary.problem],
              ["Evidence", e.execSummary.evidence],
              ["Proposal", e.execSummary.solution],
              ["Why this", e.execSummary.why],
              ["How I'd measure it", e.execSummary.measure],
              ["Next step", e.execSummary.ask],
            ] as const
          ).map(([k, v]) => (
            <Card key={k}>
              <Mono>{k}</Mono>
              <p className="mt-2">{v}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="product"
        eyebrow="01 · Product understanding"
        title="What Elicit is and where it is heading"
      >
        <div className="space-y-8">
          {e.productUnderstanding.map((b) => (
            <div key={b.heading} className="grid gap-3 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8">
              <h3 className="font-semibold">{b.heading}</h3>
              <ClaimList claims={b.claims} />
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="market"
        eyebrow="02 · Market and competition"
        title="Several tools extract data. Few make checking it cheap."
      >
        <TableWrap>
          <thead>
            <tr>
              <th>Product</th>
              <th>Value proposition</th>
              <th>Extraction and checking</th>
              <th>Gap</th>
            </tr>
          </thead>
          <tbody>
            {e.competitors.map((c) => (
              <tr key={c.name}>
                <td>
                  <span className="font-medium">{c.name}</span>
                  <br />
                  <span className="text-xs text-muted-foreground">{c.type}</span>
                </td>
                <td>{c.value}</td>
                <td>
                  {c.extraction}
                  <Cite src={c.src} />
                </td>
                <td className="text-muted-foreground">{c.gap}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
        <h3 className="mb-4 mt-10 font-semibold">Trends that shape the opportunity</h3>
        <ClaimList claims={e.marketTrends} />
      </Section>

      <Section
        id="research"
        eyebrow="03 · User research and discovery"
        title="What public evidence says"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <Mono>Method</Mono>
            <div className="mt-3">
              <Bullets items={e.research.method} />
            </div>
          </Card>
          <Card>
            <Mono>Limits</Mono>
            <div className="mt-3">
              <Bullets items={e.research.limits} />
            </div>
          </Card>
        </div>
        <div className="mt-10 space-y-8">
          {e.research.themes.map((t, i) => (
            <div key={t.theme}>
              <h3 className="mb-4 font-semibold">
                <span className="mr-2 font-mono text-sm text-primary">T{i + 1}</span>
                {t.theme}
              </h3>
              <ClaimList claims={t.points} />
            </div>
          ))}
        </div>
      </Section>

      <Section id="users" eyebrow="04 · Segments and jobs to be done" title="Who I am solving for">
        <div className="grid gap-5 md:grid-cols-3">
          {e.segments.map((s) => (
            <Card key={s.name} className={s.primary ? "border-primary/60 shadow-glow" : ""}>
              {s.primary ? (
                <Mono>Primary segment</Mono>
              ) : (
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Secondary
                </p>
              )}
              <h3 className="mt-2 font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.who}</p>
              <p className="mt-3 text-sm">Needs: {s.need}</p>
            </Card>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-muted-foreground">{e.segmentWhy}</p>

        <Card className="mt-10">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="text-lg font-semibold">{e.persona.name}</h3>
            <LabelChip label="Hypothesis" />
          </div>
          <p className="mt-1 text-sm text-muted-foreground">{e.persona.note}</p>
          <p className="mt-4">{e.persona.context}</p>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {e.persona.jobs.map((j) => (
              <div key={j.type}>
                <Mono>{j.type} job</Mono>
                <p className="mt-2 text-sm">{j.text}</p>
              </div>
            ))}
          </div>
          <div className="mt-8 grid gap-6 text-sm md:grid-cols-2">
            {(
              [
                ["Motivations", e.persona.motivations],
                ["Frustrations", e.persona.frustrations],
                ["Current workarounds", e.persona.workarounds],
                ["Needs validation", e.persona.assumptions],
              ] as const
            ).map(([k, items]) => (
              <div key={k}>
                <p className="mb-2 font-semibold">{k}</p>
                <Bullets items={items} />
              </div>
            ))}
          </div>
        </Card>
      </Section>

      <Section
        id="journey"
        eyebrow="05 · Journey and root cause"
        title="Where verification breaks down"
      >
        <TableWrap>
          <thead>
            <tr>
              <th>Stage</th>
              <th>Goal and actions</th>
              <th>Friction</th>
              <th>Feels</th>
              <th>Failure point</th>
              <th>Metric</th>
            </tr>
          </thead>
          <tbody>
            {e.journey.map((j, i) => (
              <tr key={j.stage}>
                <td className="font-medium">
                  <span className="font-mono text-xs text-primary">0{i + 1}</span>
                  <br />
                  {j.stage}
                </td>
                <td>
                  {j.goal} {j.actions}
                  <br />
                  <span className="text-xs text-muted-foreground">Touchpoint: {j.touch}</span>
                </td>
                <td>{j.friction}</td>
                <td>{j.feel}</td>
                <td>{j.fail}</td>
                <td className="text-muted-foreground">{j.metric}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
        <p className="mt-4 text-sm text-muted-foreground">{e.journeyNote}</p>

        <h3 className="mb-4 mt-10 font-semibold">Root-cause analysis</h3>
        <ol className="max-w-3xl space-y-3">
          {e.rootCause.map((r, i) => (
            <li
              key={r.a}
              className={`grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3 ${i === e.rootCause.length - 1 ? "rounded-md border border-primary/60 p-3 font-medium" : ""}`}
            >
              <span className="font-mono text-xs uppercase tracking-wider text-primary">{r.q}</span>
              <span>{r.a}</span>
            </li>
          ))}
        </ol>
      </Section>

      <Section
        id="problem"
        eyebrow="06 · Problem definition"
        title="Five problems considered, one chosen"
      >
        <TableWrap>
          <thead>
            <tr>
              <th>Problem</th>
              {e.problemCriteria.map((c) => (
                <th key={c}>{c}</th>
              ))}
              <th>Total / 30</th>
            </tr>
          </thead>
          <tbody>
            {e.problems.map((p) => (
              <tr key={p.name} className={p.chosen ? "bg-primary/10" : ""}>
                <td>
                  <span className="font-medium">{p.name}</span>
                  {p.chosen ? (
                    <span className="ml-2 font-mono text-[10px] text-primary">CHOSEN</span>
                  ) : null}
                  <br />
                  <span className="text-xs text-muted-foreground">{p.note}</span>
                </td>
                {p.scores.map((s, i) => (
                  <td key={i} className="font-mono">
                    {s}
                  </td>
                ))}
                <td className="font-mono font-medium">{p.scores.reduce((a, b) => a + b, 0)}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
        <p className="mt-3 text-sm text-muted-foreground">
          Scores are my judgement on a 1–5 scale from the evidence above, not measured data.
        </p>
        <Card className="mt-8 border-primary/60">
          <Mono>Problem statement</Mono>
          <p className="mt-3 text-lg">{e.problemStatement}</p>
        </Card>
      </Section>

      <Section id="goal" eyebrow="07 · Goal and hypothesis" title="What success would look like">
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <Mono>Objective</Mono>
            <p className="mt-2">{e.goal.objective}</p>
          </Card>
          <Card>
            <Mono>Hypothesis</Mono>
            <p className="mt-2">{e.goal.hypothesis}</p>
            <p className="mt-3 text-sm text-muted-foreground">{e.goal.falsified}</p>
          </Card>
        </div>
        <div className="mt-8">
          <TableWrap>
            <thead>
              <tr>
                <th>Type</th>
                <th>Metric</th>
                <th>Definition or reason</th>
              </tr>
            </thead>
            <tbody>
              {e.goal.metrics.map((m) => (
                <tr key={m.name}>
                  <td className="font-mono text-xs text-primary">{m.type}</td>
                  <td className="font-medium">{m.name}</td>
                  <td className="text-muted-foreground">{m.why}</td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </div>
        <p className="mt-3 text-sm text-muted-foreground">{e.goal.note}</p>
      </Section>

      <Section
        id="solutions"
        eyebrow="08–09 · Options and prioritisation"
        title="Five ways to solve it"
      >
        <div className="grid gap-5 md:grid-cols-2">
          {e.solutions.map((s, i) => (
            <Card key={s.name} className={i === 0 ? "border-primary/60" : ""}>
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-semibold">{s.name}</h3>
                <span className="font-mono text-sm text-primary">{weighted(s.scores)}</span>
              </div>
              <dl className="mt-4 space-y-2 text-sm">
                {(
                  [
                    ["Root cause", s.root],
                    ["User value", s.user],
                    ["Business value", s.biz],
                    ["Complexity", s.complexity],
                    ["Depends on", s.deps],
                    ["Risk", s.risk],
                  ] as const
                ).map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-2">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          ))}
        </div>
        <h3 className="mb-3 mt-10 font-semibold">Weighted scoring</h3>
        <p className="mb-5 max-w-3xl text-muted-foreground">{e.prioritisationWhy}</p>
        <TableWrap>
          <thead>
            <tr>
              <th>Option</th>
              {e.solutionCriteria.map((c) => (
                <th key={c.name}>
                  {c.name} ({c.weight}%)
                </th>
              ))}
              <th>Score / 5</th>
            </tr>
          </thead>
          <tbody>
            {e.solutions.map((s, i) => (
              <tr key={s.name} className={i === 0 ? "bg-primary/10" : ""}>
                <td className="font-medium">{s.name}</td>
                {s.scores.map((v, j) => (
                  <td key={j} className="font-mono">
                    {v}
                  </td>
                ))}
                <td className="font-mono font-medium">{weighted(s.scores)}</td>
              </tr>
            ))}
          </tbody>
        </TableWrap>
        <p className="mt-4 max-w-3xl text-muted-foreground">
          Verification mode scores highest because it is the only option that gives checking its own
          order, state and output. The playbook is cheap enough to ship alongside it. The second AI
          pass is the natural next step once the queue exists. Sampling is rejected for formal
          reviews because standards expect every value to be verified.
        </p>
      </Section>

      <Section id="mvp" eyebrow="10 · Proposed solution and MVP" title="Verification mode">
        <p className="max-w-3xl text-lg">{e.mvp.overview}</p>
        <p className="mt-3 max-w-3xl text-muted-foreground">Value proposition: {e.mvp.value}</p>

        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {(
            [
              ["Today", e.mvp.flows.current],
              ["Proposed", e.mvp.flows.proposed],
            ] as const
          ).map(([k, steps]) => (
            <Card key={k} className={k === "Proposed" ? "border-primary/60" : ""}>
              <Mono>{k} flow</Mono>
              <ol className="mt-3 space-y-2 text-sm">
                {steps.map((s, i) => (
                  <li key={s} className="grid grid-cols-[1.5rem_minmax(0,1fr)]">
                    <span className="font-mono text-muted-foreground">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </Card>
          ))}
        </div>

        <div className="mt-8 space-y-5">
          <WireTable />
          <WireQueue />
          <WireExport />
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-3 font-semibold">In scope</h3>
            <Bullets items={e.mvp.scope} />
          </div>
          <div>
            <h3 className="mb-3 font-semibold">Out of scope</h3>
            <Bullets items={e.mvp.out} />
          </div>
        </div>
        <Card className="mt-8">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-semibold">What makes a cell “Check first”</h3>
            <LabelChip label="Hypothesis" />
          </div>
          <div className="mt-3">
            <Bullets items={e.mvp.riskRules} />
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{e.mvp.riskRulesNote}</p>
        </Card>
        <Button asChild className="mt-8" size="lg">
          <Link to="/work/elicit/prd">Full requirements in the PRD</Link>
        </Button>
      </Section>

      <Section
        id="metrics"
        eyebrow="11 · Analytics and success metrics"
        title="How it would be measured"
      >
        <div className="grid gap-5 lg:grid-cols-2">
          <TableWrap>
            <thead>
              <tr>
                <th>Event</th>
                <th>Properties</th>
              </tr>
            </thead>
            <tbody>
              {e.analytics.events.map((ev) => (
                <tr key={ev.name}>
                  <td className="font-mono text-xs text-primary">{ev.name}</td>
                  <td className="font-mono text-xs text-muted-foreground">{ev.props}</td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
          <TableWrap>
            <thead>
              <tr>
                <th>Metric</th>
                <th>Formula</th>
              </tr>
            </thead>
            <tbody>
              {e.analytics.formulas.map((f) => (
                <tr key={f.name}>
                  <td className="font-medium">{f.name}</td>
                  <td className="text-muted-foreground">{f.f}</td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </div>
        <p className="mt-6 max-w-3xl">{e.analytics.chain}</p>
        <p className="mt-4 grid max-w-3xl grid-cols-[6.5rem_minmax(0,1fr)] gap-3 text-muted-foreground">
          <span>
            <LabelChip label="Illustrative" />
          </span>
          <span>{e.analytics.illustrative}</span>
        </p>
      </Section>

      <Section
        id="validation"
        eyebrow="12 · Experimentation and validation"
        title="Test before building"
      >
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="mb-3 font-semibold">Assumptions to test</h3>
            <Bullets items={e.validation.assumptions} />
          </div>
          <div>
            <h3 className="mb-3 font-semibold">Decision rules</h3>
            <Bullets items={e.validation.decisions} />
          </div>
        </div>
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {e.validation.steps.map((s, i) => (
            <li key={s.name} className="border-t border-border pt-4">
              <p className="font-mono text-sm text-primary">0{i + 1}</p>
              <h3 className="mt-1 font-semibold">{s.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.detail}</p>
            </li>
          ))}
        </ol>
        <Card className="mt-10">
          <Mono>Prototype experiment</Mono>
          <dl className="mt-4 space-y-3 text-sm">
            {(
              [
                ["Hypothesis", e.validation.experiment.hypothesis],
                ["Groups", e.validation.experiment.groups],
                ["Success", e.validation.experiment.success],
                ["Failure", e.validation.experiment.failure],
                ["Confounders", e.validation.experiment.confounders],
              ] as const
            ).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3">
                <dt className="text-muted-foreground">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </Section>

      <Section
        id="technical"
        eyebrow="13 · Technical considerations"
        title="What it takes to build, at PM depth"
      >
        <Bullets items={e.technical.architecture} />
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {(
            [
              ["Platform", e.technical.considerations],
              ["AI-specific", e.technical.ai],
            ] as const
          ).map(([k, rows]) => (
            <Card key={k}>
              <Mono>{k}</Mono>
              <dl className="mt-4 space-y-3 text-sm">
                {rows.map((r) => (
                  <div key={r.k}>
                    <dt className="font-semibold">{r.k}</dt>
                    <dd className="mt-0.5 text-muted-foreground">{r.v}</dd>
                  </div>
                ))}
              </dl>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="rollout"
        eyebrow="14 · Business impact and rollout"
        title="Why it matters to Elicit, and how it ships"
      >
        <ClaimList claims={e.rollout.impact} />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {e.rollout.phases.map((p, i) => (
            <li key={p.name} className="border-t border-border pt-4">
              <p className="font-mono text-sm text-primary">0{i + 1}</p>
              <h3 className="mt-1 font-semibold">{p.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.detail}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10">
          <TableWrap>
            <thead>
              <tr>
                <th>Risk</th>
                <th>Mitigation</th>
              </tr>
            </thead>
            <tbody>
              {e.rollout.risks.map((r) => (
                <tr key={r.r}>
                  <td className="font-medium">{r.r}</td>
                  <td className="text-muted-foreground">{r.m}</td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Stakeholders: {e.rollout.stakeholders.join(" · ")}.
        </p>
      </Section>

      <Section id="appendix" eyebrow="15 · Appendix" title="Supporting material">
        <Accordion type="multiple" className="max-w-3xl">
          {(
            [
              ["Open assumptions and primary research tasks", e.assumptionsOpen],
              ["Interview guide (ready to run)", e.research.interviewGuide],
              ["Survey questionnaire (ready to run)", e.research.survey],
              ["Presentation outline (18 slides)", e.slides],
              ["Ten questions a senior PM might ask me", e.interviewQs],
            ] as const
          ).map(([k, items]) => (
            <AccordionItem key={k} value={k}>
              <AccordionTrigger className="text-left text-base font-semibold">{k}</AccordionTrigger>
              <AccordionContent>
                <ol className="list-decimal space-y-2 pl-5 text-sm marker:font-mono marker:text-primary">
                  {items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ol>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Section>

      <Section id="sources" eyebrow="Bibliography" title="Sources">
        <ol className="space-y-2 text-sm">
          {e.bibliography.map((b) => (
            <li
              key={b.n}
              id={`ref-${b.n}`}
              className="grid scroll-mt-24 grid-cols-[2.5rem_minmax(0,1fr)]"
            >
              <span className="font-mono text-primary">[{b.n}]</span>
              <a
                href={b.u}
                target="_blank"
                rel="noreferrer"
                className="break-words underline-offset-4 hover:underline"
              >
                {b.t}
              </a>
            </li>
          ))}
        </ol>
      </Section>
    </article>
  );
}
