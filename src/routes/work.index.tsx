import { createFileRoute } from "@tanstack/react-router";
import { CaseStudyCard } from "@/components/case-study-card";
import { Section } from "@/components/site-layout";
import { caseStudies } from "@/content/portfolio";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: "Work — Ram Kumar Anandan" },
      {
        name: "description",
        content:
          "Product case studies: a 0-to-1 D2C e-commerce launch, a Generative AI automation tool, a veterinary product launch and a 40-SKU medical device portfolio.",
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
    <Section>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Work</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        Four products I've taken to market — what the problem was, what I did and what changed.
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {caseStudies.map((study) => (
          <CaseStudyCard key={study.slug} study={study} />
        ))}
      </div>
    </Section>
  );
}
