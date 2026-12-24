import { Link } from "@tanstack/react-router";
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
