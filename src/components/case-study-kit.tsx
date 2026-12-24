import type { ReactNode } from "react";
import type { Claim, Label } from "@/content/elicit";

const labelStyle: Record<Label, string> = {
  Verified: "border-primary/50 text-primary",
  "Vendor claim": "border-border text-foreground",
  "User-reported": "border-border text-foreground",
  Hypothesis: "border-dashed border-muted-foreground text-muted-foreground",
  Illustrative: "border-dashed border-muted-foreground text-muted-foreground",
};

export function LabelChip({ label }: { label: Label }) {
  return (
    <span
      className={`inline-block shrink-0 rounded-sm border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${labelStyle[label]}`}
    >
      {label}
    </span>
  );
}

export function Cite({ src }: { src?: number[] | undefined }) {
  if (!src || src.length === 0) return null;
  return (
    <sup className="ml-1 font-mono text-[11px]">
      {src.map((n, i) => (
        <span key={n}>
          {i > 0 ? ", " : ""}
          <a href={`#ref-${n}`} className="text-primary underline-offset-2 hover:underline">
            [{n}]
          </a>
        </span>
      ))}
    </sup>
  );
}

export function ClaimList({ claims }: { claims: Claim[] }) {
  return (
    <ul className="space-y-3">
      {claims.map((c) => (
        <li key={c.text} className="grid grid-cols-[6.5rem_minmax(0,1fr)] items-start gap-3">
          <span className="pt-0.5">
            <LabelChip label={c.label} />
          </span>
          <span>
            {c.text}
            <Cite src={c.src} />
          </span>
        </li>
      ))}
    </ul>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-lg border border-border bg-card p-6 text-card-foreground ${className}`}
    >
      {children}
    </div>
  );
}

export function Mono({ children }: { children: ReactNode }) {
  return <p className="font-mono text-xs uppercase tracking-[0.18em] text-primary">{children}</p>;
}

export function TableWrap({ children }: { children: ReactNode }) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm [&_td]:border-t [&_td]:border-border [&_td]:p-3 [&_td]:align-top [&_th]:bg-secondary [&_th]:p-3 [&_th]:font-mono [&_th]:text-xs [&_th]:font-medium [&_th]:uppercase [&_th]:tracking-wider [&_th]:text-muted-foreground">
        {children}
      </table>
    </div>
  );
}

export function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-primary">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}
