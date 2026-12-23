'use client';

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { cn } from "@platform/ui";
import { studios } from "@/content/shared";
import type { Studio } from "@/content/types";
import { accentStyles } from "./primitives";

function StudioCard({ studio }: { studio: Studio }) {
  const [open, setOpen] = useState(false);
  const detailId = `studio-${studio.name.toLowerCase().replace(/\s+/g, "-")}`;
  return (
    <li className={cn("rounded-3xl border border-border border-t-4 bg-white p-6 shadow-sm md:p-8", accentStyles[studio.accent].bar)}>
      <p className="text-sm font-semibold uppercase tracking-widest text-slate-600">
        {studio.name}
        {studio.altName && <span className="normal-case tracking-normal"> ({studio.altName})</span>}
      </p>
      <h3 className="mt-2 font-display text-2xl font-bold">{studio.question}</h3>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={detailId}
        onClick={() => setOpen((v) => !v)}
        className="mt-4 inline-flex min-h-[44px] items-center gap-1 text-sm font-semibold text-[#1976d2] md:hidden"
      >
        {open ? "Hide detail" : "Show detail"}
        <ChevronDown size={18} aria-hidden="true" className={cn("transition-transform", open && "rotate-180")} />
      </button>
      <dl id={detailId} className={cn("mt-4 space-y-4 md:block", open ? "block" : "hidden")}>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-widest text-slate-600">We do</dt>
          <dd className="mt-1 text-base leading-relaxed text-slate-700">{studio.weDo}</dd>
        </div>
        <div>
          <dt className="text-xs font-semibold uppercase tracking-widest text-slate-600">You get</dt>
          <dd className="mt-1 text-base font-semibold leading-relaxed text-foreground">{studio.youGet}</dd>
        </div>
        {studio.related && (
          <div>
            <dt className="text-xs font-semibold uppercase tracking-widest text-slate-600">Related services</dt>
            <dd className="mt-1 flex flex-wrap gap-x-4">
              {studio.related.map((r) => (
                <Link key={r.href} href={r.href} className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[#1976d2] hover:underline">
                  {r.label}
                </Link>
              ))}
            </dd>
          </div>
        )}
      </dl>
      <Link
        href={`/studio/${studio.slug}`}
        className="mt-2 inline-flex min-h-[44px] items-center font-semibold text-[#1976d2] hover:underline"
      >
        Explore {studio.name} →
      </Link>
    </li>
  );
}

export function StudioCardsFull() {
  return (
    <ul className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
      {studios.map((s) => (
        <StudioCard key={s.name} studio={s} />
      ))}
    </ul>
  );
}
