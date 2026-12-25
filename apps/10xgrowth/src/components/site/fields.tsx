"use client";

import type { Control, FieldPath, FieldValues } from "react-hook-form";
import { cn } from "@platform/ui";
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@platform/ui/components/form";
import { Input } from "@platform/ui/components/input";
import { Textarea } from "@platform/ui/components/textarea";

interface FieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
}

/** Size and look of every form field on the site. */
export const fieldClass =
  "h-[52px] w-full rounded-xl border border-input bg-white px-4 py-2 text-lg text-ink shadow-none focus-visible:ring-offset-0 md:text-lg";

const labelClass = "text-base font-semibold text-ink";

export function TextField<T extends FieldValues>({
  control,
  name,
  label,
  ...input
}: FieldProps<T> & Pick<React.ComponentProps<"input">, "type" | "autoComplete" | "inputMode" | "placeholder">) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className={labelClass}>{label}</FormLabel>
          <FormControl>
            <Input className={fieldClass} {...input} {...field} value={field.value ?? ""} />
          </FormControl>
          <FormMessage className="text-base" />
        </FormItem>
      )}
    />
  );
}

export function TextAreaField<T extends FieldValues>({ control, name, label }: FieldProps<T>) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className={labelClass}>{label}</FormLabel>
          <FormControl>
            <Textarea className={cn(fieldClass, "h-auto min-h-[132px] resize-y py-3 leading-relaxed")} {...field} value={field.value ?? ""} />
          </FormControl>
          <FormMessage className="text-base" />
        </FormItem>
      )}
    />
  );
}

export function SelectField<T extends FieldValues>({ control, name, label, options }: FieldProps<T> & { options: readonly string[] }) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className={labelClass}>{label}</FormLabel>
          <FormControl>
            <select className={cn(fieldClass, "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring", !field.value && "text-soft")} {...field} value={field.value ?? ""}>
              <option value="" disabled>
                Choose one
              </option>
              {options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </FormControl>
          <FormMessage className="text-base" />
        </FormItem>
      )}
    />
  );
}
