import { createFileRoute, Link } from "@tanstack/react-router";
import { Bullets, Mono, TableWrap } from "@/components/case-study-kit";
import { Section } from "@/components/site-layout";
import { analytics, goal, prd } from "@/content/elicit";

export const Route = createFileRoute("/work/elicit/prd")({
  head: () => ({
    meta: [
      { title: "PRD: Verification mode for Elicit — Ram Kumar Anandan" },
      {
        name: "description",
        content:
          "Concept product requirements document for a verification mode in Elicit: goals, user stories, requirements, acceptance criteria and edge cases.",
      },
      { property: "og:title", content: "PRD: Verification mode for extracted data" },
      {
        property: "og:description",
        content: "Goals, user stories, requirements, acceptance criteria and edge cases.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrdPage,
});

function Block({ n, title, children }: { n: string; title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-border py-8 md:grid-cols-[14rem_minmax(0,1fr)] md:gap-8">
      <div>
        <p className="font-mono text-xs text-primary">{n}</p>
        <h2 className="mt-1 text-lg font-semibold">{title}</h2>
      </div>
      <div>{children}</div>
    </section>
  );
}

function PrdPage() {
  return (
    <Section>
      <Link to="/work/elicit" className="text-sm text-muted-foreground hover:text-foreground">
        ← Back to the case study
      </Link>
      <div className="mt-8">
        <Mono>{prd.status}</Mono>
      </div>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{prd.title}</h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Author: Ram Kumar Anandan · Independent study, not affiliated with Elicit
      </p>

      <div className="mt-10">
        <Block n="01" title="Background">
          <p>{prd.background}</p>
        </Block>
        <Block n="02" title="Goals">
          <Bullets items={prd.goals} />
          <p className="mb-2 mt-6 font-semibold">Non-goals</p>
          <Bullets items={prd.nonGoals} />
        </Block>
        <Block n="03" title="Target users">
          <p>{prd.users}</p>
        </Block>
        <Block n="04" title="User stories">
          <Bullets items={prd.stories} />
        </Block>
        <Block n="05" title="Functional requirements">
          <TableWrap>
            <thead>
              <tr>
                <th>ID</th>
                <th>Requirement</th>
              </tr>
            </thead>
            <tbody>
              {prd.functional.map((f) => (
                <tr key={f.id}>
                  <td className="font-mono text-xs text-primary">{f.id}</td>
                  <td>{f.text}</td>
                </tr>
              ))}
            </tbody>
          </TableWrap>
        </Block>
        <Block n="06" title="Non-functional requirements">
          <Bullets items={prd.nonFunctional} />
        </Block>
        <Block n="07" title="Acceptance criteria">
          <Bullets items={prd.acceptance} />
        </Block>
        <Block n="08" title="Edge cases and error states">
          <Bullets items={prd.edge} />
        </Block>
        <Block n="09" title="Success metrics">
          <ul className="space-y-3">
            {goal.metrics.map((m) => (
              <li key={m.name}>
                <span className="font-mono text-xs text-primary">{m.type}</span>
                <br />
                <span className="font-medium">{m.name}</span> —{" "}
                <span className="text-muted-foreground">{m.why}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-muted-foreground">{goal.note}</p>
        </Block>
        <Block n="10" title="Analytics events">
          <ul className="space-y-2 font-mono text-xs">
            {analytics.events.map((ev) => (
              <li key={ev.name}>
                <span className="text-primary">{ev.name}</span>{" "}
                <span className="text-muted-foreground">({ev.props})</span>
              </li>
            ))}
          </ul>
        </Block>
        <Block n="11" title="Dependencies">
          <Bullets items={prd.dependencies} />
        </Block>
        <Block n="12" title="Open questions">
          <Bullets items={prd.open} />
        </Block>
      </div>
    </Section>
  );
}
