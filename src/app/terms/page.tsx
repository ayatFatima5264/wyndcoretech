import Link from "next/link";
import { LegalPage } from "@/components/legal/legal-page";
import { pageMetadata } from "@/lib/seo";
import { CONTACT, SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Terms & Conditions | Wyndcore Technologies",
  description:
    "The terms that apply to your use of the Wyndcore Technologies website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      description="These terms set out the basis on which you may access and use the Wyndcore Technologies website."
      breadcrumb="Terms & Conditions"
      currentHref="/terms"
      updated="10 December 2026"
    >
      <h2>1. Agreement to these terms</h2>
      <p>
        These Terms &amp; Conditions (&quot;Terms&quot;) apply to your access to
        and use of this website, operated by {SITE.legalName}{" "}
        (&quot;Wyndcore&quot;, &quot;we&quot;, &quot;us&quot; or
        &quot;our&quot;). By using this website, you agree to these Terms. If you
        do not agree, please do not use the website.
      </p>

      <h2>2. About this website</h2>
      <p>
        This website provides general information about Wyndcore Technologies,
        our software products and our technology capabilities. Content is
        provided for general informational purposes and may be updated or changed
        without notice.
      </p>
      <p>
        Nothing on this website constitutes an offer, guarantee of service,
        professional advice or a commitment to deliver a particular product,
        feature or outcome. Any engagement would be governed by separate written
        terms agreed between the parties.
      </p>

      <h2>3. Permitted use</h2>
      <p>You may use this website for lawful purposes and in accordance with these Terms. You agree not to:</p>
      <ul>
        <li>Use the website in any way that breaches applicable law or regulation.</li>
        <li>Attempt to gain unauthorised access to the website, its servers or connected systems.</li>
        <li>Introduce malicious code, interfere with the website&apos;s operation or attempt to disrupt its availability.</li>
        <li>Collect or scrape content or personal information from the website without permission.</li>
        <li>Use the website to transmit unlawful, misleading, harmful or infringing material.</li>
        <li>Misrepresent your identity or affiliation with any person or organisation.</li>
      </ul>

      <h2>4. Intellectual property</h2>
      <p>
        The website and its original content, design, graphics, logos and
        branding are owned by or licensed to {SITE.legalName} and are protected by
        applicable intellectual property laws. You may view and use the website
        for your own internal, non-commercial purposes.
      </p>
      <p>
        You may not copy, reproduce, republish, distribute, modify or create
        derivative works from the website content without our prior written
        permission, except where permitted by law. Product names, including
        Xelobot, and associated branding remain the property of their respective
        owners.
      </p>

      <h2>5. Third-party products and links</h2>
      <p>
        This website may link to third-party websites, including the Xelobot
        product website. Those websites are operated independently and are subject
        to their own terms and policies. We are not responsible for the content,
        availability or practices of external websites, and a link does not imply
        endorsement beyond the relationship described on this website.
      </p>

      <h2>6. No warranties</h2>
      <p>
        The website is provided on an &quot;as is&quot; and &quot;as
        available&quot; basis. To the fullest extent permitted by applicable law,
        we make no warranties or representations, express or implied, regarding
        the accuracy, completeness, reliability, availability or suitability of
        the website or its content. We do not warrant that the website will be
        uninterrupted, error-free or free of harmful components.
      </p>

      <h2>7. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by applicable law, {SITE.legalName} and
        its directors, officers, employees and agents will not be liable for any
        indirect, incidental, special, consequential or punitive loss or damage,
        or for any loss of profits, revenue, data, goodwill or business
        opportunity, arising out of or in connection with your use of, or
        inability to use, this website.
      </p>
      <p>
        Nothing in these Terms excludes or limits liability that cannot lawfully
        be excluded or limited.
      </p>

      <h2>8. Privacy</h2>
      <p>
        Our handling of personal information is described in our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>, which forms part of
        your understanding of how this website operates. Please read it together
        with these Terms.
      </p>

      <h2>9. Changes to the website and these Terms</h2>
      <p>
        We may update, suspend or withdraw any part of the website at any time
        without notice. We may also revise these Terms from time to time. The
        updated date at the top of this page indicates when the current version
        was published. Continued use of the website after changes are published
        means you accept the revised Terms.
      </p>

      <h2>10. Governing law</h2>
      <p>
        These Terms are governed by the laws applicable in the jurisdiction in
        which {SITE.legalName} is incorporated, without regard to conflict-of-law
        principles. Any dispute arising out of or relating to these Terms or the
        website will be subject to the courts of that jurisdiction, unless
        applicable law requires otherwise.
      </p>

      <h2>11. Contact</h2>
      <p>
        If you have questions about these Terms, please use the{" "}
        <Link href="/contact">contact form</Link>
        {CONTACT.email ? (
          <>
            {" "}
            or email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
          </>
        ) : (
          <>
            {" "}
            or use the contact email once it is published (
            {CONTACT.emailPlaceholder})
          </>
        )}
        .
      </p>
    </LegalPage>
  );
}
