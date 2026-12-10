import Link from "next/link";
import { LegalPage } from "@/components/legal/legal-page";
import { pageMetadata } from "@/lib/seo";
import { CONTACT } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Cookie Policy | Wyndcore Technologies",
  description:
    "How Wyndcore Technologies uses cookies and similar technologies on this website, and how you can manage them.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <LegalPage
      title="Cookie Policy"
      description="This policy explains what cookies are, how this website uses them and how you can manage your preferences."
      breadcrumb="Cookie Policy"
      currentHref="/cookie-policy"
      updated="10 December 2026"
    >
      <h2>1. What are cookies?</h2>
      <p>
        Cookies are small text files placed on your device when you visit a
        website. They are widely used to help websites function, remember
        preferences and understand how a site is used. Similar technologies, such
        as local storage, can serve comparable purposes.
      </p>

      <h2>2. How this website uses cookies</h2>
      <p>
        This website aims to keep cookie use to a minimum. At present, we intend
        to use only the cookies and similar technologies that are necessary for
        the website to operate securely and reliably.
      </p>
      <p>
        We do not currently use advertising cookies or sell data collected through
        cookies. If we introduce analytics or other non-essential cookies in the
        future, we will update this policy and, where required, request your
        consent before using them.
      </p>

      <h2>3. Categories of cookies</h2>
      <ul>
        <li>
          <strong>Essential.</strong> These are required for the website to
          function, including basic security and delivery of pages. They do not
          usually require consent where strictly necessary.
        </li>
        <li>
          <strong>Analytics (not currently used).</strong> These would help us
          understand how visitors use the website so we can improve it. If used,
          they would be introduced with appropriate notice and consent where
          required.
        </li>
        <li>
          <strong>Marketing (not currently used).</strong> These would support
          advertising or measuring campaign performance. We do not currently use
          them.
        </li>
      </ul>

      <h2>4. Managing cookies</h2>
      <p>
        Most browsers allow you to view, manage and delete cookies through their
        settings. You can usually configure your browser to block cookies or to
        alert you when a cookie is set. Blocking essential cookies may affect how
        the website works.
      </p>
      <p>
        The controls vary by browser. Please refer to your browser&apos;s help
        documentation for guidance on managing cookies.
      </p>

      <h2>5. Third-party websites</h2>
      <p>
        This website links to external websites, including the Xelobot product
        website. Those websites may use their own cookies and similar
        technologies. We are not responsible for their practices, and we
        encourage you to review their cookie and privacy policies.
      </p>

      <h2>6. Changes to this policy</h2>
      <p>
        We may update this Cookie Policy if our use of cookies changes or if
        legal or operational requirements evolve. The updated date at the top of
        this page indicates when the current version was published.
      </p>

      <h2>7. Contact</h2>
      <p>
        If you have questions about this Cookie Policy, please use the{" "}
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
        . For more information about how we handle personal information, see our{" "}
        <Link href="/privacy-policy">Privacy Policy</Link>.
      </p>
    </LegalPage>
  );
}
