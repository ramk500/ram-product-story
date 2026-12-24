import { Link } from "@tanstack/react-router";
import { meta as elicit } from "@/content/elicit";
import type { CaseStudy } from "@/content/portfolio";

export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      to="/work/$slug"
      params={{ slug: study.slug }}
      className="group flex h-full flex-col rounded-lg border border-border bg-card p-6 text-card-foreground transition-colors hover:border-primary hover:shadow-glow"
    >
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">{study.category}</p>
      <h3 className="mt-3 text-lg font-semibold tracking-tight">{study.title}</h3>
      <p className="mt-2 text-sm text-muted-foreground">{study.summary}</p>
      <p className="mt-6 font-display text-2xl font-semibold text-gradient">
        {study.headlineResult}
      </p>
      <p className="mt-auto pt-6 text-sm font-medium underline-offset-4 group-hover:underline">
        Read the case study →
      </p>
    </Link>
  );
}

export function ElicitFeatureCard() {
  return (
    <Link
      to="/work/elicit"
      className="group block rounded-lg border border-primary/50 bg-card p-6 text-card-foreground shadow-glow transition-colors hover:border-primary sm:p-8"
    >
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
        {elicit.kicker} · {elicit.category}
      </p>
      <h3 className="mt-3 max-w-2xl font-display text-2xl font-semibold tracking-tight sm:text-3xl">
        {elicit.title}
      </h3>
      <p className="mt-3 max-w-2xl text-muted-foreground">{elicit.summary}</p>
      <div className="mt-6 flex flex-wrap gap-2 font-mono text-xs text-muted-foreground">
        {[
          "Research",
          "Problem selection",
          "Prioritisation",
          "PRD",
          "Wireframes",
          "Metrics",
          "Validation plan",
        ].map((t) => (
          <span key={t} className="rounded-md border border-border bg-secondary px-2.5 py-1">
            {t}
          </span>
        ))}
      </div>
      <p className="mt-6 text-sm font-medium underline-offset-4 group-hover:underline">
        Read the case study →
      </p>
    </Link>
  );
}
