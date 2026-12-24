import { createFileRoute, Link } from "@tanstack/react-router";
import { Section } from "@/components/site-layout";
import { siteBrief } from "@/content/portfolio";

export const Route = createFileRoute("/product-brief")({
  head: () => ({
    meta: [
      { title: "This portfolio is a product — Ram Kumar Anandan" },
      {
        name: "description",
        content:
          "The product brief behind this portfolio: users, jobs to be done, trade-offs and success metrics, written by Ram Kumar Anandan.",
      },
      { property: "og:title", content: "This portfolio is a product — Ram Kumar Anandan" },
      {
        property: "og:description",
        content: "Users, jobs to be done, trade-offs and metrics behind this portfolio.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProductBriefPage,
});

function ProductBriefPage() {
  return (
    <article>
      <Section>
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">
          Product brief · v1
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          This portfolio is a <span className="text-gradient">product</span>. Here's the brief
          behind it.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{siteBrief.problem}</p>
      </Section>

      <Section eyebrow="01 · Users" title="Who it's for and what they need">
        <div className="grid gap-5 md:grid-cols-3">
          {siteBrief.users.map((u) => (
            <div key={u.who} className="rounded-lg border border-border bg-card p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-semibold">{u.who}</h3>
                <span className="font-mono text-xs text-primary">{u.time}</span>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">Job to be done</p>
              <p className="mt-1">{u.job}</p>
              <p className="mt-4 text-sm text-muted-foreground">How the site answers it</p>
              <p className="mt-1">{u.answer}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section eyebrow="02 · Trade-offs" title="Decisions I made, and why">
        <ul className="divide-y divide-border border-y border-border">
          {siteBrief.decisions.map((d) => (
            <li
              key={d.decision}
              className="grid gap-2 py-5 md:grid-cols-[20rem_minmax(0,1fr)] md:gap-8"
            >
              <h3 className="font-semibold">{d.decision}</h3>
              <p className="text-muted-foreground">{d.why}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="03 · Metrics" title="How I'd measure success">
        <dl className="grid gap-5 sm:grid-cols-2">
          {siteBrief.metrics.map((m) => (
            <div key={m.name} className="rounded-lg border border-border bg-card p-6">
              <dt className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                {m.name}
              </dt>
              <dd className="mt-2 text-lg">{m.detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section eyebrow="04 · Roadmap" title="What's next">
        <ol className="max-w-2xl space-y-4">
          {siteBrief.next.map((n, i) => (
            <li key={n} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
              <span className="font-mono text-sm text-primary">0{i + 1}</span>
              <span>{n}</span>
            </li>
          ))}
        </ol>
        <Link
          to="/work"
          className="mt-12 inline-block font-semibold text-primary underline-offset-4 hover:underline"
        >
          See the work this brief is selling →
        </Link>
      </Section>
    </article>
  );
}
