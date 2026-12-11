import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { btnPrimary } from "@/lib/button-styles";

export const metadata: Metadata = {
  title: "Data Deletion",
  description:
    "Request deletion of your Ar-Rashad Academy account and data.",
};

export default function DataDeletion() {
  return (
    <div className="min-h-screen bg-surface text-ink">
      <Navbar />

      {/* Hero */}
      <section className="border-b border-border-light bg-grid">
        <div className="mx-auto max-w-3xl px-4 py-12 md:px-8 md:py-16">
          <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-brand">
            Legal
          </p>
          <h1 className="mb-4 font-heading text-4xl leading-tight tracking-tight text-ink md:text-5xl">
            Delete your account and data
          </h1>
          <p className="text-base leading-relaxed text-ink-secondary sm:text-lg">
            You can delete your Ar-Rashad account and everything associated
            with it at any time. This page explains how, and what gets
            removed.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="mx-auto max-w-3xl px-4 py-12 pb-20 md:px-8">
        <div className="space-y-6">
          <div className="rounded-lg border border-border-light bg-white p-6 shadow-xs md:p-8">
            <h2 className="mb-4 font-heading text-2xl tracking-tight text-ink sm:text-[1.7rem]">
              The fastest way: in the app
            </h2>
            <p className="mb-4 leading-relaxed text-ink-secondary">
              If you can still sign in, you don&apos;t need to ask us — you
              can delete your account yourself:
            </p>
            <ul className="list-disc space-y-2 pl-5 text-ink-secondary marker:text-brand">
              <li>
                Open Ar-Rashad and go to the{" "}
                <strong className="font-semibold text-ink">Profile</strong> tab
              </li>
              <li>
                Tap <strong className="font-semibold text-ink">Settings</strong>
              </li>
              <li>
                Tap{" "}
                <strong className="font-semibold text-ink">
                  Delete Account
                </strong>{" "}
                and confirm
              </li>
            </ul>
            <p className="mt-4 leading-relaxed text-ink-secondary">
              We start removing your data right away and complete the
              process within 30 days, as described below.
            </p>
          </div>

          <div className="rounded-lg border border-border-light bg-white p-6 shadow-xs md:p-8">
            <h2 className="mb-4 font-heading text-2xl tracking-tight text-ink sm:text-[1.7rem]">
              Or ask us by email
            </h2>
            <p className="mb-4 leading-relaxed text-ink-secondary">
              If you can no longer access the app, email us from the address
              linked to your Ar-Rashad account and we&apos;ll take it from
              there.
            </p>
            <a
              href="mailto:olatunde336@gmail.com?subject=Delete%20my%20Ar-Rashad%20account&body=Please%20delete%20my%20Ar-Rashad%20account%20and%20associated%20data.%0A%0AAccount%20email%3A%20"
              className={btnPrimary}
            >
              Request data deletion
            </a>
            <p className="mt-4 leading-relaxed text-ink-secondary">
              Please include the email address associated with your account.
              We&apos;ll confirm your request by replying to that address,
              complete the deletion within 30 days, and send you a final
              confirmation when it&apos;s done.
            </p>
          </div>

          <div className="rounded-lg border border-border-light bg-white p-6 shadow-xs md:p-8">
            <h2 className="mb-4 font-heading text-2xl tracking-tight text-ink sm:text-[1.7rem]">
              What gets deleted
            </h2>
            <ul className="list-disc space-y-2 pl-5 text-ink-secondary marker:text-brand">
              <li>
                <span className="font-medium text-ink">
                  Account information —
                </span>{" "}
                your name, email address, and profile photo.
              </li>
              <li>
                <span className="font-medium text-ink">
                  Learning activity —
                </span>{" "}
                your course progress, completed lessons, saved surahs and
                duas, reciter preferences, and assessment results.
              </li>
              <li>
                <span className="font-medium text-ink">
                  Notification data —
                </span>{" "}
                any device tokens registered for reminders and alerts.
              </li>
              <li>
                <span className="font-medium text-ink">
                  Device and usage data —
                </span>{" "}
                crash logs and usage data tied to your account.
              </li>
            </ul>
            <p className="mt-4 leading-relaxed text-ink-secondary">
              Preferences that live only on your device, such as app
              settings, are removed automatically when you uninstall
              Ar-Rashad. Records we&apos;re required to keep for legal or
              accounting purposes, such as payment records, are retained
              only as long as the law requires and are not used for any
              other purpose. If you never signed in, there is no account
              data on our servers to delete. For the full picture, see our{" "}
              <Link
                href="/privacy"
                className="font-medium text-brand hover:underline"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
