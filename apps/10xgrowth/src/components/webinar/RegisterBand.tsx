import { Heading, Page } from "@/components/site/ui";
import { SITE_URL } from "@/content/shared";
import { isUpcoming, sessionWhen, webinarForm, webinars, type Webinar, type WebinarSession } from "@/content/webinars";
import { WebinarForm } from "./WebinarForm";

const utc = (iso: string) => new Date(iso).toISOString().replace(/[-:]|\.\d{3}/g, "");

function calendarHref(w: Webinar, { title, date }: WebinarSession) {
  if (!date) return undefined;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `10xGrowth webinar: ${title}`,
    dates: `${utc(date.start)}/${utc(date.end)}`,
    details: `${w.title}. ${SITE_URL}${w.meta.path}`,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}

/** The registration form at the end of every webinar page. Link to it with #register. */
export function RegisterBand({ webinar }: { webinar?: Webinar }) {
  // The page's own presenter comes first.
  const open = webinars
    .map((w) => ({ ...w, sessions: w.sessions.filter(isUpcoming) }))
    .filter((w) => w.sessions.length > 0)
    .sort((a, b) => Number(b.slug === webinar?.slug) - Number(a.slug === webinar?.slug));
  if (open.length === 0) return null;
  const next = webinar?.sessions.filter(isUpcoming).find((s) => s.date);

  return (
    <section id="register" data-cta-zone="" aria-labelledby="register-heading" className="on-indigo bg-neel py-14 text-white md:py-20">
      <Page className="grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <Heading id="register-heading">{webinarForm.heading}</Heading>
          <p className="mt-5 max-w-[48ch] text-xl leading-relaxed text-neel-pale">{webinarForm.body}</p>
        </div>
        <div className="self-start rounded-3xl bg-white p-6 text-ink sm:p-9">
          <WebinarForm
            chosen={next?.title}
            choices={open.map((w) => ({
              name: w.name,
              sessions: w.sessions.map((s) => ({ title: s.title, when: sessionWhen(s), calendarHref: calendarHref(w, s) })),
            }))}
          />
        </div>
      </Page>
    </section>
  );
}
