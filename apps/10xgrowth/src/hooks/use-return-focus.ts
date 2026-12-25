"use client";

import { useEffect, useRef } from "react";
import type { FieldPath, FieldValues, UseFormReturn } from "react-hook-form";

/** When a sent form comes back ("Send another"), puts the cursor in its first field. */
export function useReturnFocus<T extends FieldValues>(form: UseFormReturn<T>, field: FieldPath<T>, sent: boolean) {
  const wasSent = useRef(sent);
  useEffect(() => {
    if (wasSent.current && !sent) form.setFocus(field);
    wasSent.current = sent;
  }, [form, field, sent]);
}
