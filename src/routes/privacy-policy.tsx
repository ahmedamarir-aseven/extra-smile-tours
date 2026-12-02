import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/PageShell";
import { ShieldCheck, ArrowLeft, Lock, Mail, Phone } from "lucide-react";
import { useTranslation } from "@/services/i18n";
import { CONTACT_PHONE_DISPLAY, CONTACT_PHONE_TEL } from "@/data/contactInfo";

export const Route = createFileRoute("/privacy-policy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Extra Smile Travel" },
      { name: "description", content: "Privacy Policy and data protection terms of Extra Smile Travel." },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  const { t } = useTranslation();

  return (
    <PageShell>
      <PageHeader
        eyebrow={t.legal.privacyBadge}
        title={t.legal.privacyTitle}
        subtitle={t.legal.privacySubtitle}
        showSocialProof={false}
      />
      {/* Overlapping Rounded Ivory Sheet */}
      <div className="relative z-20 -mt-8 sm:-mt-10 rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-[#FAF8F4] shadow-[0_-12px_40px_rgba(0,0,0,0.12)] py-12 sm:py-16">
        <div className="px-6 sm:px-12 max-w-4xl mx-auto space-y-8 text-foreground">
        <div className="bg-white border border-[#E7E1D4] rounded-[2rem] p-6 sm:p-10 shadow-xs space-y-6">
          <div className="flex items-center gap-3 pb-6 border-b border-[#E7E1D4]">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary-deep flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-display">{t.legal.privacyCardTitle}</h2>
              <p className="text-xs text-muted-foreground">{t.legal.privacyEffective}</p>
            </div>
          </div>

          <section className="space-y-3">
            <h3 className="text-lg font-bold">1. Information We Collect</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              When you submit an inquiry, build an itinerary, or make a reservation with Extra Smile Travel, we collect personal information necessary to organize your trip, including your name, email address, phone/WhatsApp number, party size, travel dates, and destination preferences.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg font-bold">2. How We Use Your Information</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              Your data is strictly utilized to:
            </p>
            <ul className="list-disc pl-5 text-sm text-muted-foreground space-y-1.5 font-light">
              <li>Coordinate private transport, official guides, and desert camps.</li>
              <li>Communicate tour details, meeting points, and personalized schedules via WhatsApp and email.</li>
              <li>Comply with Moroccan tourist transport regulations and safety standards.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg font-bold">3. Cookies, Analytics & Advertising Measurement</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              We use essential storage (such as your language and currency preferences) and, subject to your cookie preference selection, third-party measurement technologies such as Google Analytics and Google Ads conversion tracking to understand website performance and improve our travel offerings. You can withdraw or adjust your consent at any time via your browser settings or our cookie banner.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg font-bold">4. Data Processors & No Third-Party Reselling</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              Extra Smile Travel will never sell, lease, or monetize your personal information to third-party marketers. Booking inquiries are transmitted securely via Web3Forms solely to our Marrakech concierge team, and necessary itinerary logistics are shared only with your assigned licensed driver, official guides, and accommodation hosts.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg font-bold">5. Your Privacy Rights (GDPR / UK / International Travelers)</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              You have the right to request access to the personal data we hold about you, ask for inaccurate details to be corrected, request deletion of your booking inquiry data, or withdraw consent for optional analytics cookies at any time.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg font-bold">6. Contact Our Data Concierge</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              If you wish to review, update, or request the deletion of your personal contact data, please reach out directly:
            </p>
            <div className="p-4 rounded-2xl bg-[#F2EEE4]/70 border border-[#E5DEC9] flex flex-col sm:flex-row gap-4 text-xs font-medium">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <span>contact@extrasmiletravel.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <a href={CONTACT_PHONE_TEL} className="hover:underline">
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </div>
            </div>
          </section>
        </div>

        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-foreground transition"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.common.backToHome}</span>
          </Link>
        </div>
        </div>
      </div>
    </PageShell>
  );
}
