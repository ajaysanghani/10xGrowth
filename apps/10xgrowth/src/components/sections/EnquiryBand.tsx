import { Heading, Page } from "@/components/site/ui";
import { DISCOVERY_MEET_LABEL } from "@/content/shared";
import { DiscoveryMeetForm } from "./DiscoveryMeetForm";

/** The enquiry form at the end of a page that has its own subject and question. Link to it with #contact. */
export function EnquiryBand({
  heading,
  body,
  subject,
  question,
  children,
}: {
  heading: string;
  body: string;
  /** Notion "Type" of the enquiry. */
  subject: string;
  question: string;
  /** Goes under the text, for example another way to get in touch. */
  children?: React.ReactNode;
}) {
  return (
    <section id="contact" data-cta-zone="" aria-labelledby="contact-heading" className="on-indigo bg-neel py-14 text-white md:py-20">
      <Page className="grid gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <Heading id="contact-heading">{heading}</Heading>
          <p className="mt-5 max-w-[48ch] text-xl leading-relaxed text-neel-pale">{body}</p>
          {children}
        </div>
        <div className="self-start rounded-3xl bg-white p-6 text-ink sm:p-9">
          <h3 className="mb-6 text-[1.75rem] leading-tight">{DISCOVERY_MEET_LABEL}</h3>
          <DiscoveryMeetForm subject={subject} question={question} />
        </div>
      </Page>
    </section>
  );
}
