'use client';

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight } from "lucide-react";
import { ORG_TYPES, discoveryMeetSchema, type DiscoveryMeetInput, type OrgType } from "@/lib/forms";
import { useContact } from "@/hooks/use-contact";
import { DISCOVERY_MEET_LABEL } from "@/content/shared";
import { Button } from "@platform/ui/components/button";
import { Input } from "@platform/ui/components/input";
import { Textarea } from "@platform/ui/components/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@platform/ui/components/form";

export const fieldClass = "h-12 rounded-xl bg-white text-base px-4 border-border";

/** Enquiry form shared by the home page and the partner pages. Saved to Notion with `subject` as its Type. */
export function DiscoveryMeetForm({
  subject = "Discovery Meet",
  question = "What do you want to grow?",
  buttonLabel = DISCOVERY_MEET_LABEL,
  orgTypes = ORG_TYPES,
}: {
  subject?: string;
  question?: string;
  buttonLabel?: string;
  orgTypes?: readonly OrgType[];
}) {
  const form = useForm<DiscoveryMeetInput>({
    resolver: zodResolver(discoveryMeetSchema),
    defaultValues: { name: "", organisation: "", email: "", phone: "", message: "" },
  });
  const mutation = useContact();

  const onSubmit = (data: DiscoveryMeetInput) => {
    mutation.mutate({ ...data, subject }, { onSuccess: () => form.reset() });
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5" noValidate>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <FormField
            control={form.control}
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
            control={form.control}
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
          control={form.control}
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
                  {orgTypes.map((t) => (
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
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{question}</FormLabel>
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
            control={form.control}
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
            control={form.control}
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
          disabled={mutation.isPending}
          className="h-14 w-full rounded-full bg-[#1976d2] text-lg font-semibold text-white shadow-lg shadow-blue-500/20 hover:bg-[#1976d2]/90"
        >
          {mutation.isPending ? (
            "Sending..."
          ) : (
            <span className="flex items-center gap-2">
              {buttonLabel} <ArrowRight size={20} aria-hidden="true" />
            </span>
          )}
        </Button>
      </form>
    </Form>
  );
}
