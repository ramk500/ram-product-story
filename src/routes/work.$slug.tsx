import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { Section, Tag } from "@/components/site-layout";
import { caseStudies } from "@/content/portfolio";

export const Route = createFileRoute("/work/$slug")({
  loader: ({ params }) => {
    const index = caseStudies.findIndex((s) => s.slug === params.slug);
    const study = caseStudies[index];
    if (!study) throw notFound();
    const next = caseStudies[(index + 1) % caseStudies.length] ?? study;
    return { study, next: { slug: next.slug, title: next.title } };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Case study — Ram Kumar Anandan" }, { name: "robots", content: "noindex" }],
      };
    }
    const { study } = loaderData;
    return {
      meta: [
        { title: `${study.title} — Ram Kumar Anandan` },
        { name: "description", content: study.summary },
        { property: "og:title", content: study.title },
        { property: "og:description", content: study.summary },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  errorComponent: ({ error }: ErrorComponentProps) => (
    <Section>
      <h1 className="text-2xl font-semibold">This case study didn't load</h1>
      <p className="mt-2 text-muted-foreground">
        {error instanceof Error ? error.message : "Please try again."}
      </p>
    </Section>
  ),
  notFoundComponent: () => (
    <Section>
      <h1 className="text-2xl font-semibold">Case study not found</h1>
      <Link to="/work" className="mt-4 inline-block underline underline-offset-4">
        Back to all work
      </Link>
    </Section>
  ),
  component: CaseStudyPage,
});

function CaseStudyPage() {
  const { study, next } = Route.useLoaderData();
  return (
    <article>
      <Section>
        <Link to="/work" className="text-sm text-muted-foreground hover:text-foreground">
          ← All work
        </Link>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-primary">
          {study.category}
        </p>
        <h1 className="mt-3 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl">
          {study.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-muted-foreground">{study.summary}</p>
        <dl className="mt-10 grid gap-6 border-y border-border py-6 sm:grid-cols-3">
          <div>
            <dt className="text-sm text-muted-foreground">Company</dt>
            <dd className="mt-1 font-medium">{study.company}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">When</dt>
            <dd className="mt-1 font-medium">{study.period}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Headline result</dt>
            <dd className="mt-1 font-medium text-primary">{study.headlineResult}</dd>
          </div>
        </dl>
      </Section>

      <Section title="The problem">
        <p className="max-w-2xl text-lg">{study.context}</p>
      </Section>

      <Section title="My role">
        <p className="max-w-2xl text-lg">{study.role}</p>
      </Section>

      <Section title="What I did">
        <ol className="grid gap-6 sm:grid-cols-2">
          {study.approach.map((a, i) => (
            <li key={a.step} className="rounded-lg border border-border bg-card p-6">
              <p className="font-mono text-xs text-primary">STEP 0{i + 1}</p>
              <h3 className="mt-1 font-semibold">{a.step}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{a.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Outcome">
        <ul className="max-w-2xl space-y-3 text-lg">
          {study.outcomes.map((o) => (
            <li key={o} className="border-l-2 border-primary pl-4">
              {o}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Skills used">
        <div className="flex flex-wrap gap-2">
          {study.skills.map((s) => (
            <Tag key={s}>{s}</Tag>
          ))}
        </div>
        <div className="mt-14 border-t border-border pt-8">
          <p className="text-sm text-muted-foreground">Next case study</p>
          <Link
            to="/work/$slug"
            params={{ slug: next.slug }}
            className="mt-2 inline-block text-xl font-semibold underline-offset-4 hover:underline"
          >
            {next.title} →
          </Link>
        </div>
      </Section>
    </article>
  );
}
