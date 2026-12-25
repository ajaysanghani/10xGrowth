"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Check, Copy, MessageCircle } from "lucide-react";
import { cn } from "@platform/ui";
import { StrandMark } from "@/components/brand/Kolam";
import { FitPairs } from "@/components/site/FitPairs";
import { DotList } from "@/components/site/Lists";
import { SiteLink } from "@/components/site/SiteLink";
import { gapPlans, planGoals, planMonths, planOrgs, planTool } from "@/content/first-90-days";
import { gaps, type GapId } from "@/content/home";
import { SITE_URL } from "@/content/shared";
import { suggestEnquiry } from "@/lib/enquiry";

type OrgId = (typeof planOrgs)[number]["id"];
type GoalId = (typeof planGoals)[number]["id"];

interface Answers {
  gaps: GapId[];
  org?: OrgId;
  goal?: GoalId;
}

/** Shown until the visitor changes something, so the page never opens empty. */
const EXAMPLE: Answers = { gaps: ["leads", "crm"], org: "sme", goal: "sales" };

function fromLink(search: string): Answers | undefined {
  const params = new URLSearchParams(search);
  const asked = (params.get("gaps") ?? "").split(",");
  const known = gaps.filter((g) => asked.includes(g.id)).map((g) => g.id);
  if (known.length === 0) return undefined;
  return {
    gaps: known.slice(0, planTool.most),
    org: planOrgs.find((o) => o.id === params.get("org"))?.id,
    goal: planGoals.find((g) => g.id === params.get("goal"))?.id,
  };
}

/** The answers as part of an address, so a plan can be sent to a colleague. */
function toLink({ gaps: ids, org, goal }: Answers) {
  const parts = [ids.length && `gaps=${ids.join(",")}`, org && `org=${org}`, goal && `goal=${goal}`].filter(Boolean);
  return parts.length ? `?${parts.join("&")}` : "";
}

/** The whole plan as plain text, to paste into a message or a document. */
function toText(answers: Answers, link: string) {
  const chosen = gaps.filter((g) => answers.gaps.includes(g.id));
  const org = planOrgs.find((o) => o.id === answers.org);
  const goal = planGoals.find((g) => g.id === answers.goal);
  return [
    `First 90 days${org ? `, for ${org.a}` : ""}`,
    `Short of: ${chosen.map((g) => g.say).join(", ")}`,
    goal && `Hoping for: ${goal.name.toLowerCase()}`,
    ...planMonths.map((month, i) =>
      [`\n${month.days}: ${month.title}`, ...chosen.map((g) => `${g.word}\n- Your team: ${gapPlans[g.id].months[i][0]}\n- 10xGrowth: ${gapPlans[g.id].months[i][1]}`)].join("\n"),
    ),
    `\nHow you'd know it's working\n${chosen.map((g) => `- ${gapPlans[g.id].sign}`).join("\n")}${goal ? `\n- On day 90, look at: ${goal.check}` : ""}`,
    `\n${link}`,
  ]
    .filter(Boolean)
    .join("\n");
}

const option =
  "flex min-h-[46px] cursor-pointer select-none items-center gap-2.5 rounded-full border-2 border-rule bg-white px-4 py-1.5 text-lg leading-tight transition-colors duration-200 hover:border-ink peer-checked:border-neel peer-checked:bg-neel peer-checked:font-semibold peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-[3px] peer-focus-visible:outline-neel";

function Question({ heading, hint, children }: { heading: string; hint?: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="text-xl font-semibold leading-snug">{heading}</legend>
      {hint && (
        <p className="mt-1 text-base text-soft" aria-live="polite">
          {hint}
        </p>
      )}
      <div className="mt-3.5 flex flex-wrap gap-2.5">{children}</div>
    </fieldset>
  );
}

export function Planner() {
  const [answers, setAnswers] = useState<Answers>(EXAMPLE);
  const [touched, setTouched] = useState(false);
  const [copied, setCopied] = useState<"yes" | "no">();

  // A link can carry the answers, from the gap finder or from a colleague.
  useEffect(() => {
    const given = fromLink(window.location.search);
    if (!given) return;
    setAnswers(given);
    setTouched(true);
  }, []);

  const chosen = gaps.filter((g) => answers.gaps.includes(g.id));
  const org = planOrgs.find((o) => o.id === answers.org);
  const goal = planGoals.find((g) => g.id === answers.goal);
  const full = answers.gaps.length >= planTool.most;

  const query = toLink(answers);
  const text = useMemo(() => toText(answers, `${SITE_URL}/first-90-days${query}`), [answers, query]);

  // Keeps the address and the form below in step with the answers.
  useEffect(() => {
    if (!touched) return;
    window.history.replaceState(window.history.state, "", `${window.location.pathname}${query}`);
    if (answers.gaps.length === 0) return;
    const orgType = planOrgs.find((o) => o.id === answers.org)?.name;
    suggestEnquiry({ message: `We made a 90-day plan on your site.\n${text.split("\n").slice(1, answers.goal ? 3 : 2).join("\n")}\nThe plan: ${SITE_URL}/first-90-days${query}`, orgType });
  }, [touched, answers, query, text]);

  const change = (next: Partial<Answers>) => {
    setTouched(true);
    setCopied(undefined);
    setAnswers((now) => ({ ...now, ...next }));
  };

  const toggleGap = (id: GapId) =>
    change({ gaps: answers.gaps.includes(id) ? answers.gaps.filter((g) => g !== id) : [...answers.gaps, id] });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied("yes");
    } catch {
      setCopied("no");
    }
  };

  return (
    <div className="grid items-start gap-x-12 gap-y-12 xl:grid-cols-[23rem_1fr]">
      <form className="grid gap-9 md:grid-cols-2 xl:top-28 xl:grid-cols-1 xl:[@media(min-height:800px)]:sticky" onSubmit={(e) => e.preventDefault()}>
        <div className="md:col-span-2 xl:col-span-1">
          <Question heading={planTool.gapsHeading} hint={full ? "That's three. Unpick one to choose another." : planTool.gapsHint}>
            {gaps.map((gap) => {
              const on = answers.gaps.includes(gap.id);
              return (
                <label key={gap.id} className={cn(!on && full && "opacity-45")}>
                  <input type="checkbox" className="peer sr-only" checked={on} disabled={!on && full} onChange={() => toggleGap(gap.id)} />
                  <span className={cn(option, on && "on-indigo", !on && full && "cursor-not-allowed hover:border-rule")}>
                    <StrandMark strand={gap.strand} className="h-5 w-5" />
                    {gap.word}
                  </span>
                </label>
              );
            })}
          </Question>
        </div>
        <Question heading={planTool.orgHeading}>
          {planOrgs.map((o) => (
            <label key={o.id}>
              <input type="radio" name="org" className="peer sr-only" checked={answers.org === o.id} onChange={() => change({ org: o.id })} />
              <span className={option}>{o.name}</span>
            </label>
          ))}
        </Question>
        <Question heading={planTool.goalHeading}>
          {planGoals.map((g) => (
            <label key={g.id}>
              <input type="radio" name="goal" className="peer sr-only" checked={answers.goal === g.id} onChange={() => change({ goal: g.id })} />
              <span className={option}>{g.name}</span>
            </label>
          ))}
        </Question>
      </form>

      <section aria-labelledby="plan-heading" className="min-w-0 rounded-3xl bg-white p-6 sm:p-9 lg:p-11">
        {chosen.length === 0 ? (
          <h2 id="plan-heading" className="text-2xl leading-snug" role="status">
            {planTool.empty}
          </h2>
        ) : (
          <>
            {!touched && <p className="mb-3 text-base text-soft">This is an example. Change any answer and the plan follows.</p>}
            <h2 id="plan-heading" className="text-[clamp(1.7rem,3vw,2.3rem)] leading-tight">
              {org ? `90 days for ${org.a}` : "Your 90 days"}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
              {chosen.map((gap) => (
                <li key={gap.id} className="flex items-center gap-2 text-lg font-semibold">
                  <StrandMark strand={gap.strand} className="h-6 w-6" />
                  {gap.word}
                </li>
              ))}
            </ul>
            {org && <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-soft">{org.tip}</p>}

            <ol className="draws mt-9 space-y-11 [--draw-gap:0s]">
              {planMonths.map((month, i) => (
                <li key={month.days}>
                  <span aria-hidden="true" className="step-rule block h-[3px] bg-ink" style={{ "--i": i } as CSSProperties} />
                  <h3 className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 text-2xl leading-snug">
                    {month.title}
                    <span className="text-lg font-medium text-soft [font-stretch:100%]">{month.days}</span>
                  </h3>
                  <FitPairs
                    className="mt-5"
                    heads={["Your team", "10xGrowth"]}
                    showHeads={i === 0}
                    labelAs="h4"
                    pairs={chosen.map((gap) => ({
                      bring: gapPlans[gap.id].months[i][0],
                      add: gapPlans[gap.id].months[i][1],
                      strand: gap.strand,
                      label: chosen.length > 1 ? gap.word : undefined,
                    }))}
                  />
                </li>
              ))}
            </ol>

            <div className="mt-12 grid gap-x-12 gap-y-9 border-t-[3px] border-ink pt-7 md:grid-cols-2">
              <div>
                <h3 className="text-xl">How you&apos;d know it&apos;s working</h3>
                <DotList items={chosen.map((gap) => gapPlans[gap.id].sign)} className="mt-4 space-y-2.5" />
                {goal && (
                  <p className="mt-5 text-lg leading-relaxed">
                    <span className="block font-semibold">On day 90, look at</span>
                    <span className="text-soft">{goal.check}</span>
                  </p>
                )}
              </div>
              <div>
                <h3 className="text-xl">Who would join your team</h3>
                <dl className="mt-4 space-y-2.5 text-lg leading-snug">
                  {chosen.map((gap) => (
                    <div key={gap.id}>
                      <dt className="text-soft">{gap.word}</dt>
                      <dd className="font-semibold">{gapPlans[gap.id].who}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            <div data-cta-zone="" className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <SiteLink href="#contact" className="btn btn-genda">
                Talk it through with us
              </SiteLink>
              <button type="button" onClick={copy} className="btn btn-outline">
                {copied === "yes" ? <Check size={20} aria-hidden="true" /> : <Copy size={20} aria-hidden="true" />}
                {copied === "yes" ? "Copied" : "Copy the plan"}
              </button>
              <a href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-2 py-2.5 sm:ml-3">
                <MessageCircle size={20} aria-hidden="true" />
                Send it to a colleague on WhatsApp
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              <span role="status" className="sr-only">
                {copied === "yes" ? "The plan is copied." : ""}
              </span>
            </div>
            {copied === "no" && <p className="mt-3 text-base">Your browser didn&apos;t allow copying. Send it on WhatsApp, or share this page&apos;s address: it carries your answers.</p>}
            <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-soft">{planTool.note}</p>
          </>
        )}
      </section>
    </div>
  );
}
