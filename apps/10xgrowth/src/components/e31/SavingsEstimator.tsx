"use client";

import { useState } from "react";
import { cn } from "@platform/ui";
import { suggestEnquiry } from "@/lib/enquiry";

const CASE_STUDY_REDUCTION = 0.824;

type Currency = "INR" | "USD";

const currencies: Record<Currency, { symbol: string; name: string; locale: string; example: number }> = {
  INR: { symbol: "₹", name: "Rupees", locale: "en-IN", example: 2500000 },
  USD: { symbol: "$", name: "US dollars", locale: "en-US", example: 45000 },
};

/** Applies the case study's saving to the visitor's own monthly spend. Worked out in the browser. */
export function SavingsEstimator() {
  const [currency, setCurrency] = useState<Currency>("INR");
  const [raw, setRaw] = useState("");

  const { symbol, locale, example } = currencies[currency];
  const money = (value: number) => `${symbol}${Math.round(value).toLocaleString(locale)}`;

  const typed = Number(raw.replace(/[^0-9.]/g, "")) || 0;
  const monthly = typed || example;
  const after = monthly * (1 - CASE_STUDY_REDUCTION);

  const ask = () => {
    suggestEnquiry({ message: `We spend about ${money(typed)} a month on cloud AI. Would an appliance make sense for us?` });
    document.getElementById("talk")?.scrollIntoView();
  };

  return (
    // The mask keeps the visitor's figures out of session recordings.
    <div data-clarity-mask="true" className="min-w-0 rounded-3xl bg-white p-6 sm:p-9">
      <label htmlFor="e31-spend" className="block text-lg font-semibold leading-snug">
        What you spend on cloud AI in a month
      </label>
      <p className="mt-1 text-base text-soft">APIs, tokens and GPU hours together.</p>
      <div className="mt-4 flex gap-3">
        <div role="group" aria-label="Currency" className="flex overflow-hidden rounded-xl border border-input">
          {(Object.keys(currencies) as Currency[]).map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCurrency(c)}
              aria-pressed={currency === c}
              aria-label={currencies[c].name}
              className={cn(
                "w-12 text-xl font-semibold transition-colors focus-visible:-outline-offset-4",
                currency === c ? "bg-neel text-white focus-visible:outline-genda" : "bg-white hover:bg-mist",
              )}
            >
              {currencies[c].symbol}
            </button>
          ))}
        </div>
        <input
          id="e31-spend"
          inputMode="decimal"
          autoComplete="off"
          value={raw}
          onChange={(e) => setRaw(e.target.value)}
          placeholder={example.toLocaleString(locale)}
          className="h-[52px] min-w-0 flex-1 rounded-xl border border-input bg-white px-4 text-xl text-ink placeholder:text-soft/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>

      <dl aria-live="polite" className="mt-7">
        {[
          [typed ? "Today, in a month" : "Today, in a month (example)", money(monthly)],
          ["With an appliance, in a month", money(after)],
        ].map(([label, value]) => (
          <div key={label} className="flex flex-wrap items-baseline justify-between gap-x-6 border-t border-rule py-3.5 text-lg">
            <dt className="text-soft">{label}</dt>
            <dd className="font-semibold tabular-nums">{value}</dd>
          </div>
        ))}
        <div className="border-y border-rule py-5">
          <dt className="text-lg text-soft">Possible saving in a year</dt>
          <dd className="text-[clamp(2rem,4.5vw,2.75rem)] font-semibold leading-tight tabular-nums [font-stretch:112%]">{money((monthly - after) * 12)}</dd>
        </div>
      </dl>

      <p className="mt-4 text-base leading-relaxed text-soft">
        This applies the 82.4% reduction from the case study. Your real number depends on your workloads and models, so please don&apos;t read it as a
        quote.
      </p>
      {typed > 0 && (
        <button type="button" onClick={ask} className="btn btn-neel mt-6 w-full">
          Ask Karan for a proper estimate
        </button>
      )}
    </div>
  );
}
