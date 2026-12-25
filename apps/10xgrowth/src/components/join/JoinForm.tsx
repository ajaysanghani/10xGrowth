"use client";

import { Suspense, useCallback, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form } from "@platform/ui/components/form";
import { Sent } from "@/components/site/Sent";
import { SelectField, TextAreaField, TextField } from "@/components/site/fields";
import { joinForm, joinRoles } from "@/content/join";
import { useContact } from "@/hooks/use-contact";
import { useReturnFocus } from "@/hooks/use-return-focus";
import { formatJoin, joinSchema, type JoinInput } from "@/lib/forms";

const roleNames = joinRoles.map((r) => r.name);

/** Links such as /join?role=specialist#apply choose the role in the form. */
function RoleFromLink({ onRole }: { onRole: (name: string) => void }) {
  const slug = useSearchParams().get("role");
  useEffect(() => {
    const role = joinRoles.find((r) => r.slug === slug);
    if (role) onRole(role.name);
  }, [slug, onRole]);
  return null;
}

export function JoinForm() {
  const form = useForm<JoinInput>({
    resolver: zodResolver(joinSchema),
    defaultValues: { role: "", name: "", email: "", phone: "", city: "", link: "", message: "" },
  });
  const mutation = useContact();
  useReturnFocus(form, "role", mutation.isSuccess);
  const { control, setValue } = form;
  const chosen = joinRoles.find((r) => r.name === form.watch("role"));

  const chooseRole = useCallback((name: string) => setValue("role", name), [setValue]);

  const onSubmit = (data: JoinInput) => mutation.mutate(formatJoin(data), { onSuccess: () => form.reset() });

  if (mutation.isSuccess) {
    return (
      <Sent heading="Thank you. Your note has reached us." onAgain={() => mutation.reset()}>
        We&apos;ll read it and write back by email. If you&apos;d rather talk, message us on WhatsApp.
      </Sent>
    );
  }

  return (
    <Form {...form}>
      <Suspense>
        <RoleFromLink onRole={chooseRole} />
      </Suspense>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <SelectField control={control} name="role" label="I'd like to join as a" options={roleNames} />
        <div className="grid gap-5 md:grid-cols-2">
          <TextField control={control} name="name" label="Name" autoComplete="name" />
          <TextField control={control} name="city" label="City and country" autoComplete="address-level2" />
        </div>
        <TextAreaField control={control} name="message" label={chosen?.question ?? "What do you do, and what are you proud of?"} />
        <TextField control={control} name="link" label="A link to your work, LinkedIn or website (optional)" type="url" inputMode="url" autoComplete="url" />
        <div className="grid gap-5 md:grid-cols-2">
          <TextField control={control} name="email" label="Email" type="email" autoComplete="email" />
          <TextField control={control} name="phone" label="Phone or WhatsApp (optional)" type="tel" autoComplete="tel" />
        </div>
        <button type="submit" disabled={mutation.isPending} className="btn btn-neel w-full disabled:opacity-60">
          {mutation.isPending ? "Sending..." : joinForm.button}
        </button>
      </form>
    </Form>
  );
}
