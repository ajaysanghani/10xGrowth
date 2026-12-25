'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { newsletterSchema, type NewsletterInput } from "@/lib/forms";
import { useNewsletter } from "@/hooks/use-newsletter";
import { homeCta } from "@/content/home";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from "@/content/shared";
import { Button } from "@platform/ui/components/button";
import { Input } from "@platform/ui/components/input";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@platform/ui/components/form";
import { DiscoveryMeetForm, fieldClass } from "./DiscoveryMeetForm";

export function ContactSection() {
  const newsletterForm = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  const newsletterMutation = useNewsletter();

  const onNewsletterSubmit = (data: NewsletterInput) => {
    newsletterMutation.mutate(data, { onSuccess: () => newsletterForm.reset() });
  };

  return (
    <section
      id="contact"
      data-cta-zone=""
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 bg-[#0A1628] py-16 text-white md:py-24"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        <div>
          <h2 id="contact-heading" className="font-display text-3xl font-bold md:text-[36px]">
            {homeCta.heading}
          </h2>
          <p className="mt-4 max-w-[60ch] text-lg text-white/80">{homeCta.body}</p>

          {homeCta.secondary && (
            <a
              href={homeCta.secondary.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-white/40 px-7 py-3 font-semibold text-white hover:bg-white/10 sm:w-auto"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {homeCta.secondary.label}
            </a>
          )}

          <ul className="mt-8 space-y-1 text-white/80">
            <li>
              <a href={`mailto:${homeCta.email}`} className="inline-flex min-h-[44px] items-center gap-2 hover:text-white">
                <Mail size={18} aria-hidden="true" /> {homeCta.email}
              </a>
            </li>
            <li>
              <a href={CONTACT_PHONE_HREF} className="inline-flex min-h-[44px] items-center gap-2 hover:text-white">
                <Phone size={18} aria-hidden="true" /> {CONTACT_PHONE_DISPLAY}
              </a>
            </li>
          </ul>

          <div className="mt-10 rounded-2xl border border-white/15 bg-white/5 p-6">
            <p id="newsletter-label" className="mb-4 text-base text-white/80">
              {homeCta.newsletterLine}
            </p>
            <Form {...newsletterForm}>
              <form
                onSubmit={newsletterForm.handleSubmit(onNewsletterSubmit)}
                className="flex flex-col gap-2 sm:flex-row"
                aria-labelledby="newsletter-label"
              >
                <FormField
                  control={newsletterForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel className="sr-only">Email for monthly notes</FormLabel>
                      <FormControl>
                        <Input type="email" placeholder="Your email" className={`${fieldClass} text-foreground`} {...field} />
                      </FormControl>
                      <FormMessage className="text-red-300" />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  disabled={newsletterMutation.isPending}
                  className="h-12 rounded-xl bg-white px-6 font-semibold text-[#0A1628] hover:bg-slate-100"
                >
                  {newsletterMutation.isPending ? "Subscribing..." : "Subscribe"}
                </Button>
              </form>
            </Form>
          </div>
        </div>

        <div className="rounded-3xl bg-white p-6 text-foreground shadow-2xl md:p-10">
          <h3 className="mb-6 font-display text-2xl font-bold">{homeCta.primary.label}</h3>
          <DiscoveryMeetForm />
        </div>
      </div>
    </section>
  );
}
