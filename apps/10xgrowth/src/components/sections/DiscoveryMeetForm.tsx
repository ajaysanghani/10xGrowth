"use client";

import { useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@platform/ui/components/form";
import { Sent } from "@/components/site/Sent";
import { SelectField, TextAreaField, TextField } from "@/components/site/fields";
import { DISCOVERY_MEET_LABEL } from "@/content/shared";
import { useContact } from "@/hooks/use-contact";
import { useReturnFocus } from "@/hooks/use-return-focus";
import { onSuggestedEnquiry, type Suggestion } from "@/lib/enquiry";
import { ORG_TYPES, discoveryMeetSchema, type DiscoveryMeetInput } from "@/lib/forms";

/** Enquiry form shared by the home page and the partner pages. Saved to Notion with `subject` as its Type. */
export function DiscoveryMeetForm({
  subject = "Discovery Meet",
  question = "What do you want to grow?",
  buttonLabel = DISCOVERY_MEET_LABEL,
}: {
  subject?: string;
  question?: string;
  buttonLabel?: string;
}) {
  const form = useForm<DiscoveryMeetInput>({
    resolver: zodResolver(discoveryMeetSchema),
    defaultValues: { name: "", organisation: "", email: "", phone: "", message: "" },
  });
  const mutation = useContact();
  useReturnFocus(form, "name", mutation.isSuccess);
  const suggested = useRef<Suggestion>({ message: "" });

  // The gap finder and the planner can start the form off. They never overwrite what the visitor wrote or chose.
  useEffect(
    () =>
      onSuggestedEnquiry((next) => {
        const { message, orgType } = form.getValues();
        const last = suggested.current;
        suggested.current = next;
        if (!message || message === last.message) form.setValue("message", next.message);

        const known = ORG_TYPES.find((type) => type === next.orgType);
        if (known && (!orgType || orgType === last.orgType)) form.setValue("orgType", known);
      }),
    [form],
  );

  const onSubmit = (data: DiscoveryMeetInput) => {
    mutation.mutate({ ...data, subject }, { onSuccess: () => form.reset() });
  };

  if (mutation.isSuccess) {
    return (
      <Sent heading="Thank you. Your note has reached us." onAgain={() => mutation.reset()}>
        We&apos;ll write back by email to find a time for your Discovery Meet. If it&apos;s urgent, message us on WhatsApp.
      </Sent>
    );
  }

  const { control } = form;
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="grid gap-5 md:grid-cols-2">
          <TextField control={control} name="name" label="Name" autoComplete="name" />
          <TextField control={control} name="organisation" label="Organisation" autoComplete="organization" />
        </div>
        <SelectField control={control} name="orgType" label="Type of organisation" options={ORG_TYPES} />
        <TextAreaField control={control} name="message" label={question} />
        <div className="grid gap-5 md:grid-cols-2">
          <TextField control={control} name="email" label="Email" type="email" autoComplete="email" />
          <TextField control={control} name="phone" label="Phone or WhatsApp (optional)" type="tel" autoComplete="tel" />
        </div>
        <button type="submit" disabled={mutation.isPending} className="btn btn-genda w-full disabled:opacity-60">
          {mutation.isPending ? "Sending..." : buttonLabel}
        </button>
      </form>
    </Form>
  );
}
