// Wireframes of the PROPOSED Verify mode. Not Elicit's real interface; all values are example data.
import type { ReactNode } from "react";

function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-border bg-card">
      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-secondary px-4 py-2 font-mono text-xs text-muted-foreground">
        <span>{title}</span>
        <span>Wireframe · proposed · example data</span>
      </figcaption>
      <div className="p-4 text-sm">{children}</div>
    </figure>
  );
}

function Status({ kind }: { kind: "Unchecked" | "Confirmed" | "Corrected" | "Not reported" }) {
  const mark = { Unchecked: "○", Confirmed: "✓", Corrected: "✎", "Not reported": "–" }[kind];
  return (
    <span
      className={`font-mono text-[11px] ${kind === "Unchecked" ? "text-muted-foreground" : "text-primary"}`}
    >
      {mark} {kind}
    </span>
  );
}

function Key({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded-sm border border-border bg-background px-1.5 font-mono text-[11px]">
      {children}
    </kbd>
  );
}

const rows = [
  {
    paper: "Paper A (2021)",
    n: "n = 120",
    ns: "Confirmed",
    out: "Pain score at 12 wk",
    os: "Unchecked",
    first: true,
  },
  {
    paper: "Paper B (2019)",
    n: "n = 64",
    ns: "Confirmed",
    out: "Not found",
    os: "Not reported",
    first: false,
  },
  {
    paper: "Paper C (2023) · abstract only",
    n: "n = 300",
    ns: "Unchecked",
    out: "Readmission rate",
    os: "Unchecked",
    first: true,
  },
  {
    paper: "Paper D (2020)",
    n: "n = 88",
    ns: "Corrected",
    out: "HbA1c change",
    os: "Unchecked",
    first: true,
  },
] as const;

export function WireTable() {
  return (
    <Frame title="1 · Extraction table with verification status">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-medium">Verification progress</p>
          <p className="text-muted-foreground">
            212 of 1,200 cells checked · 148 “Check first” cells left
          </p>
        </div>
        <span className="rounded-md bg-primary px-3 py-1.5 font-medium text-primary-foreground">
          Open Verify mode
        </span>
      </div>
      <div className="mt-3 h-2 rounded-full bg-secondary">
        <div className="h-2 w-[18%] rounded-full bg-primary" />
      </div>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[560px] text-left [&_td]:border-t [&_td]:border-border [&_td]:p-2 [&_th]:p-2 [&_th]:text-xs [&_th]:text-muted-foreground">
          <thead>
            <tr>
              <th>Paper</th>
              <th>Sample size</th>
              <th>Primary outcome</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.paper}>
                <td>{r.paper}</td>
                <td>
                  {r.n}
                  <br />
                  <Status kind={r.ns} />
                </td>
                <td>
                  {r.out}
                  <br />
                  <Status kind={r.os} />
                  {r.first && r.os === "Unchecked" ? (
                    <span className="ml-2 rounded-sm border border-primary/50 px-1 font-mono text-[10px] text-primary">
                      CHECK FIRST
                    </span>
                  ) : null}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Frame>
  );
}

export function WireQueue() {
  return (
    <Frame title="2 · Verify mode: one cell at a time">
      <p className="font-mono text-xs text-muted-foreground">
        Check first · 37 of 148 · Column: Primary outcome
      </p>
      <div className="mt-3 grid gap-4 md:grid-cols-2">
        <div className="rounded-md border border-border p-4">
          <p className="text-xs text-muted-foreground">Paper D (2020) · extracted value</p>
          <p className="mt-1 text-lg font-medium">HbA1c change −0.8%</p>
          <p className="mt-3 rounded-sm border border-primary/50 px-2 py-1 font-mono text-[11px] text-primary">
            Why check first: outcome column · numeric result
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-xs">
            <span className="rounded-md bg-primary px-2.5 py-1.5 font-medium text-primary-foreground">
              Confirm <Key>⏎</Key>
            </span>
            <span className="rounded-md border border-border px-2.5 py-1.5">
              Edit <Key>E</Key>
            </span>
            <span className="rounded-md border border-border px-2.5 py-1.5">
              Not reported <Key>N</Key>
            </span>
            <span className="rounded-md border border-border px-2.5 py-1.5">
              Skip <Key>S</Key>
            </span>
          </div>
        </div>
        <div className="rounded-md border border-border p-4">
          <p className="text-xs text-muted-foreground">Supporting quote · Results, p. 6</p>
          <p className="mt-2 text-muted-foreground">
            “…at 24 weeks the intervention group showed a mean{" "}
            <mark className="rounded-sm bg-primary/25 px-0.5 text-foreground">
              HbA1c reduction of 0.8%
            </mark>{" "}
            compared with 0.3% in the control group…”
          </p>
          <p className="mt-3 text-xs text-primary underline underline-offset-2">
            Open passage in paper
          </p>
        </div>
      </div>
    </Frame>
  );
}

export function WireExport() {
  return (
    <Frame title="3 · Export with verification log">
      <div className="grid gap-4 md:grid-cols-2">
        <ul className="space-y-2">
          <li>☑ Extraction table with status columns (CSV)</li>
          <li>☑ Verification log: cell, status, reviewer, time, previous value</li>
          <li>☑ Methods paragraph</li>
        </ul>
        <div className="rounded-md border border-border p-4 text-muted-foreground">
          <p className="text-xs">Methods paragraph preview</p>
          <p className="mt-2">
            “Data were extracted with an AI tool and verified by a human reviewer against the source
            text. 1,200 of 1,200 values were checked; 94 were corrected and 61 were recorded as not
            reported.”
          </p>
        </div>
      </div>
    </Frame>
  );
}
