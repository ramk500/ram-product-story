import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site-layout";
import { education, process, research, story } from "@/content/portfolio";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Ram Kumar Anandan" },
      {
        name: "description",
        content:
          "From biotechnology research to product management: Ram's story, how he works, publications and education.",
      },
      { property: "og:title", content: "About — Ram Kumar Anandan" },
      {
        property: "og:description",
        content: "From the lab to launching products: story, approach, research and education.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <Section>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">About</h1>
        <div className="mt-8 max-w-2xl space-y-5 text-lg">
          {story.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section eyebrow="Approach" title="How I work">
        <ol className="max-w-2xl space-y-6">
          {process.map((p, i) => (
            <li key={p.step} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-3">
              <span className="font-mono text-sm text-primary">0{i + 1}</span>
              <div>
                <h3 className="font-semibold">{p.step}</h3>
                <p className="mt-1 text-muted-foreground">{p.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Research" title="Publications">
        <p className="max-w-2xl text-muted-foreground">{research.intro}</p>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2">
          {research.publications.map((p) => (
            <li key={p.title} className="rounded-lg border border-border bg-card p-6">
              <p className="text-sm text-muted-foreground">
                {p.role} · {p.year}
              </p>
              <h3 className="mt-2 font-semibold">“{p.title}”</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.journal}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section eyebrow="Education" title={education.school}>
        <p className="text-lg">
          {education.degree} · {education.period} · {education.grade}
        </p>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-muted-foreground">
          {education.honours.map((h) => (
            <li key={h}>{h}</li>
          ))}
        </ul>
      </Section>
    </>
  );
}
