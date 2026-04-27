import Link from "next/link";
import { ShieldCheck, Database, Eye, Share2, Cookie, UserCheck, Clock, RefreshCw, Mail } from "lucide-react";

const sectionIcons = [Database, Eye, ShieldCheck, Share2, Cookie, UserCheck, Clock, RefreshCw, Mail];

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8 py-4">
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-400">
          <ShieldCheck size={22} />
        </div>
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Privacy Policy</h1>
          <p className="mt-0.5 text-sm text-zinc-500">Last updated: July 2025</p>
        </div>
      </div>

      <div className="space-y-6 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
        {[
          { title: "1. Information We Collect", content: <ul className="list-disc space-y-1 pl-5"><li>Account information: name, email address, and encrypted password.</li><li>Payment information: uploaded payment proofs, service selections, and transaction amounts.</li><li>Communication data: messages sent through our contact form.</li><li>Usage data: pages visited and features used (for improving our service).</li></ul> },
          { title: "2. How We Use Your Information", content: <ul className="list-disc space-y-1 pl-5"><li>To process and verify your payment requests.</li><li>To communicate with you about your bookings and account.</li><li>To improve our platform and user experience.</li><li>To prevent fraud and ensure platform security.</li></ul> },
          { title: "3. Data Storage & Security", content: <p>Your data is stored securely using industry-standard encryption. Passwords are hashed using BCrypt and are never stored in plain text. Payment proof files are stored in secure cloud storage with access controls.</p> },
          { title: "4. Data Sharing", content: <p>We do not sell, trade, or rent your personal information to third parties. We may share data only when required by law or to process your requested payments with authorized service providers.</p> },
          { title: "5. Cookies & Local Storage", content: <p>We use browser local storage to maintain your login session and theme preferences. We do not use third-party tracking cookies.</p> },
          { title: "6. Your Rights", content: <ul className="list-disc space-y-1 pl-5"><li>Access your personal data through your profile page.</li><li>Update or correct your information at any time.</li><li>Request deletion of your account and associated data.</li><li>Withdraw consent for data processing.</li></ul> },
          { title: "7. Data Retention", content: <p>We retain your data for as long as your account is active or as needed to provide services. Payment records may be retained for legal and accounting purposes as required by applicable law.</p> },
          { title: "8. Changes to This Policy", content: <p>We may update this privacy policy from time to time. We will notify users of significant changes via email or platform notification.</p> },
          { title: "9. Contact", content: <p>For privacy-related questions or data requests, please{" "}<Link href="/contact" className="font-medium text-emerald-600 hover:underline dark:text-emerald-400">contact us</Link>.</p> },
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
