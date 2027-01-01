import { Heading, Page } from "@/components/site/ui";
import { SITE_URL } from "@/content/shared";
import { WEBINAR_TIME, isUpcoming, webinarForm, webinars, type Webinar } from "@/content/webinars";
import { WebinarForm } from "./WebinarForm";

const utc = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");

function calendarHref(w: Webinar) {
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `10xGrowth webinar: ${w.title}`,
    dates: `${utc(w.start)}/${utc(w.end)}`,
    details: `${SITE_URL}${w.meta.path}`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

/** The registration form at the end of every webinar page. Link to it with #register. */
export function RegisterBand({ chosen }: { chosen?: string }) {
  const open = webinars.filter(isUpcoming);
  if (open.length === 0) return null;

  return (
    <section id="register" data-cta-zone="" aria-labelledby="register-heading" className="on-indigo bg-neel py-14 text-white md:py-20">
      <Page className="grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Heading id="register-heading">{webinarForm.heading}</Heading>
          <p className="mt-5 max-w-[48ch] text-xl leading-relaxed text-neel-pale">{webinarForm.body}</p>
          <ul className="mt-9 space-y-6">
            {open.map((w) => (
              <li key={w.slug}>
                <p className="text-xl font-semibold leading-snug">{w.title}</p>
                <p className="mt-1 text-lg text-neel-pale">
                  {w.dateLabel}, {WEBINAR_TIME}
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="self-start rounded-3xl bg-white p-6 text-ink sm:p-9">
          <WebinarForm
            chosen={chosen}
            choices={open.map((w) => ({ name: w.name, label: `${w.name}, ${w.dateLabel}`, calendarHref: calendarHref(w) }))}
          />
        </div>
      </Page>
    </section>
  );
}
