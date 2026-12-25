"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@platform/ui/components/form";
import { Input } from "@platform/ui/components/input";
import { Together } from "@/components/brand/Together";
import { fieldClass } from "@/components/site/fields";
import { Heading, Page } from "@/components/site/ui";
import { homeCta } from "@/content/home";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from "@/content/shared";
import { useNewsletter } from "@/hooks/use-newsletter";
import { newsletterSchema, type NewsletterInput } from "@/lib/forms";
import { DiscoveryMeetForm } from "./DiscoveryMeetForm";

function NewsletterForm() {
  const form = useForm<NewsletterInput>({ resolver: zodResolver(newsletterSchema), defaultValues: { email: "" } });
  const mutation = useNewsletter();

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit((data) => mutation.mutate(data, { onSuccess: () => form.reset() }))}
        className="mt-3 flex max-w-md flex-col gap-3 sm:flex-row"
        noValidate
      >
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem className="flex-1 space-y-1">
              <FormLabel className="sr-only">Email for monthly notes</FormLabel>
              <FormControl>
                <Input type="email" autoComplete="email" placeholder="Your email" className={fieldClass} {...field} />
              </FormControl>
              <FormMessage className="text-base text-genda" />
            </FormItem>
          )}
        />
        <button type="submit" disabled={mutation.isPending} className="btn btn-outline disabled:opacity-60">
          {mutation.isPending ? "Subscribing..." : "Subscribe"}
        </button>
      </form>
    </Form>
  );
}

const contactLink = "inline-flex min-h-[44px] items-center gap-3 text-lg underline-offset-4 hover:underline";

/** `qr` comes from the page, which draws it on the server. */
export function ContactSection({ qr }: { qr: React.ReactNode }) {
  return (
    <section id="contact" data-cta-zone="" aria-labelledby="contact-heading" className="on-indigo bg-neel py-14 text-white md:py-20">
      {/* On phones the form follows the heading directly; the other ways to reach us come after it. */}
      <Page className="grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.1fr] lg:grid-rows-[auto_1fr]">
        <div>
          <Heading id="contact-heading">{homeCta.heading}</Heading>
          <p className="mt-5 max-w-[48ch] text-xl leading-relaxed text-neel-pale">{homeCta.body}</p>
        </div>

        <div className="self-start rounded-3xl bg-white p-6 text-ink sm:p-9 lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <h3 className="mb-6 text-[1.75rem] leading-tight">{homeCta.primary.label}</h3>
          <DiscoveryMeetForm />
        </div>

        <div>
          <Together className="max-w-[32rem] text-neel-pale" />
          <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-6">
            <ul>
              {homeCta.secondary && (
                <li>
                  <a href={homeCta.secondary.href} target="_blank" rel="noopener noreferrer" className={contactLink}>
                    <MessageCircle size={20} aria-hidden="true" /> {homeCta.secondary.label}
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </li>
              )}
              <li>
                <a href={`mailto:${homeCta.email}`} className={contactLink}>
                  <Mail size={20} aria-hidden="true" /> {homeCta.email}
                </a>
              </li>
              <li>
                <a href={CONTACT_PHONE_HREF} className={contactLink}>
                  <Phone size={20} aria-hidden="true" /> {CONTACT_PHONE_DISPLAY}
                </a>
              </li>
            </ul>
            {qr}
          </div>

          <div className="mt-9 border-t border-white/20 pt-7">
            <p className="text-lg text-neel-pale">{homeCta.newsletterLine}</p>
            <NewsletterForm />
          </div>
        </div>
      </Page>
    </section>
  );
}
