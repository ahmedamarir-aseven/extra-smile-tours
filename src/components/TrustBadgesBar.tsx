import { ShieldCheck, Award, Star, HeartHandshake } from "lucide-react";
import { useTranslation } from "@/services/i18n";

export function TrustBadgesBar() {
  const { t } = useTranslation();

  const badges = [
    {
      icon: ShieldCheck,
      title: t.trustBadges.badge1Title,
      desc: t.trustBadges.badge1Desc,
      color: "text-emerald-600 bg-emerald-500/10",
    },
    {
      icon: Star,
      title: t.trustBadges.badge2Title,
      desc: t.trustBadges.badge2Desc,
      color: "text-amber-500 bg-amber-500/10",
    },
    {
      icon: Award,
      title: t.trustBadges.badge3Title,
      desc: t.trustBadges.badge3Desc,
      color: "text-indigo-600 bg-indigo-500/10",
    },
    {
      icon: HeartHandshake,
      title: t.trustBadges.badge4Title,
      desc: t.trustBadges.badge4Desc,
      color: "text-primary-deep bg-primary/10",
    },
  ];

  return (
    <section className="relative z-20 -mt-7 sm:-mt-10 rounded-t-[2rem] sm:rounded-t-[2.75rem] bg-background pt-9 pb-8 sm:pt-11 sm:pb-10 border-b border-border/40 shadow-[0_-12px_40px_rgba(0,0,0,0.14)]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {badges.map((b, idx) => {
            const Icon = b.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3.5 p-4 rounded-2xl bg-card border border-border/60 shadow-2xs hover:shadow-xs transition"
              >
                <div className={`w-11 h-11 rounded-2xl ${b.color} flex items-center justify-center shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h4 className="text-xs sm:text-sm font-bold text-foreground truncate">
                    {b.title}
                  </h4>
                  <p className="text-[11px] text-muted-foreground font-light line-clamp-1 mt-0.5">
                    {b.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
