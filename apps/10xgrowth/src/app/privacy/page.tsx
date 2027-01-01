import type { Metadata } from "next";
import { defaultShareImage } from "@/lib/page-metadata";
import { LegalArticle } from "@platform/ui";
import { Shell } from "@/components/site/Shell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How 10xGrowth collects, uses, and protects your information when you visit our website, contact us, or use our advisory services.",
  alternates: { canonical: "https://10xgrowth.com/privacy" },
  openGraph: {
    images: [defaultShareImage],
    url: "https://10xgrowth.com/privacy",
    title: "Privacy Policy | 10xGrowth",
    description:
      "How 10xGrowth collects, uses, and protects your information.",
    type: "website",
  },
};

export default function Page() {
  return (
    <Shell>
      <LegalArticle
        title="Privacy policy"
        subtitle="We take your privacy seriously. This policy explains what we collect, why, and how we use it."
        updatedDate="January 1, 2027"
      >
        <h2>1. Who we are</h2>
        <p>
          10xGrowth operates the website at <strong>10xgrowth.com</strong> and
          provides growth consulting and advisory services. In this policy,
          &ldquo;we&rdquo;, &ldquo;us&rdquo;, and &ldquo;10xGrowth&rdquo; refer to
          the company and its team. &ldquo;You&rdquo; refers to anyone who visits
          our site, contacts us, or engages our services.
        </p>

        <h2>2. Information we collect</h2>
        <h3>Information you provide</h3>
        <ul>
          <li><strong>Enquiry forms</strong>: your name, email, message and, where you give them, your phone number, role, organisation, and type of organisation.</li>
          <li><strong>Join form</strong>: your name, email, city and country, the role you are interested in, what you tell us about your work and, where you give them, your phone number and a link to your work.</li>
          <li><strong>Webinar registration</strong>: your name, email, city, role, organisation, its annual revenue range and number of employees, your business goals, the sessions you choose and, where you give them, your phone number, career goals, your question for the presenter and how you heard about the webinar.</li>
          <li><strong>Newsletter sign-up</strong>: your email address.</li>
          <li><strong>Direct contact</strong>: what you share with us by email, phone, WhatsApp, or in meetings.</li>
        </ul>

        <h3>Information sent with a form</h3>
        <p>
          When you submit a form, we also receive how you reached us: the first
          page you opened, the site that referred you, any campaign tags in the
          link, and the most recent pages you viewed during that visit. This is
          kept in your browser&rsquo;s session storage and reaches us only if you
          submit a form.
        </p>

        <h3>Information collected automatically</h3>
        <ul>
          <li><strong>Usage data</strong>: Google Analytics records information such as pages viewed, links clicked, session duration, and referring site.</li>
          <li><strong>Device data</strong>: browser type, operating system, device type, and approximate location. Our hosting provider also processes IP addresses to deliver and protect the site.</li>
        </ul>

        <h2>3. How we use your information</h2>
        <ul>
          <li>Respond to your enquiries and arrange meetings.</li>
          <li>Consider your request to join our ecosystem, and contact you about suitable work.</li>
          <li>Run the webinars you register for and send you their joining details.</li>
          <li>Deliver consulting, workshop, and advisory engagements.</li>
          <li>Send our newsletter if you sign up for it.</li>
          <li>Understand how visitors find and use the site so we can improve it.</li>
          <li>Detect and prevent spam, abuse, and security issues.</li>
          <li>Comply with legal obligations.</li>
        </ul>

        <h2>4. Legal basis</h2>
        <p>
          Where applicable law requires a legal basis, we rely on one or more of:
          your consent, performance of a contract, our legitimate interests in
          running and improving our services, and compliance with legal
          obligations.
        </p>

        <h2>5. Sharing your information</h2>
        <p>We share information only in the limited cases described below:</p>
        <ul>
          <li><strong>Service providers</strong>: Vercel (website hosting), Notion (storage of form submissions), and Google Analytics (website statistics).</li>
          <li><strong>Our team and specialists</strong>: the people who need your details to answer your enquiry or deliver your engagement.</li>
          <li><strong>Legal and safety</strong>: when required to comply with law, enforce our Terms, or protect the rights, property, or safety of others or ourselves.</li>
          <li><strong>Business transfers</strong>: in connection with a merger, acquisition, or sale of assets, subject to confidentiality.</li>
        </ul>
        <p>We do not sell your personal information.</p>

        <h2>6. Links to other services</h2>
        <p>
          Our site links to other sites and services, such as WhatsApp and LinkedIn.
          Their own privacy policies apply when you use them.
        </p>

        <h2>7. Cookies and similar technologies</h2>
        <p>
          Google Analytics uses cookies to measure traffic. We use your
          browser&rsquo;s session storage to remember how you reached the site, as
          described in section 2. You can block or delete cookies in your browser
          settings, and the site will still work.
        </p>

        <h2>8. Data retention</h2>
        <p>
          We keep enquiries and engagement records for as long as needed to
          respond to you, provide services, comply with legal obligations, and
          resolve disputes. We keep your newsletter email until you ask us to
          remove it.
        </p>

        <h2>9. Security</h2>
        <p>
          The site is served over an encrypted connection (HTTPS), and we limit
          access to form submissions to people who need them. No system is
          perfectly secure, so please do not send sensitive personal or financial
          information through our forms.
        </p>

        <h2>10. International transfers</h2>
        <p>
          Our service providers may process data outside your country of
          residence. Where required, we rely on appropriate safeguards for such
          transfers.
        </p>

        <h2>11. Your rights</h2>
        <p>
          Depending on where you live, you may have rights to access, correct,
          delete, export, or restrict processing of your personal information,
          to object to certain uses, and to withdraw consent. To exercise these
          rights or leave the newsletter, email us at the address below.
        </p>

        <h2>12. Children</h2>
        <p>
          Our services are not directed to children under 16. We do not
          knowingly collect personal information from children.
        </p>

        <h2>13. Changes to this policy</h2>
        <p>
          We may update this policy from time to time. We will post the new
          version on this page and change the date at the top.
        </p>
      </LegalArticle>
    </Shell>
  );
}
