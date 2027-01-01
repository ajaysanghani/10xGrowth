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

export interface ChoiceGroup {
  name: string;
  options: { value: string; note?: string }[];
}

/** Several choices from grouped lists. The field holds an array of the chosen values. */
export function CheckboxGroupField<T extends FieldValues>({ control, name, label, groups }: FieldProps<T> & { groups: ChoiceGroup[] }) {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const chosen: string[] = field.value ?? [];
        const toggle = (value: string) => field.onChange(chosen.includes(value) ? chosen.filter((v) => v !== value) : [...chosen, value]);
        return (
          <FormItem>
            <fieldset>
              <legend className={cn(labelClass, fieldState.error && "text-destructive")}>{label}</legend>
              {groups.map((group, g) => (
                <div key={group.name} role="group" aria-label={group.name} className="mt-4">
                  <p className="text-base text-soft">{group.name}</p>
                  {group.options.map((option, i) => (
                    <label key={option.value} className="flex cursor-pointer gap-3.5 border-b border-rule py-3">
                      <input
                        ref={g === 0 && i === 0 ? field.ref : undefined}
                        type="checkbox"
                        name={field.name}
                        value={option.value}
                        checked={chosen.includes(option.value)}
                        onChange={() => toggle(option.value)}
                        onBlur={field.onBlur}
                        className="mt-1 h-5 w-5 flex-shrink-0 accent-neel"
                      />
                      <span className="text-lg leading-snug">
                        {option.value}
                        {option.note && <span className="mt-0.5 block text-base text-soft">{option.note}</span>}
                      </span>
                    </label>
                  ))}
                </div>
              ))}
            </fieldset>
            <FormMessage className="text-base" />
          </FormItem>
        );
      }}
    />
  );
}
