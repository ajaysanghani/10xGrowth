"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@platform/ui/components/form";
import { Sent } from "@/components/site/Sent";
import { SelectField, TextAreaField, TextField } from "@/components/site/fields";
import { ALL_WEBINARS, webinarForm } from "@/content/webinars";
import { useContact } from "@/hooks/use-contact";
import { useReturnFocus } from "@/hooks/use-return-focus";
import { WEBINAR_ATTENDEES, WEBINAR_CHANNELS, formatWebinar, webinarSchema, type WebinarInput } from "@/lib/forms";

export interface WebinarChoice {
  name: string;
  /** Name with the date, as shown in the list. */
  label: string;
  calendarHref: string;
}

/** One registration form for every webinar page; a page can choose its own webinar in advance. */
export function WebinarForm({ choices, chosen = "" }: { choices: WebinarChoice[]; chosen?: string }) {
  const initial = choices.find((c) => c.name === chosen)?.label ?? "";
  const form = useForm<WebinarInput>({
    resolver: zodResolver(webinarSchema),
    defaultValues: { webinar: initial, name: "", email: "", phone: "", organisation: "", city: "", attendee: "", channel: "", message: "" },
  });
  const mutation = useContact();
  const [booked, setBooked] = useState<WebinarChoice[]>([]);
  useReturnFocus(form, "webinar", mutation.isSuccess);

  const options = [...choices.map((c) => c.label), ...(choices.length > 1 ? [ALL_WEBINARS] : [])];

  const onSubmit = (data: WebinarInput) => {
    const one = choices.find((c) => c.label === data.webinar);
    mutation.mutate(formatWebinar({ ...data, webinar: one?.name ?? ALL_WEBINARS }), {
      onSuccess: () => {
        setBooked(one ? [one] : choices);
        form.reset();
      },
    });
  };

  if (mutation.isSuccess) {
    return (
      <Sent heading="You're registered. See you there." onAgain={() => mutation.reset()}>
        We&apos;ll email your joining link before the session. Keep the time free:
        {booked.map((w) => (
          <a key={w.name} href={w.calendarHref} target="_blank" rel="noopener noreferrer" className="link mt-3 block text-ink">
            Add {w.name} to Google Calendar
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        ))}
      </Sent>
    );
  }

  const { control } = form;
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <SelectField control={control} name="webinar" label="Which webinar?" options={options} />
        <div className="grid gap-5 md:grid-cols-2">
          <TextField control={control} name="name" label="Name" autoComplete="name" />
          <TextField control={control} name="email" label="Email" type="email" autoComplete="email" />
          <TextField control={control} name="phone" label="Phone or WhatsApp (optional)" type="tel" autoComplete="tel" />
          <TextField control={control} name="city" label="City" autoComplete="address-level2" />
        </div>
        <SelectField control={control} name="attendee" label="What describes you best?" options={WEBINAR_ATTENDEES} />
        <TextField control={control} name="organisation" label="Organisation (optional)" autoComplete="organization" />
        <TextAreaField control={control} name="message" label="What would you like the presenter to answer? (optional)" />
        <SelectField control={control} name="channel" label="How did you hear about this? (optional)" options={WEBINAR_CHANNELS} />
        <button type="submit" disabled={mutation.isPending} className="btn btn-genda w-full disabled:opacity-60">
          {mutation.isPending ? "Sending..." : webinarForm.button}
        </button>
        <p className="text-base text-soft">
          We use these details to run the webinar. See our{" "}
          <a href="/privacy" className="link">
            privacy policy
          </a>
          .
        </p>
      </form>
    </Form>
  );
}
