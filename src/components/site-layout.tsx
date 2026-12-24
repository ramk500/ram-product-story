import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { profile } from "@/content/portfolio";

const nav = [
  { to: "/work", label: "Work" },
  { to: "/product-brief", label: "Product brief" },
  { to: "/about", label: "About" },
  { to: "/resume", label: "Resume" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-4">
          <Link
            to="/"
            className="flex items-center gap-3 font-display font-semibold tracking-tight"
          >
            <span className="grid size-8 place-items-center rounded-md bg-primary font-mono text-xs font-medium text-primary-foreground">
              RA
            </span>
            {profile.name}
          </Link>
          <nav aria-label="Main" className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {nav.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "text-primary" }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-muted-foreground">
          <p>
            {profile.name} · {profile.location}
          </p>
          <div className="flex flex-wrap gap-5">
            <a className="hover:text-foreground" href={`mailto:${profile.email}`}>
              Email
            </a>
            <a
              className="hover:text-foreground"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function Section({
  title,
  eyebrow,
  id,
  children,
}: {
  title?: string;
  eyebrow?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-24 px-5 py-14">
      {eyebrow ? (
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      ) : null}
      {title ? (
        <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
      ) : null}
      <div className={title || eyebrow ? "mt-8" : ""}>{children}</div>
    </section>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-md border border-border bg-secondary px-2.5 py-1 font-mono text-xs text-secondary-foreground">
      {children}
    </span>
  );
}
