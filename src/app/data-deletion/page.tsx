import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "User Data Deletion",
  description:
    "Instructions for requesting deletion of your WhyNotAsif-WA (wacrm) account, contacts, messages, and CRM records.",
  alternates: {
    canonical: "https://wacrm-whynotasif.vercel.app/data-deletion",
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

export default function DataDeletionPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-12 text-foreground sm:px-6">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 border-b border-border pb-6">
          <Link href="/login" className="text-sm font-medium text-primary">
            WhyNotAsif-WA / wacrm
          </Link>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight">
            User Data Deletion
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Last updated: December 25, 2026
          </p>
        </header>

        <article className="space-y-8 text-sm leading-7 text-muted-foreground">
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              What can be deleted
            </h2>
            <p>
              You can request deletion of your wacrm account and related
              workspace information, including contact details, CRM records,
              conversations, stored message history, and media held by the
              service. A request may cover the whole workspace or specific
              records. We may ask for information to verify that you are
              authorized to make the request.
            </p>
            <p>
              Deleting wacrm data does not remove messages or copies held by
              Meta, WhatsApp recipients, other workspace members, or
              third-party services and integrations. Those copies must be
              addressed with the relevant provider or recipient separately.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Request deletion by email
            </h2>
            <ol className="list-decimal space-y-2 pl-5">
              <li>
                Email{" "}
                <a
                  className="text-primary underline underline-offset-4"
                  href="mailto:asifjamali83@gmail.com?subject=Data%20Deletion%20Request"
                >
                  asifjamali83@gmail.com
                </a>{" "}
                with the subject &quot;Data Deletion Request&quot;.
              </li>
              <li>
                Include your wacrm account email, workspace name, and the
                WhatsApp phone number associated with the records, if
                relevant.
              </li>
              <li>
                Specify whether you want the entire account/workspace deleted
                or particular contact, message, or CRM records removed.
              </li>
              <li>
                Send the request from your account email when possible. We may
                reply to verify your identity or authority before acting.
              </li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Request deletion through in-app support
            </h2>
            <ol className="list-decimal space-y-2 pl-5">
              <li>Sign in to the workspace that contains the information.</li>
              <li>
                Open the support or contact-support option provided by your
                wacrm deployment.
              </li>
              <li>
                Submit the same account and deletion details listed above and
                identify the records or workspace you want deleted.
              </li>
              <li>
                Follow any verification steps from the support team. If your
                deployment does not provide an in-app support option, send the
                request by email instead.
              </li>
            </ol>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              If you are a contact or customer
            </h2>
            <p>
              If your information was added to a business&apos;s wacrm
              workspace, contact that business first and ask it to remove your
              contact and related CRM records. If you need help with
              information held by wacrm itself, email us at{" "}
              <a
                className="text-primary underline underline-offset-4"
                href="mailto:asifjamali83@gmail.com"
              >
                asifjamali83@gmail.com
              </a>{" "}
              with the business name and the phone number or email address
              involved.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Processing your request
            </h2>
            <p>
              We will review and verify the request, then delete or anonymize
              the covered information where applicable. Some information may
              remain temporarily in backups or be retained where required by
              law, to resolve disputes, or to protect the service. We will
              explain any material limitation when responding. Do not include
              your password, WhatsApp access token, Meta app secret, or other
              login credentials in a request.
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
