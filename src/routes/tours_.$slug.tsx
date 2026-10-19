import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { 
  ArrowLeft, 
  ArrowRight, 
  Clock, 
  Tag, 
  CheckCircle2, 
  MapPin, 
  Calendar, 
  Users, 
  ChevronRight,
  XCircle,
  ChevronDown,
  MessageCircle,
  ShieldCheck,
  Star
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { tours } from "@/data/tours";
import { useState } from "react";

export const Route = createFileRoute("/tours_/$slug")({
  loader: ({ params }) => {
    const tour = tours.find((t) => t.slug === params.slug);
    if (!tour) {
      throw notFound();
    }
    return tour;
  },
  head: ({ loaderData: tour }) => ({
    meta: [
      { title: `${tour?.name || 'Tour'} — Extra Smile Tours` },
      { name: "description", content: tour?.blurb || '' },
    ],
  }),
  component: TourDetailPage,
});

function TourDetailPage() {
  const tour = Route.useLoaderData();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const whatsappMessage = `Hello Extra Smile Tours! I am interested in booking or inquiring about the tour: "${tour.name}" (${tour.duration}). Please provide details and availability.`;
  const whatsappUrl = `https://wa.me/212704984943?text=${encodeURIComponent(whatsappMessage)}`;

  // Find related tours in the same category
  const relatedTours = tours
    .filter((t) => t.category === tour.category && t.slug !== tour.slug)
    .slice(0, 3);

  return (
    <PageShell>
      <div className="min-h-screen bg-sand/10 pt-32 pb-20">
        <div className="mx-auto max-w-[90rem] px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-20 items-start">
            
            {/* Left Column: Sticky Information */}
            <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-8">
              <div>
                <nav className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground mb-8 flex-wrap">
                  <Link to="/" className="hover:text-primary transition-colors">Home</Link>
                  <ChevronRight className="h-3 w-3" />
                  <Link to="/tours" className="hover:text-primary transition-colors">Tours</Link>
                  <ChevronRight className="h-3 w-3" />
                  <span className="text-foreground font-medium">{tour.name}</span>
                </nav>
                
                <div className="flex items-center gap-3 mb-6">
                  <span className="inline-flex px-3.5 py-1 bg-primary/10 border border-primary/20 rounded-full text-[10px] uppercase tracking-widest font-semibold text-primary-deep">
                    {tour.category}
                  </span>
                  <div className="h-px w-8 bg-primary/20" />
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground flex items-center gap-1 font-medium">
                    <MapPin className="h-3 w-3 text-primary" /> Marrakech Pick-up
                  </span>
                </div>
                
                <h1 className="font-display text-4xl lg:text-6xl font-light text-ink mb-6 leading-[1.08] tracking-tight">
                  {tour.name}
                </h1>
                
                <p className="text-lg text-muted-foreground font-light leading-relaxed">
                  {tour.oneLiner || tour.blurb}
                </p>
              </div>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-6 py-6 border-y border-border/50">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground">
                    <Clock className="h-3.5 w-3.5 text-primary" /> Duration
                  </div>
                  <p className="font-medium text-ink text-base">{tour.duration}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground">
                    <Tag className="h-3.5 w-3.5 text-primary" /> Starting From
                  </div>
                  <p className="font-semibold text-primary-deep text-lg">{tour.from}</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground">
                    <Users className="h-3.5 w-3.5 text-primary" /> Tour Type
                  </div>
                  <p className="font-medium text-ink text-base">Private & Customized</p>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-muted-foreground">
                    <ShieldCheck className="h-3.5 w-3.5 text-primary" /> Guarantee
                  </div>
                  <p className="font-medium text-ink text-base">Licensed Operator</p>
                </div>
              </div>
              
              {/* CTAs */}
              <div className="space-y-4 pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-between rounded-full bg-emerald-600 px-8 py-4.5 text-sm font-semibold text-white shadow-warm hover:bg-emerald-700 hover:shadow-glow hover:-translate-y-0.5 transition-all group"
                >
                  <span className="flex items-center gap-2.5">
                    <MessageCircle className="h-5 w-5 fill-white/20" /> Book via WhatsApp
                  </span>
                  <div className="h-8 w-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </a>

                <Link
                  to="/contact"
                  search={{ subject: `Enquiry: ${tour.name}` }}
                  className="w-full inline-flex items-center justify-between rounded-full bg-ink px-8 py-4 text-sm font-semibold text-white hover:bg-primary-deep transition-all group"
                >
                  <span>Send Email Enquiry</span>
                  <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </Link>

                <p className="text-center text-[10px] uppercase tracking-widest text-muted-foreground font-medium pt-1">
                  100% Private • Flexible Cancellation • 24/7 Support
                </p>
              </div>
            </div>

            {/* Right Column: Content & Images */}
            <div className="lg:col-span-7 space-y-20 pb-20">
              {/* Hero Image */}
              <div className="relative group rounded-[2.5rem] overflow-hidden shadow-soft aspect-[4/3] md:aspect-[16/10]">
                 <img 
                   src={tour.image} 
                   alt={tour.name} 
                   className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-[2s] ease-out"
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-ink/50 via-transparent to-transparent opacity-60" />
                 <div className="absolute bottom-8 left-8 right-8 text-white">
                   <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold uppercase tracking-wider mb-2 inline-block">
                     {tour.duration} Journey
                   </span>
                   <p className="font-display text-2xl lg:text-3xl font-light">{tour.name}</p>
                 </div>
              </div>

              {/* Experience Overview */}
              <section id="about" className="max-w-3xl space-y-6">
                <h2 className="text-[10px] uppercase tracking-[0.3em] text-primary font-semibold flex items-center gap-2">
                  <span className="w-8 h-px bg-primary" /> The Experience
                </h2>
                <div className="prose prose-lg text-muted-foreground max-w-none font-light">
                  <p className="text-2xl leading-relaxed text-ink font-display italic">
                    "{tour.blurb}"
                  </p>
                  <p className="leading-relaxed text-base">
                    Extra Smile Tours crafts every journey with authentic care. Our professional drivers and local guides ensure you experience Morocco beyond standard tourist stops, connecting with local traditions, panoramic landscapes, and Berber hospitality.
                  </p>
                </div>
              </section>

              {/* Highlights */}
              <section id="highlights" className="bg-white rounded-3xl p-8 md:p-12 shadow-soft border border-border/40 space-y-8">
                <h2 className="font-display text-3xl font-light text-ink">Journey Highlights</h2>
                <div className="grid sm:grid-cols-2 gap-x-10 gap-y-6">
                  {tour.highlights.map((h: string, i: number) => (
                    <div key={i} className="flex gap-4 items-start">
                      <div className="h-6 w-6 rounded-full bg-primary/10 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="h-4 w-4 text-primary" />
                      </div>
                      <p className="text-foreground/90 font-light leading-relaxed text-sm md:text-base">{h}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Detailed Itinerary */}
              {tour.itinerary && tour.itinerary.length > 0 && (
                <section id="itinerary" className="space-y-8">
                  <h2 className="text-[10px] uppercase tracking-[0.3em] text-primary font-semibold flex items-center gap-2">
                    <span className="w-8 h-px bg-primary" /> Itinerary Schedule
                  </h2>
                  <div className="space-y-0 relative before:absolute before:inset-y-0 before:left-[11px] before:w-px before:bg-border/60">
                    {tour.itinerary.map((item: any, i: number) => (
                      <div key={i} className="relative flex gap-8 pb-12 last:pb-0 group">
                        <div className="relative mt-2 shrink-0">
                          <div className="h-6 w-6 rounded-full bg-sand border-2 border-white shadow-soft flex items-center justify-center z-10 relative group-hover:scale-125 transition-transform">
                            <div className="h-2 w-2 rounded-full bg-primary" />
                          </div>
                        </div>
                        <div className="bg-white rounded-2xl p-6 shadow-soft border border-border/30 w-full">
                          {item.time && (
                            <span className="text-[10px] uppercase tracking-widest text-primary font-bold mb-1 block">
                              {item.time}
                            </span>
                          )}
                          <h3 className="text-xl font-display text-ink mb-2">{item.activity}</h3>
                          <p className="text-muted-foreground font-light leading-relaxed text-sm">{item.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Inclusions & Exclusions */}
              <section id="inclusions" className="grid sm:grid-cols-2 gap-10 border-t border-border/50 pt-14">
                <div className="bg-emerald-50/40 rounded-3xl p-8 border border-emerald-100">
                  <h3 className="font-display text-xl font-medium text-emerald-950 mb-6 flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center">
                      <CheckCircle2 className="h-4 w-4 text-emerald-700" />
                    </div>
                    What's Included
                  </h3>
                  <ul className="space-y-3.5">
                    {(tour.inclusions || ["Private transportation", "Professional driver", "Bottled water"]).map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-emerald-900/80 font-light">
                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-600 mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-rose-50/40 rounded-3xl p-8 border border-rose-100">
                  <h3 className="font-display text-xl font-medium text-rose-950 mb-6 flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-rose-100 flex items-center justify-center">
                      <XCircle className="h-4 w-4 text-rose-700" />
                    </div>
                    What's Excluded
                  </h3>
                  <ul className="space-y-3.5">
                    {(tour.exclusions || ["Personal expenses", "Tips", "Monuments entrance fees"]).map((item: string, i: number) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-rose-900/80 font-light">
                        <div className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-2 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
              
              {/* FAQs */}
              {tour.faqs && tour.faqs.length > 0 && (
                <section id="faq" className="pt-10 border-t border-border/50 space-y-6">
                  <h2 className="text-[10px] uppercase tracking-[0.3em] text-primary font-semibold flex items-center gap-2">
                    <span className="w-8 h-px bg-primary" /> Frequently Asked Questions
                  </h2>
                  <div className="space-y-3">
                    {tour.faqs.map((faq: any, i: number) => (
                      <div key={i} className="bg-white rounded-2xl border border-border/40 overflow-hidden">
                        <button 
                          onClick={() => setOpenFaq(openFaq === i ? null : i)}
                          className="w-full flex items-center justify-between p-6 text-left hover:text-primary transition-colors group"
                        >
                          <span className="font-medium text-ink text-base group-hover:text-primary transition-colors">{faq.question}</span>
                          <ChevronDown className={`h-5 w-5 text-muted-foreground transition-transform duration-300 ${openFaq === i ? 'rotate-180 text-primary' : ''}`} />
                        </button>
                        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === i ? 'max-h-96 opacity-100 px-6 pb-6' : 'max-h-0 opacity-0'}`}>
                          <p className="text-muted-foreground font-light leading-relaxed text-sm pt-2 border-t border-border/30">
                            {faq.answer}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Related Tours */}
              {relatedTours.length > 0 && (
                <section className="pt-14 border-t border-border/50 space-y-8">
                  <h2 className="font-display text-3xl font-light text-ink">Similar Journeys</h2>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {relatedTours.map((rt) => (
                      <Link
                        key={rt.slug}
                        to="/tours/$slug"
                        params={{ slug: rt.slug }}
                        className="group bg-white rounded-2xl overflow-hidden border border-border/30 shadow-soft hover:shadow-warm transition-all flex flex-col justify-between"
                      >
                        <div className="aspect-[4/3] overflow-hidden relative">
                          <img src={rt.image} alt={rt.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                          <div className="absolute top-3 right-3 px-2.5 py-1 bg-ink/70 backdrop-blur-md text-white text-[10px] rounded-full font-medium">
                            {rt.from}
                          </div>
                        </div>
                        <div className="p-5 space-y-2">
                          <div className="text-[10px] uppercase tracking-wider text-primary font-semibold">{rt.duration}</div>
                          <h4 className="font-display text-lg font-medium text-ink group-hover:text-primary transition-colors line-clamp-2">{rt.name}</h4>
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
              )}

            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}
