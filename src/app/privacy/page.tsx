import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Learn how WhyNotAsif-WA (wacrm) handles account, WhatsApp, contact, and CRM information.",
  alternates: {
    canonical: "https://wacrm-whynotasif.vercel.app/privacy",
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

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-12 text-foreground sm:px-6">
      <div className="mx-auto max-w-3xl">
        <header className="mb-10 border-b border-border pb-6">
          <Link href="/login" className="text-sm font-medium text-primary">
            WhyNotAsif-WA / wacrm
          </Link>
          <h1 className="mt-5 text-3xl font-semibold tracking-tight">
            Privacy Policy
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Last updated: December 25, 2026
          </p>
        </header>

        <article className="space-y-8 text-sm leading-7 text-muted-foreground">
          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              About this policy
            </h2>
            <p>
              This policy describes how WhyNotAsif-WA (also known as wacrm)
              handles information when you use{" "}
              <a
                className="text-primary underline underline-offset-4"
                href="https://wacrm-whynotasif.vercel.app"
              >
                wacrm-whynotasif.vercel.app
              </a>{" "}
              and its WhatsApp CRM features. It applies to workspace users and
              to information about the contacts and customers they manage.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Information handled
            </h2>
            <ul className="list-disc space-y-2 pl-5">
              <li>
                Account and workspace information, such as user name, email,
                profile, and team membership.
              </li>
              <li>
                Contact and CRM records, such as names, WhatsApp phone numbers,
                email addresses, company details, tags, notes, custom fields,
                conversations, and sales pipeline or deal information.
              </li>
              <li>
                WhatsApp message information processed through the WhatsApp
                Cloud API, including message content, media, timestamps,
                WhatsApp message identifiers, and delivery or read statuses.
                The app can also store message templates, broadcast details,
                and automation activity associated with your workspace.
              </li>
              <li>
                WhatsApp account connection details needed to operate the
                integration. Do not send passwords, access tokens, or other
                credentials to us by email.
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              WhatsApp messages and storage
            </h2>
            <p>
              When you connect a WhatsApp Business account, messages are sent
              to or received from Meta through the WhatsApp Cloud API. Meta
              processes those messages under its own terms and privacy
              practices. wacrm stores CRM records and message history in the
              Supabase database configured for the service so workspace users
              can manage conversations and see message statuses.
            </p>
            <p>
              Attachments may be stored in Supabase Storage for access from
              conversations. Depending on the workspace&apos;s media settings,
              inbound WhatsApp media may be copied into storage; otherwise it
              may remain available only through Meta for a limited period.
              Files and database records are subject to workspace access
              controls. Workspace members with the necessary permissions can
              access the information for that workspace.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              How information is used and shared
            </h2>
            <p>
              Information is used to provide the CRM, deliver and receive
              WhatsApp messages, show conversation history and delivery
              statuses, support workspace features, maintain security, and
              respond to requests. We do not sell personal information.
            </p>
            <p>
              Information is processed by the service providers needed to run
              the app, including Supabase for database, authentication, and
              storage services; Vercel for hosting; and Meta for WhatsApp
              Cloud API messaging. If a workspace administrator enables
              third-party AI, webhooks, or other integrations, relevant
              information may also be sent to those services as needed for the
              enabled feature. Their own terms and privacy policies apply.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Retention and your choices
            </h2>
            <p>
              Workspace information is retained while it is in use in the
              service. You can remove records through available workspace
              features or request deletion as described on our{" "}
              <Link
                className="text-primary underline underline-offset-4"
                href="/data-deletion"
              >
                Data Deletion page
              </Link>
              . Some copies may remain for a limited time in provider backups
              or be retained where required to meet legal obligations, resolve
              disputes, or protect the service.
            </p>
            <p>
              Deleting information from wacrm does not delete copies held by
              Meta, message recipients, workspace members, or third-party
              integrations. You may need to contact those services or people
              separately.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-lg font-semibold text-foreground">
              Contact
            </h2>
            <p>
              For privacy questions or requests, email{" "}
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
