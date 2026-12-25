import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms governing your use of WhyNotAsif-WA (wacrm) and its WhatsApp CRM features.",
  alternates: {
    canonical: "https://wacrm-whynotasif.vercel.app/terms",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-12 text-foreground sm:px-6">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 border-b border-border pb-6">
          <Link href="/login" className="text-sm font-medium text-primary">
            WhyNotAsif-WA / wacrm
          </Link>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Last updated: December 25, 2026
          </p>
        </header>

        <article className="space-y-8 text-sm leading-7 text-muted-foreground">
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Agreement and service
            </h2>
            <p>
              These terms govern your use of WhyNotAsif-WA (wacrm) at{" "}
              <a
                className="text-primary underline underline-offset-4"
                href="https://wacrm-whynotasif.vercel.app"
              >
                wacrm-whynotasif.vercel.app
              </a>
              . By accessing or using the service, you agree to these terms.
              If you use wacrm for a business or workspace, you confirm that
              you are authorized to accept these terms for it.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Accounts and workspaces
            </h2>
            <p>
              You are responsible for keeping your account credentials secure,
              managing workspace access, and activity performed by users you
              invite. Keep account and WhatsApp connection information
              accurate, and promptly notify us if you believe your account has
              been accessed without permission.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Acceptable use and customer information
            </h2>
            <p>
              You must use wacrm lawfully and in accordance with applicable
              privacy, marketing, consumer-protection, and messaging laws. You
              are responsible for having the rights, notices, and permissions
              needed to upload contact information and send messages, honoring
              opt-outs, and ensuring your message content and campaigns comply
              with applicable requirements.
            </p>
            <p>
              Do not use the service to send unlawful, deceptive, abusive, or
              unsolicited messages, to violate another person&apos;s rights,
              or to interfere with the service or its security. You are
              responsible for the contact records, messages, templates,
              broadcasts, and other content you add or send.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              WhatsApp and other services
            </h2>
            <p>
              WhatsApp Cloud API services are provided by Meta and are subject
              to Meta&apos;s terms, policies, eligibility rules, and technical
              limits. You must comply with those requirements when connecting
              or using a WhatsApp Business account. Meta controls its services,
              and wacrm cannot guarantee message delivery, availability, or
              Meta&apos;s decisions about your account.
            </p>
            <p>
              The app may connect with Supabase, Vercel, Meta, and optional
              third-party services selected or configured by a workspace.
              Those services are governed by their own terms and privacy
              policies. See our{" "}
              <Link
                className="text-primary underline underline-offset-4"
                href="/privacy"
              >
                Privacy Policy
              </Link>{" "}
              for information about data handling.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Suspension, termination, and deletion
            </h2>
            <p>
              We may suspend or limit access when reasonably necessary to
              protect the service, comply with law, or address a violation of
              these terms. You may stop using the service and request deletion
              of workspace data using the steps on our{" "}
              <Link
                className="text-primary underline underline-offset-4"
                href="/data-deletion"
              >
                Data Deletion page
              </Link>
              . Deletion from wacrm does not delete information held by Meta,
              message recipients, or other services.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Availability and liability
            </h2>
            <p>
              The service is provided on an &quot;as available&quot; basis.
              To the extent permitted by law, we make no guarantee that the
              service will be uninterrupted, error-free, or suitable for a
              particular purpose. To the extent permitted by law, we are not
              liable for indirect or consequential loss, or for loss caused by
              third-party services, your content, or your use of the service.
              Nothing in these terms limits liability that cannot legally be
              limited.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Changes and contact
            </h2>
            <p>
              We may update these terms by publishing a revised version on this
              page. The updated date above indicates when the current version
              was published. Questions about these terms can be sent to{" "}
              <a
                className="text-primary underline underline-offset-4"
                href="mailto:asifjamali83@gmail.com"
              >
                asifjamali83@gmail.com
              </a>
              .
            </p>
          </section>
        </article>

        <footer className="mt-12 flex flex-wrap gap-x-5 gap-y-2 border-t border-border pt-5 text-sm text-muted-foreground">
          <Link className="hover:text-foreground" href="/privacy">
            Privacy
          </Link>
          <Link className="hover:text-foreground" href="/terms">
            Terms
          </Link>
          <Link className="hover:text-foreground" href="/data-deletion">
            Data deletion
          </Link>
        </footer>
      </div>
    </main>
  );
}
