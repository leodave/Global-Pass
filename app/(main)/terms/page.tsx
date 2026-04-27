import Link from "next/link";
import { FileText, CheckCircle, CreditCard, Users, Ban, AlertTriangle, RefreshCw, Scale, Mail } from "lucide-react";

const sectionIcons = [CheckCircle, FileText, Users, CreditCard, RefreshCw, Ban, AlertTriangle, Scale, Mail];

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
          <FileText size={22} />
        </div>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Terms of Service</h1>
          <p className="mt-0.5 text-sm text-zinc-500">Last updated: July 2025</p>
        </div>
      </div>

      <div className="space-y-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {[
          { title: "1. Acceptance of Terms", content: <p>By accessing or using Global Pass, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.</p> },
          { title: "2. Description of Service", content: <p>Global Pass is an international payment facilitation platform designed for Ethiopian users. We help users complete international payments for services including tuition fees, digital subscriptions, online shopping, and more.</p> },
          { title: "3. User Accounts", content: <ul className="list-disc space-y-1 pl-5"><li>You must provide accurate and complete information when creating an account.</li><li>You are responsible for maintaining the security of your account credentials.</li><li>You must be at least 18 years old to use our services.</li><li>One account per person. Duplicate accounts may be suspended.</li></ul> },
          { title: "4. Payment Processing", content: <ul className="list-disc space-y-1 pl-5"><li>All payments are subject to verification before processing.</li><li>We reserve the right to reject any payment that appears fraudulent or violates our policies.</li><li>Processing times may vary. We aim to complete verifications within 24 hours.</li><li>Exchange rates are indicative and may differ at the time of actual processing.</li></ul> },
          { title: "5. Refunds & Cancellations", content: <p>Refund eligibility depends on the status of your payment. Payments that have already been processed to third-party services may not be refundable. Contact our support team for assistance with cancellations.</p> },
          { title: "6. Prohibited Activities", content: <ul className="list-disc space-y-1 pl-5"><li>Using the platform for money laundering or illegal transactions.</li><li>Uploading fraudulent payment proofs.</li><li>Attempting to access other users&apos; accounts or data.</li><li>Any activity that violates applicable laws or regulations.</li></ul> },
          { title: "7. Limitation of Liability", content: <p>Global Pass is not liable for delays, errors, or losses caused by third-party payment processors, banks, or service providers. We act as a facilitator and do not guarantee the availability or pricing of third-party services.</p> },
          { title: "8. Changes to Terms", content: <p>We may update these terms from time to time. Continued use of the platform after changes constitutes acceptance of the updated terms.</p> },
          { title: "9. Contact", content: <p>If you have questions about these terms, please{" "}<Link href="/contact" className="font-medium text-emerald-600 hover:underline dark:text-emerald-400">contact us</Link>.</p> },
        ].map((s, i) => {
          const Icon = sectionIcons[i];
          return (
            <section key={i}>
              <h2 className="mb-2 flex items-center gap-2 text-base font-semibold text-zinc-900 dark:text-white">
                <Icon size={16} className="shrink-0 text-emerald-500" />
                {s.title}
              </h2>
              {s.content}
            </section>
          );
        })}
      </div>
    </div>
  );
}
