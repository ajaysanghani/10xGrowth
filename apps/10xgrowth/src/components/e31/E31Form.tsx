"use client";

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@platform/ui/components/form";
import { Sent } from "@/components/site/Sent";
import { TextAreaField, TextField } from "@/components/site/fields";
import { useContact } from "@/hooks/use-contact";
import { useReturnFocus } from "@/hooks/use-return-focus";
import { onSuggestedEnquiry } from "@/lib/enquiry";
import { applianceSchema, type ApplianceInput } from "@/lib/forms";

export function E31Form() {
  const form = useForm<ApplianceInput>({
    resolver: zodResolver(applianceSchema),
    defaultValues: { name: "", organisation: "", role: "", email: "", phone: "", message: "" },
  });
  const mutation = useContact();
  useReturnFocus(form, "name", mutation.isSuccess);
  const { control } = form;

  // The estimator above adds its figure to whatever is already written.
  useEffect(
    () =>
      onSuggestedEnquiry(({ message }) => {
        const current = form.getValues("message");
        if (!current?.includes(message)) form.setValue("message", [current, message].filter(Boolean).join("\n\n"));
      }),
    [form],
  );

  const onSubmit = ({ role, message, ...data }: ApplianceInput) =>
    mutation.mutate(
      {
        ...data,
        subject: "E31 Czar Secure AI Appliance Enquiry",
        message: [role && `Role: ${role}`, message].filter(Boolean).join("\n\n") || "(no message)",
      },
      { onSuccess: () => form.reset() },
    );

  if (mutation.isSuccess) {
    return (
      <Sent heading="Thank you, that's with Karan now." onAgain={() => mutation.reset()}>
        He&apos;ll reach out personally. In the meantime, feel free to message him on WhatsApp.
      </Sent>
    );
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="grid gap-5 md:grid-cols-2">
          <TextField control={control} name="name" label="Name" autoComplete="name" />
          <TextField control={control} name="role" label="Your role (optional)" autoComplete="organization-title" />
        </div>
        <TextField control={control} name="organisation" label="Organisation" autoComplete="organization" />
        <div className="grid gap-5 md:grid-cols-2">
          <TextField control={control} name="email" label="Work email" type="email" autoComplete="email" />
          <TextField control={control} name="phone" label="Phone or WhatsApp" type="tel" autoComplete="tel" />
        </div>
        <TextAreaField control={control} name="message" label="A use case, a question or your current AI spend (optional)" />
        <button type="submit" disabled={mutation.isPending} className="btn btn-genda w-full disabled:opacity-60">
          {mutation.isPending ? "Sending..." : "Send to Karan"}
        </button>
        <p className="text-base text-soft">We&apos;ll only use your details to reply to you.</p>
      </form>
    </Form>
  );
}
