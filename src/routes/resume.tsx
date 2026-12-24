import { createFileRoute } from "@tanstack/react-router";
import resumeFile from "@/assets/resume.docx.asset.json";
import { Section, Tag } from "@/components/site-layout";
import { Button } from "@/components/ui/button";
import { education, experience, profile, research, skillGroups } from "@/content/portfolio";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Ram Kumar Anandan" },
      {
        name: "description",
        content:
          "Resume of Ram Kumar Anandan: product management experience, skills, publications and education.",
      },
      { property: "og:title", content: "Resume — Ram Kumar Anandan" },
      {
        property: "og:description",
        content: "Experience, skills, publications and education, with a downloadable resume.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  return (
    <>
      <Section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Resume</h1>
            <p className="mt-3 text-muted-foreground">
              {profile.name} · {profile.title} · {profile.location}
            </p>
          </div>
          <Button asChild size="lg">
            <a href={resumeFile.url} download>
              Download resume
            </a>
          </Button>
        </div>
        <p className="mt-8 max-w-3xl text-lg">{profile.summary}</p>
      </Section>

      <Section title="Experience">
        <div className="space-y-12">
          {experience.map((job) => (
            <div key={job.company} className="grid gap-4 md:grid-cols-[16rem_minmax(0,1fr)]">
              <div>
                <h3 className="font-semibold">{job.company}</h3>
                <p className="text-sm text-muted-foreground">{job.location}</p>
                <ul className="mt-3 space-y-2 text-sm">
                  {job.roles.map((r) => (
                    <li key={r.title}>
                      <span className="font-medium">{r.title}</span>
                      <br />
                      <span className="text-muted-foreground">{r.period}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <ul className="list-disc space-y-3 pl-5">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Skills">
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

      <Section title="Research & publications">
        <p className="max-w-3xl text-muted-foreground">{research.intro}</p>
        <ul className="mt-6 list-disc space-y-3 pl-5">
          {research.publications.map((p) => (
            <li key={p.title}>
              {p.role}, “{p.title},” {p.journal} ({p.year}).
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Education">
        <h3 className="font-semibold">{education.school}</h3>
        <p className="mt-1">
          {education.degree} · {education.period} · {education.grade}
        </p>
        <p className="mt-2 text-muted-foreground">{education.honours.join(" · ")}</p>
      </Section>
    </>
  );
}
