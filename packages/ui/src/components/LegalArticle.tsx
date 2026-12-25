'use client';

import React from 'react';
import Link from 'next/link';
import { useAppConfig } from '@platform/config';
import { cn } from '../utils';

export interface LegalArticleProps {
  title: string;
  subtitle?: string;
  updatedDate: string;
  children: React.ReactNode;
}

const column = 'mx-auto w-full max-w-[80rem] px-5 sm:px-8';

/** Privacy policy and terms. Colours come from the site's shadcn tokens. */
export function LegalArticle({ title, subtitle, updatedDate, children }: LegalArticleProps) {
  const { email } = useAppConfig();

  return (
    <>
      <section className="bg-muted pb-14 pt-28 md:pb-20 md:pt-36">
        <div className={column}>
          <h1 className="text-[clamp(2.4rem,5.2vw,4.1rem)] leading-[1.04]">{title}</h1>
          {subtitle && <p className="mt-6 max-w-[56ch] text-xl leading-relaxed text-muted-foreground">{subtitle}</p>}
          <p className="mt-6 text-base text-muted-foreground">Last updated: {updatedDate}</p>
        </div>
      </section>

      <article className={cn(column, 'pb-16 pt-6 md:pb-24')}>
        <div
          className={cn(
            'prose prose-lg max-w-[68ch] text-foreground',
            'prose-headings:text-foreground prose-h2:mt-12 prose-h2:text-[1.75rem] prose-h2:leading-tight prose-h3:text-xl',
            'prose-strong:font-semibold prose-strong:text-foreground prose-li:marker:text-accent',
            'prose-a:font-semibold prose-a:text-foreground prose-a:decoration-accent prose-a:decoration-2 prose-a:underline-offset-4',
          )}
        >
          {children}

          <h2>Contact</h2>
          <p>
            For questions about this document, email <a href={`mailto:${email}`}>{email}</a>.
          </p>
          <p>
            See also the <Link href="/privacy">privacy policy</Link> and the <Link href="/terms">terms of service</Link>.
          </p>
        </div>
      </article>
    </>
  );
}
