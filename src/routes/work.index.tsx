import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyCard, ElicitFeatureCard } from "@/components/case-study-card";
import { Section } from "@/components/site-layout";
import { caseStudies } from "@/content/portfolio";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work — Ram Kumar Anandan" },
      {
        name: "description",
        content:
          "An independent product case study on Elicit with PRD and wireframes, plus products taken to market: a D2C e-commerce launch, an AI tool and medical device launches.",
      },
      { property: "og:title", content: "Work — Ram Kumar Anandan" },
      {
        property: "og:description",
        content: "Product case studies across digital, AI and physical products.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <>
      <Section>
        <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Work</h1>
        <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
          How I think about products, and what I have shipped.
        </p>
      </Section>
      <Section eyebrow="Product thinking" title="Product case studies">
        <p className="mb-8 max-w-2xl text-muted-foreground">
          Independent studies of products on the market today: research, problem selection, a
          proposed solution, requirements and a plan to test it.
        </p>
        <ElicitFeatureCard />
      </Section>
      <Section eyebrow="Experience" title="Products I have taken to market">
        <div className="grid gap-5 sm:grid-cols-2">
          {caseStudies.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </div>
      </Section>
    </>
  );
}
