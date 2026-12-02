import { useState } from "react";
import { 
  Sparkles, 
  Check, 
  ChevronDown, 
  ChevronUp, 
  SlidersHorizontal,
  Info
} from "lucide-react";
import { 
  getTourCustomizationConfig, 
  CustomizationSection, 
  CustomOptionItem 
} from "@/data/tourCustomizations";

interface TourCustomizerProps {
  tour?: {
    slug?: string;
    name?: string;
    category?: string;
    duration?: string;
  };
  values: Record<string, string | string[]>;
  onChange: (sectionId: string, value: string | string[]) => void;
}

export function TourCustomizer({ tour, values, onChange }: TourCustomizerProps) {
  const config = getTourCustomizationConfig(tour);
  const [isOpen, setIsOpen] = useState(true);

  if (!config.sections || config.sections.length === 0) {
    return null;
  }

  const handleCheckboxToggle = (sectionId: string, optionId: string) => {
    const current = (values[sectionId] as string[]) || [];
    const exists = current.includes(optionId);
    const updated = exists
      ? current.filter((id) => id !== optionId)
      : [...current, optionId];
    onChange(sectionId, updated);
  };

  return (
    <div className="rounded-2xl border border-primary/30 bg-[#FAF8F5] p-5 sm:p-6 space-y-5 transition-all shadow-2xs">
      <div 
        onClick={() => setIsOpen(!isOpen)} 
        className="flex items-center justify-between cursor-pointer select-none group"
      >
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-primary/20 text-primary-deep flex items-center justify-center font-bold">
            <SlidersHorizontal className="h-4 w-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-base font-semibold text-ink group-hover:text-primary-deep transition-colors">
                Customize Your Journey
              </span>
              <span className="text-[10px] font-semibold uppercase tracking-wider bg-primary/15 text-primary-deep px-2 py-0.5 rounded-full border border-primary/25 flex items-center gap-1">
                <Sparkles className="h-2.5 w-2.5" /> Tailor-Made
              </span>
            </div>
            <p className="text-xs text-muted-foreground font-light">
              Personalize camp style, departure timing, activities & dietary preferences
            </p>
          </div>
        </div>
        <button 
          type="button" 
          className="text-muted-foreground hover:text-ink transition-colors p-1"
          aria-label={isOpen ? "Collapse options" : "Expand options"}
        >
          {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>
      </div>

      {isOpen && (
        <div className="space-y-6 pt-2 border-t border-border/40">
          {config.sections.map((section: CustomizationSection) => (
            <div key={section.id} className="space-y-2.5">
              <div className="flex items-baseline justify-between gap-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-ink block">
                  {section.title}
                </label>
                {section.subtitle && (
                  <span className="text-[11px] text-muted-foreground hidden sm:inline">
                    {section.subtitle}
                  </span>
                )}
              </div>

              {/* RADIO BUTTONS (CARD STYLE) */}
              {section.type === "radio" && (
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {section.options.map((opt: CustomOptionItem) => {
                    const isSelected = (values[section.id] || section.defaultValue) === opt.id;
                    return (
                      <div
                        key={opt.id}
                        onClick={() => onChange(section.id, opt.id)}
                        className={`p-3.5 rounded-xl border text-left cursor-pointer transition-all flex flex-col justify-between ${
                          isSelected
                            ? "bg-white border-primary shadow-2xs ring-1 ring-primary/40"
                            : "bg-white/60 border-border/60 hover:bg-white hover:border-border"
                        }`}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-1.5">
                            <span className="text-xs font-semibold text-ink line-clamp-1">
                              {opt.label}
                            </span>
                            {opt.badge && (
                              <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full whitespace-nowrap shrink-0 ${
                                isSelected 
                                  ? "bg-primary/20 text-primary-deep font-semibold" 
                                  : "bg-muted text-muted-foreground"
                              }`}>
                                {opt.badge}
                              </span>
                            )}
                          </div>
                          {opt.description && (
                            <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-2">
                              {opt.description}
                            </p>
                          )}
                        </div>

                        {opt.priceNote && (
                          <div className="mt-2 text-[10px] font-semibold text-emerald-700 flex items-center gap-1">
                            <Check className="h-3 w-3" /> {opt.priceNote}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* CHECKBOXES (ADD-ONS STYLE) */}
              {section.type === "checkbox" && (
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {section.options.map((opt: CustomOptionItem) => {
                    const currentValues = (values[section.id] as string[]) || (section.defaultValue as string[]) || [];
                    const isChecked = currentValues.includes(opt.id);
                    return (
                      <div
                        key={opt.id}
                        onClick={() => handleCheckboxToggle(section.id, opt.id)}
                        className={`p-3 rounded-xl border text-left cursor-pointer transition-all flex items-start gap-3 ${
                          isChecked
                            ? "bg-white border-emerald-500/50 shadow-2xs"
                            : "bg-white/60 border-border/60 hover:bg-white hover:border-border"
                        }`}
                      >
                        <div
                          className={`h-4 w-4 rounded mt-0.5 flex items-center justify-center shrink-0 border transition-all ${
                            isChecked
                              ? "bg-emerald-600 border-emerald-600 text-white"
                              : "border-border bg-white"
                          }`}
                        >
                          {isChecked && <Check className="h-3 w-3 stroke-[3]" />}
                        </div>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-xs font-medium text-ink">
                              {opt.label}
                            </span>
                            {opt.badge && (
                              <span className="text-[9px] font-semibold uppercase px-1.5 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                                {opt.badge}
                              </span>
                            )}
                          </div>
                          {opt.description && (
                            <p className="text-[11px] text-muted-foreground line-clamp-2">
                              {opt.description}
                            </p>
                          )}
                          {opt.priceNote && (
                            <span className="text-[10px] font-medium text-primary-deep block">
                              {opt.priceNote}
                            </span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* SELECT DROPDOWNS */}
              {section.type === "select" && (
                <select
                  value={(values[section.id] as string) || (section.defaultValue as string) || ""}
                  onChange={(e) => onChange(section.id, e.target.value)}
                  className="w-full rounded-full border border-border/70 bg-white px-4 py-2.5 text-xs font-medium text-ink focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all shadow-2xs cursor-pointer"
                >
                  {section.options.map((opt: CustomOptionItem) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              )}
            </div>
          ))}

          <div className="rounded-xl bg-amber-500/10 border border-amber-500/20 p-3 flex items-start gap-2.5 text-[11px] text-amber-900">
            <Info className="h-4 w-4 shrink-0 text-amber-700 mt-0.5" />
            <span>
              All customizations are completely flexible. Our Marrakech reservation concierge will confirm your choices and driver timing right after submission with zero obligation.
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
