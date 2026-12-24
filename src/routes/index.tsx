import { createFileRoute, Link } from "@tanstack/react-router";
import { CaseStudyCard, ElicitFeatureCard } from "@/components/case-study-card";
import { Section, Tag } from "@/components/site-layout";
import { Button } from "@/components/ui/button";
import { caseStudies, process, profile, skillGroups, stats } from "@/content/portfolio";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ram Kumar Anandan — Product Manager" },
      {
        name: "description",
        content:
          "Product manager who takes digital, AI-enabled and physical products from concept to launch. Case studies, experience and resume.",
      },
      { property: "og:title", content: "Ram Kumar Anandan — Product Manager" },
      {
        property: "og:description",
        content:
          "Case studies, experience and resume of a product manager who ships 0-to-1 digital and AI products.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <div className="border-b border-border bg-grid">
        <section className="mx-auto max-w-5xl px-5 pb-20 pt-24">
          <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 font-mono text-xs text-muted-foreground">
            <span className="size-2 rounded-full bg-primary" />
            Open to product management roles
          </p>
          <p className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-primary">
            {profile.title} · {profile.tagline} · {profile.location}
          </p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight sm:text-6xl">
            {profile.headline}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">{profile.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link to="/work">See my work</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link to="/resume">View resume</Link>
            </Button>
            <Button asChild size="lg" variant="ghost">
              <Link to="/contact">Get in touch</Link>
            </Button>
          </div>
        </section>
      </div>

      <section className="mx-auto max-w-5xl px-5 py-10">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-border bg-border lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="bg-card p-6">
              <dt className="font-display text-3xl font-semibold tracking-tight text-gradient">
                {s.value}
              </dt>
              <dd className="mt-2 text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      <Section eyebrow="Product thinking" title="Featured case study">
        <ElicitFeatureCard />
      </Section>

      <Section eyebrow="Experience" title="Products I have taken to market">
        <div className="grid gap-5 sm:grid-cols-2">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </div>
      </Section>

      <Section eyebrow="Meta" title="This portfolio is a product too">
        <div className="grid gap-6 rounded-lg border border-border bg-card p-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <p className="max-w-2xl text-muted-foreground">
            I built this site the way I'd build any product: defined the users, their jobs to be
            done, the trade-offs and how I'd measure success. Read the brief behind it.
          </p>
          <Button asChild variant="outline" size="lg">
            <Link to="/product-brief">Read the product brief</Link>
          </Button>
        </div>
      </Section>

      <Section eyebrow="How I work" title="From customer problem to shipped product">
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {process.map((p, i) => (
            <li key={p.step} className="border-t border-border pt-4">
              <p className="font-mono text-sm text-primary">0{i + 1}</p>
              <h3 className="mt-1 font-semibold">{p.step}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{p.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section eyebrow="Toolkit" title="Skills">
        <div className="grid gap-8 md:grid-cols-3">
          {skillGroups.map((g) => (
            <div key={g.name}>
              <h3 className="font-semibold">{g.name}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <Tag key={item}>{item}</Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <section className="mx-auto max-w-5xl px-5 py-14">
        <div className="rounded-lg border border-primary/40 bg-card p-8 shadow-glow sm:p-12">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Hiring a product manager?
          </h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            I'm looking for product management roles where I can build software and AI-enabled
            products. Let's talk.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={`mailto:${profile.email}`}>Email me</a>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                Connect on LinkedIn
              </a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
