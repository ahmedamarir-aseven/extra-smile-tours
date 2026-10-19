import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Send, Check } from "lucide-react";
import { PageShell, PageHero } from "@/components/PageShell";
import hero from "@/assets/dest-essaouira.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Extra Smile Tours" },
      {
        name: "description",
        content: "Plan your Morocco trip with our team. We reply within 48 hours.",
      },
      { property: "og:title", content: "Contact Extra Smile Tours" },
      { property: "og:description", content: "Tell us your dates. We'll do the rest." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <PageShell>
      <PageHero
        eyebrow="Plan your trip"
        title="Tell us your dream."
        subtitle="A real human will reply within 48 hours, with a hand-drafted itinerary."
        image={hero}
      />

      <section className="mx-auto max-w-7xl px-6 py-24 grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5">
          <h2 className="font-display text-4xl md:text-5xl font-light leading-tight">
            We'd love to <span className="italic">hear from you.</span>
          </h2>
          <p className="mt-5 text-muted-foreground">
            Whether it's a 3-day escape or a three-week odyssey, we'll design it around
            you. No templates, no pressure.
          </p>

          <ul className="mt-10 space-y-5">
            <li className="flex gap-4">
              <span className="h-11 w-11 rounded-xl gradient-sunset flex items-center justify-center text-primary-foreground shrink-0">
                <MapPin className="h-5 w-5" />
              </span>
              <div>
                <div className="font-semibold">Visit our riad</div>
                <div className="text-sm text-muted-foreground">14 Derb Sidi Bouloukat<br />Marrakech 40000, Morocco</div>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="h-11 w-11 rounded-xl gradient-sunset flex items-center justify-center text-primary-foreground shrink-0">
                <Phone className="h-5 w-5" />
              </span>
              <div>
                <div className="font-semibold">Call us</div>
                <div className="text-sm text-muted-foreground">+212 524 38 44 12<br />WhatsApp 24/7</div>
              </div>
            </li>
            <li className="flex gap-4">
              <span className="h-11 w-11 rounded-xl gradient-sunset flex items-center justify-center text-primary-foreground shrink-0">
                <Mail className="h-5 w-5" />
              </span>
              <div>
                <div className="font-semibold">Write us</div>
                <div className="text-sm text-muted-foreground">hello@extrasmiletours.com</div>
              </div>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-7">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="bg-card border border-border/60 rounded-3xl p-8 md:p-10 shadow-soft"
          >
            {sent ? (
              <div className="text-center py-12">
                <div className="mx-auto h-14 w-14 rounded-full gradient-sunset flex items-center justify-center text-primary-foreground mb-5">
                  <Check className="h-6 w-6" />
                </div>
                <h3 className="font-display text-3xl">Shukran!</h3>
                <p className="mt-3 text-muted-foreground">
                  We've received your note. Expect a hand-drafted reply within 48 hours.
                </p>
              </div>
            ) : (
              <>
                <div className="grid md:grid-cols-2 gap-5">
                  <Field label="Your name" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                  <Field label="Travel dates (approx)" name="dates" />
                  <Field label="Travelers" name="travelers" placeholder="2 adults" />
                </div>
                <div className="mt-5">
                  <label className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
                    Tell us your dream
                  </label>
                  <textarea
                    rows={5}
                    placeholder="A week with the dunes, slow mornings, great food..."
                    className="w-full rounded-2xl border border-input bg-background/50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full gradient-sunset px-6 py-4 text-sm font-semibold text-primary-foreground shadow-warm hover:shadow-glow hover:-translate-y-0.5 transition-all"
                >
                  Send my request <Send className="h-4 w-4" />
                </button>
              </>
            )}
          </form>
        </div>
      </section>
    </PageShell>
  );
}

function Field({
  label, name, type = "text", required, placeholder,
}: { label: string; name: string; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={name} className="block text-xs uppercase tracking-[0.2em] text-muted-foreground mb-2">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full rounded-full border border-input bg-background/50 px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
      />
    </div>
  );
}
