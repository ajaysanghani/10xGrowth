"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@platform/ui/components/form";
import { Sent } from "@/components/site/Sent";
import { CheckboxGroupField, SelectField, TextAreaField, TextField } from "@/components/site/fields";
import { SEVERAL_WEBINARS, webinarForm } from "@/content/webinars";
import { useContact } from "@/hooks/use-contact";
import { useReturnFocus } from "@/hooks/use-return-focus";
import { ANNUAL_REVENUES, TEAM_SIZES, WEBINAR_CHANNELS, WEBINAR_ROLES, formatWebinar, webinarSchema, type WebinarInput } from "@/lib/forms";

export interface SessionChoice {
  title: string;
  when: string;
  /** Only for sessions with a date. */
  calendarHref?: string;
}

export interface WebinarChoice {
  name: string;
  sessions: SessionChoice[];
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="space-y-5 border-t border-rule pt-6">
      <h3 className="text-2xl leading-snug">{title}</h3>
      {children}
    </div>
  );
}

/** One registration form for every webinar page; a page can tick a session in advance. */
export function WebinarForm({ choices, chosen }: { choices: WebinarChoice[]; chosen?: string }) {
  const form = useForm<WebinarInput>({
    resolver: zodResolver(webinarSchema),
    defaultValues: {
      sessions: chosen ? [chosen] : [],
      name: "", email: "", phone: "", city: "", role: "",
      organisation: "", revenue: "", teamSize: "",
      businessGoal: "", careerGoal: "", message: "", channel: "",
    },
  });
  const mutation = useContact();
  const [booked, setBooked] = useState<SessionChoice[]>([]);
  useReturnFocus(form, "name", mutation.isSuccess);

  const onSubmit = (data: WebinarInput) => {
    const picked = choices
      .map((c) => ({ ...c, sessions: c.sessions.filter((s) => data.sessions.includes(s.title)) }))
      .filter((c) => c.sessions.length > 0);
    const sessions = picked.flatMap((c) => c.sessions);
    const details = { ...data, sessions: sessions.map((s) => `${s.title} (${s.when})`) };
    mutation.mutate(formatWebinar(details, picked.length === 1 ? picked[0].name : SEVERAL_WEBINARS), {
      onSuccess: () => {
        setBooked(sessions);
        form.reset();
      },
    });
  };

  if (mutation.isSuccess) {
    const dated = booked.filter((s) => s.calendarHref);
    return (
      <Sent heading="You're registered. Thank you." onAgain={() => mutation.reset()}>
        {dated.length > 0 && "We'll email your joining link before the session. "}
        {dated.length < booked.length && "Where a date is still to come, we'll email you when it is fixed."}
        {dated.map((s) => (
          <a key={s.title} href={s.calendarHref} target="_blank" rel="noopener noreferrer" className="link mt-3 block text-ink">
            Add “{s.title}” to Google Calendar
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </Sent>
    );
  }

  const { control } = form;
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8" noValidate>
        <CheckboxGroupField
          control={control}
          name="sessions"
          label="Which sessions would you like to join?"
          groups={choices.map((c) => ({ name: c.name, options: c.sessions.map((s) => ({ value: s.title, note: s.when })) }))}
        />
        <Part title="About you">
          <div className="grid gap-5 md:grid-cols-2">
            <TextField control={control} name="name" label="Name" autoComplete="name" />
            <TextField control={control} name="email" label="Work email" type="email" autoComplete="email" />
            <TextField control={control} name="phone" label="Phone or WhatsApp (optional)" type="tel" autoComplete="tel" />
            <TextField control={control} name="city" label="City" autoComplete="address-level2" />
          </div>
          <SelectField control={control} name="role" label="Your role" options={WEBINAR_ROLES} />
        </Part>
        <Part title="Your organisation">
          <TextField control={control} name="organisation" label="Organisation" autoComplete="organization" />
          <div className="grid gap-5 md:grid-cols-2">
            <SelectField control={control} name="revenue" label="Annual revenue" options={ANNUAL_REVENUES} />
            <SelectField control={control} name="teamSize" label="Number of employees" options={TEAM_SIZES} />
          </div>
        </Part>
        <Part title="Where you're headed">
          <TextAreaField control={control} name="businessGoal" label="What do you want your business to achieve in the next two to three years?" />
          <TextAreaField control={control} name="careerGoal" label="What is the next goal in your own career? (optional)" />
          <TextAreaField control={control} name="message" label="What would you like the presenter to answer? (optional)" />
          <SelectField control={control} name="channel" label="How did you hear about this? (optional)" options={WEBINAR_CHANNELS} />
        </Part>
        <div>
          <button type="submit" disabled={mutation.isPending} className="btn btn-genda w-full disabled:opacity-60">
            {mutation.isPending ? "Sending..." : webinarForm.button}
          </button>
          <p className="mt-4 text-base text-soft">
            We use these details to plan and run the webinars. See our{" "}
            <a href="/privacy" className="link">
              privacy policy
            </a>
            .
          </p>
        </div>
      </form>
    </Form>
  );
}
