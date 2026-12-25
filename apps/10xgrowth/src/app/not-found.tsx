import type { Metadata } from "next";
import { LinkRows } from "@/components/site/LinkRows";
import { PageHero } from "@/components/site/PageHero";
import { Shell } from "@/components/site/Shell";
import { Band, Heading } from "@/components/site/ui";
import { additions } from "@/content/shared";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Shell>
      <PageHero
        title="We can't find that page"
        sub="It may have moved, or the link may be an old one."
        actions={[{ label: "Go to the home page", href: "/" }]}
        moreLink={{ label: "Tell us what you were looking for", href: "/#contact" }}
        pattern="hooks"
      />
      <Band labelledBy="instead-heading">
        <Heading id="instead-heading">What most people come for</Heading>
        <LinkRows items={additions.map((a) => ({ title: a.name, line: a.short, link: { label: `See ${a.name}`, href: a.href } }))} />
      </Band>
    </Shell>
  );
}
