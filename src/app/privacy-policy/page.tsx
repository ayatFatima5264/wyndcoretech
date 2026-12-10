import Link from "next/link";
import { LegalPage } from "@/components/legal/legal-page";
import { pageMetadata } from "@/lib/seo";
import { CONTACT, SITE } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Privacy Policy | Wyndcore Technologies",
  description:
    "How Wyndcore Technologies collects, uses and protects information submitted through this website.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="This policy explains what information we collect through this website, how we use it and the choices available to you."
      breadcrumb="Privacy Policy"
      currentHref="/privacy-policy"
      updated="10 December 2026"
    >
      <h2>1. Who we are</h2>
      <p>
        This website is operated by {SITE.legalName} (&quot;Wyndcore&quot;,
        &quot;we&quot;, &quot;us&quot; or &quot;our&quot;). We are a software and
        technology company that builds digital products and explores practical
        technology solutions.
      </p>
      <p>
        This policy applies to personal information collected through this
        website. It does not apply to third-party websites, including the
        separate Xelobot product website, which has its own privacy
        information.
      </p>

      <h2>2. Information we collect</h2>
      <p>We collect information in the following ways:</p>
      <ul>
        <li>
          <strong>Information you submit voluntarily.</strong> When you use the
          contact form, we receive the details you provide, which may include
          your name, email address, company, phone number, the topic you select
          and the content of your message.
        </li>
        <li>
          <strong>Basic technical information.</strong> Our hosting
          infrastructure may automatically record limited technical data such as
          your IP address, browser type, device information and request
          timestamps for security, reliability and diagnostic purposes.
        </li>
        <li>
          <strong>Cookie and similar technologies.</strong> We aim to use only
          the cookies necessary for the website to function. Please see our{" "}
          <Link href="/cookie-policy">Cookie Policy</Link> for details.
        </li>
      </ul>
      <p>
        We do not ask you to submit sensitive personal information through this
        website, and we ask that you do not send passwords, payment details or
        confidential documents through the contact form.
      </p>

      <h2>3. How we use information</h2>
      <p>We use the information we collect to:</p>
      <ul>
        <li>Respond to enquiries and communicate about the subject you raise.</li>
        <li>Understand the context of a question about our products or capabilities.</li>
        <li>Maintain the security, reliability and performance of the website.</li>
        <li>Comply with applicable legal obligations and enforce our terms.</li>
      </ul>
      <p>
        We do not sell personal information. We do not use contact form details
        to send marketing communications unless you have separately agreed to
        receive them.
      </p>

      <h2>4. Sharing information</h2>
      <p>
        We may share information with service providers who help us operate the
        website and respond to enquiries, such as hosting providers and email
        delivery services. These providers should only process information on
        our instructions and for the purposes described in this policy.
      </p>
      <p>
        We may also disclose information if required by law, legal process or a
        valid request from a public authority, or where necessary to protect the
        rights, safety and security of our company, users or others.
      </p>

      <h2>5. Retention</h2>
      <p>
        We keep contact enquiries for as long as reasonably necessary to respond,
        maintain appropriate records and meet legal or operational requirements.
        Retention periods may vary depending on the nature of the enquiry and any
        ongoing relationship. When information is no longer needed, we take
        reasonable steps to delete or anonymise it.
      </p>

      <h2>6. Security</h2>
      <p>
        We take reasonable technical and organisational measures to protect the
        information we hold. However, no method of transmission over the internet
        or electronic storage is completely secure, so we cannot guarantee
        absolute security. Please avoid sending sensitive information through the
        website.
      </p>

      <h2>7. Your choices and rights</h2>
      <p>
        Depending on where you are located, you may have rights relating to your
        personal information, including the right to request access, correction
        or deletion, or to object to certain processing. To make a request, please
        contact us using the details below. We may need to verify your identity
        before responding.
      </p>
      <p>
        You can also manage cookies through your browser settings. Blocking some
        cookies may affect how parts of the website function.
      </p>

      <h2>8. Children</h2>
      <p>
        This website is intended for a general business audience and is not
        directed at children. We do not knowingly collect personal information
        from children through this website. If you believe a child has provided
        information to us, please contact us so we can address it.
      </p>

      <h2>9. Third-party links</h2>
      <p>
        This website links to external websites, including the Xelobot product
        website at xelobot.com. We are not responsible for the privacy practices
        of external websites. We encourage you to review their policies before
        providing personal information.
      </p>

      <h2>10. Changes to this policy</h2>
      <p>
        We may update this policy from time to time to reflect changes in our
        practices, the website or legal requirements. The updated date at the top
        of this page indicates when the current version was published. We
        encourage you to review this page periodically.
      </p>

      <h2>11. Contact</h2>
      <p>
        If you have questions about this policy or how your information is
        handled, please use the{" "}
        <Link href="/contact">contact form</Link>
        {CONTACT.email ? (
          <>
            {" "}
            or email{" "}
            <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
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
      <p>
        This policy will be reviewed and updated as company details, jurisdiction
        and contact information are confirmed and approved for publication.
      </p>
    </LegalPage>
  );
}
