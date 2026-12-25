"use client";

import { useEffect, useRef } from "react";

/** Takes the place of a form once it has been sent. */
export function Sent({ heading, children, onAgain }: { heading: string; children: React.ReactNode; onAgain: () => void }) {
  const ref = useRef<HTMLHeadingElement>(null);
  // The button the visitor pressed is gone, so move focus to the confirmation.
  useEffect(() => ref.current?.focus({ preventScroll: true }), []);

  return (
    <div className="py-4" role="status">
      <h4 ref={ref} tabIndex={-1} className="text-2xl leading-snug outline-none">
        {heading}
      </h4>
      <p className="mt-3 text-lg leading-relaxed text-soft">{children}</p>
      <button type="button" onClick={onAgain} className="link mt-5 py-1.5">
        Send another
      </button>
    </div>
  );
}
