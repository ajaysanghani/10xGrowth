'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, Mail, MessageCircle, Phone } from "lucide-react";
import {
  ORG_TYPES,
  discoveryMeetSchema,
  newsletterSchema,
  type DiscoveryMeetInput,
  type NewsletterInput,
} from "@/lib/forms";
import { useContact } from "@/hooks/use-contact";
import { useNewsletter } from "@/hooks/use-newsletter";
import { homeCta } from "@/content/home";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_HREF } from "@/content/shared";
import { Button } from "@platform/ui/components/button";
import { Input } from "@platform/ui/components/input";
import { Textarea } from "@platform/ui/components/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@platform/ui/components/form";

const fieldClass = "h-12 rounded-xl bg-white text-base px-4 border-border";

export function ContactSection() {
  const contactForm = useForm<DiscoveryMeetInput>({
    resolver: zodResolver(discoveryMeetSchema),
    defaultValues: { name: "", organisation: "", email: "", phone: "", message: "" },
  });

  const newsletterForm = useForm<NewsletterInput>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: "" },
  });

  const contactMutation = useContact();
  const newsletterMutation = useNewsletter();

  const onContactSubmit = (data: DiscoveryMeetInput) => {
    contactMutation.mutate({ ...data, subject: "Discovery Meet" }, { onSuccess: () => contactForm.reset() });
  };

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
          <Form {...contactForm}>
            <form onSubmit={contactForm.handleSubmit(onContactSubmit)} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <FormField
                  control={contactForm.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Name</FormLabel>
                      <FormControl>
                        <Input autoComplete="name" className={fieldClass} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={contactForm.control}
                  name="organisation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Organisation</FormLabel>
                      <FormControl>
                        <Input autoComplete="organization" className={fieldClass} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={contactForm.control}
                name="orgType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Type of organisation</FormLabel>
                    <FormControl>
                      <select
                        className={`${fieldClass} w-full border focus:outline-none focus:ring-2 focus:ring-[#1976d2]`}
                        {...field}
                        value={field.value ?? ""}
                      >
                        <option value="" disabled>
                          Choose one
                        </option>
                        {ORG_TYPES.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={contactForm.control}
                name="message"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>What do you want to grow?</FormLabel>
                    <FormControl>
                      <Textarea
                        className="min-h-[120px] resize-none rounded-xl bg-white p-4 text-base"
                        {...field}
                        value={field.value || ""}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <FormField
                  control={contactForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input type="email" autoComplete="email" className={fieldClass} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={contactForm.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Phone or WhatsApp (optional)</FormLabel>
                      <FormControl>
                        <Input type="tel" autoComplete="tel" className={fieldClass} {...field} value={field.value || ""} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <Button
                type="submit"
                disabled={contactMutation.isPending}
                className="h-14 w-full rounded-full bg-[#1976d2] text-lg font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-[#1976d2]/90"
              >
                {contactMutation.isPending ? (
                  "Sending..."
                ) : (
                  <span className="flex items-center gap-2">
                    {homeCta.primary.label} <ArrowRight size={20} aria-hidden="true" />
                  </span>
                )}
              </Button>
            </form>
          </Form>
        </div>
      </div>
    </section>
  );
}
