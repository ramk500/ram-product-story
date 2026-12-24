import { createFileRoute } from "@tanstack/react-router";
import { Section } from "@/components/site-layout";
import { profile } from "@/content/portfolio";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Ram Kumar Anandan" },
      {
        name: "description",
        content: "Get in touch with Ram Kumar Anandan about product management roles.",
      },
      { property: "og:title", content: "Contact — Ram Kumar Anandan" },
      {
        property: "og:description",
        content: "Email, phone and LinkedIn for product management opportunities.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const channels = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Phone", value: profile.phone, href: profile.phoneHref },
  { label: "LinkedIn", value: profile.linkedinLabel, href: profile.linkedin },
] as const;

function ContactPage() {
  return (
    <Section>
      <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">Let's talk</h1>
      <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
        I'm open to product management roles. The fastest way to reach me is email — I reply
        quickly.
      </p>
      <ul className="mt-10 grid gap-5 sm:grid-cols-3">
        {channels.map((c) => (
          <li key={c.label}>
            <a
              href={c.href}
              {...(c.label === "LinkedIn" ? { target: "_blank", rel: "noreferrer" } : {})}
              className="block h-full rounded-lg border border-border bg-card p-6 transition-colors hover:border-primary hover:shadow-glow"
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">
                {c.label}
              </p>
              <p className="mt-2 break-words font-medium">{c.value}</p>
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-10 text-muted-foreground">Based in {profile.location}.</p>
    </Section>
  );
}
