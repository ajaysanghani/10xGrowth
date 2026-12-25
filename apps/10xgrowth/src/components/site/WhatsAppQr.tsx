import { cn } from "@platform/ui";
import { encode } from "uqr";
import { WHATSAPP_HREF } from "@/content/shared";

/**
 * Opens our WhatsApp on the phone of someone reading on a computer, so it is hidden on small screens.
 * Drawn from the link itself, so it follows the number. Keep it out of client components: they would ship the encoder.
 */
export function WhatsAppQr({ href = WHATSAPP_HREF, className }: { href?: string; className?: string }) {
  const { data, size } = encode(href, { ecc: "L", border: 0 });
  const path = data.map((row, y) => row.map((on, x) => (on ? `M${x} ${y}h1v1h-1z` : "")).join("")).join("");
  return (
    <figure className={cn("hidden items-center gap-5 lg:flex", className)}>
      <svg
        viewBox={`-3 -3 ${size + 6} ${size + 6}`}
        role="img"
        aria-label="QR code that opens a WhatsApp chat with 10xGrowth"
        shapeRendering="crispEdges"
        className="whatsapp-qr h-36 w-36 flex-shrink-0 rounded-2xl bg-white text-ink"
      >
        <path d={path} fill="currentColor" />
      </svg>
      <figcaption className="max-w-[8.5rem] text-base leading-snug text-neel-pale">Scan with your phone to chat on WhatsApp.</figcaption>
    </figure>
  );
}
