import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHeader, PageShell } from "@/components/PageShell";
import { FileText, ArrowLeft, CheckCircle2, AlertCircle } from "lucide-react";
import { useTranslation } from "@/services/i18n";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Extra Smile Travel" },
      { name: "description", content: "Terms of service, booking policies, and cancellation conditions for Extra Smile Travel." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  const { t } = useTranslation();

  return (
    <PageShell>
      <PageHeader
        eyebrow={t.legal.termsBadge}
        title={t.legal.termsTitle}
        subtitle={t.legal.termsSubtitle}
        backgroundImage="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/34/e8/f2/3f/caption.jpg?w=1400&h=-1&s=1"
        showSocialProof={false}
      />
      {/* Overlapping Rounded Ivory Sheet */}
      <div className="relative z-20 -mt-8 sm:-mt-10 rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-[#FAF8F4] shadow-[0_-12px_40px_rgba(0,0,0,0.12)] py-12 sm:py-16">
        <div className="px-6 sm:px-12 max-w-4xl mx-auto space-y-8 text-foreground">
        <div className="bg-white border border-[#E7E1D4] rounded-[2rem] p-6 sm:p-10 shadow-xs space-y-6">
          <div className="flex items-center gap-3 pb-6 border-b border-[#E7E1D4]">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary-deep flex items-center justify-center shrink-0">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-bold font-display">{t.legal.termsCardTitle}</h2>
              <p className="text-xs text-muted-foreground">{t.legal.termsCardSubtitle}</p>
            </div>
          </div>

          <section className="space-y-3">
            <h3 className="text-lg font-bold">1. Tailor-Made & Private Tour Bookings</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              All circuits and day trips operated by Extra Smile Travel are 100% private unless explicitly agreed otherwise. Tour reservations are confirmed upon mutual agreement via email, WhatsApp, or official voucher.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg font-bold">2. Payment & Deposit Policy</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              For standard day excursions, payment can be finalized on the day of service in Moroccan Dirhams (MAD) or Euros (EUR). For multi-day luxury desert circuits, a customary deposit may be requested to secure private desert bivouacs, camel caravans, and licensed mountain guides.
            </p>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg font-bold">3. Free Cancellation & Rescheduling</h3>
            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-950 dark:text-emerald-200 text-xs sm:text-sm space-y-2">
              <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-300">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Traveler-Friendly Flexibility</span>
              </div>
              <p className="leading-relaxed">
                We understand flight schedules and travel plans can change. You can cancel or reschedule day trips up to 24 hours prior to departure free of charge. For multi-day desert circuits, 48 hours notice is kindly requested.
              </p>
            </div>
          </section>

          <section className="space-y-3">
            <h3 className="text-lg font-bold">4. Included In Your Private Tour</h3>
            <p className="text-sm text-muted-foreground leading-relaxed font-light">
              Unless stated otherwise in your custom proposal, all tour bookings include modern climate-controlled private transportation, professional fuel & tolls, licensed local driver-guide, and round-trip hotel/riad pickup and drop-off.
            </p>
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
