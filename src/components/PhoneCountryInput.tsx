import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Globe, Search, X } from "lucide-react";
import type { LanguageCode } from "@/services/translations";
import { ALL_COUNTRY_DIAL_OPTIONS, type CountryDialOption } from "@/data/countryDialCodes";

export type { CountryDialOption };

const searchPlaceholderByLang: Record<LanguageCode, string> = {
  EN: "Write code (+212) or country...",
  FR: "Indicatif (+33) ou pays...",
  ES: "Código (+34) o país...",
  AR: "أدخل الرمز (+212) أو البلد...",
};

const CUSTOM_SVG_ISOS = new Set([
  "MA", "FR", "IT", "IE", "BE", "ES", "DE", "NL", "AT", "PL",
  "CH", "PT", "GB", "US", "CA", "SE", "NO", "DK", "AU", "NZ",
  "AE", "SA", "QA", "BR", "MX", "JP", "KR",
]);

function CdnCountryFlag({ iso, name, className }: { iso: string; name: string; className: string }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        className="inline-flex items-center justify-center w-5 h-3.5 rounded-[2px] bg-muted text-[9px] font-bold text-ink/70 shrink-0"
        aria-hidden="true"
      >
        {iso}
      </span>
    );
  }

  return (
    <img
      src={`https://flagcdn.com/w40/${iso.toLowerCase()}.png`}
      alt={name}
      loading="lazy"
      width={20}
      height={14}
      onError={() => setFailed(true)}
      className={`${className} object-cover`}
    />
  );
}

export function CountryFlagIcon({
  iso,
  name = iso,
  className = "w-5 h-3.5 rounded-[2px] shrink-0 shadow-[0_0_0_1px_rgba(0,0,0,0.08)]",
}: {
  iso: string;
  name?: string;
  className?: string;
}) {
  if (!CUSTOM_SVG_ISOS.has(iso)) {
    return <CdnCountryFlag iso={iso} name={name} className={className} />;
  }

  switch (iso) {
    case "MA":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#C1272D" />
          <path
            d="M12 4.1l1.15 3.55h3.73l-3.02 2.19 1.15 3.56L12 11.21 8.99 13.4l1.15-3.56-3.02-2.19h3.73z"
            fill="none"
            stroke="#006233"
            strokeWidth="1.05"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "FR":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="8" height="16" fill="#0055A4" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#EF4135" />
        </svg>
      );
    case "IT":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="8" height="16" fill="#009246" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#CE2B37" />
        </svg>
      );
    case "IE":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="8" height="16" fill="#169B62" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#FF883E" />
        </svg>
      );
    case "BE":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="8" height="16" fill="#18181B" />
          <rect x="8" width="8" height="16" fill="#FAE042" />
          <rect x="16" width="8" height="16" fill="#ED2939" />
        </svg>
      );
    case "ES":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#AA151B" />
          <rect y="4" width="24" height="8" fill="#F1BF00" />
          <rect x="5" y="6" width="2.4" height="4" rx="0.5" fill="#AA151B" />
        </svg>
      );
    case "DE":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="5.33" fill="#18181B" />
          <rect y="5.33" width="24" height="5.34" fill="#DD0000" />
          <rect y="10.67" width="24" height="5.33" fill="#FFCE00" />
        </svg>
      );
    case "NL":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="5.33" fill="#AE1C28" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#21468B" />
        </svg>
      );
    case "AT":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="5.33" fill="#ED2939" />
          <rect y="5.33" width="24" height="5.34" fill="#FFFFFF" />
          <rect y="10.67" width="24" height="5.33" fill="#ED2939" />
        </svg>
      );
    case "PL":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="8" fill="#FFFFFF" />
          <rect y="8" width="24" height="8" fill="#DC143C" />
        </svg>
      );
    case "CH":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#D52B1E" />
          <rect x="10.5" y="3.5" width="3" height="9" fill="#FFFFFF" />
          <rect x="7.5" y="6.5" width="9" height="3" fill="#FFFFFF" />
        </svg>
      );
    case "PT":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="9.5" height="16" fill="#006600" />
          <rect x="9.5" width="14.5" height="16" fill="#FF0000" />
          <circle cx="9.5" cy="8" r="2.6" fill="#FFCC00" />
        </svg>
      );
    case "GB":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0l24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
          <path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.6" />
          <path d="M12 0v16M0 8h24" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="3" />
        </svg>
      );
    case "US":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect width="24" height="2.3" fill="#B22234" />
          <rect y="4.6" width="24" height="2.3" fill="#B22234" />
          <rect y="9.2" width="24" height="2.3" fill="#B22234" />
          <rect y="13.7" width="24" height="2.3" fill="#B22234" />
          <rect width="11" height="8.8" fill="#3C3B6E" />
        </svg>
      );
    case "CA":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="6" height="16" fill="#FF0000" />
          <rect x="6" width="12" height="16" fill="#FFFFFF" />
          <rect x="18" width="6" height="16" fill="#FF0000" />
          <path d="M12 3.8l1.2 2.8 2.4-.5-.9 2.4 1.6 1-2.5.4.3 2.3H9.9l.3-2.3-2.5-.4 1.6-1-.9-2.4 2.4.5z" fill="#FF0000" />
        </svg>
      );
    case "SE":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#006AA7" />
          <rect x="7" width="3" height="16" fill="#FECC00" />
          <rect y="6.5" width="24" height="3" fill="#FECC00" />
        </svg>
      );
    case "NO":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#BA0C2F" />
          <rect x="6.5" width="4" height="16" fill="#FFFFFF" />
          <rect y="6" width="24" height="4" fill="#FFFFFF" />
          <rect x="7.5" width="2" height="16" fill="#00205B" />
          <rect y="7" width="24" height="2" fill="#00205B" />
        </svg>
      );
    case "DK":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#C60C30" />
          <rect x="7" width="2.8" height="16" fill="#FFFFFF" />
          <rect y="6.6" width="24" height="2.8" fill="#FFFFFF" />
        </svg>
      );
    case "AU":
    case "NZ":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <rect width="11" height="8" fill="#012169" />
          <path d="M5.5 0v8M0 4h11" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M5.5 0v8M0 4h11" stroke="#C8102E" strokeWidth="1.2" />
          <circle cx="17.5" cy="5.5" r="1" fill="#FFFFFF" />
          <circle cx="19" cy="11" r="1.1" fill="#FFFFFF" />
          <circle cx="15" cy="12" r="0.9" fill="#FFFFFF" />
        </svg>
      );
    case "AE":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="6" height="16" fill="#FF0000" />
          <rect x="6" width="18" height="5.33" fill="#00732F" />
          <rect x="6" y="5.33" width="18" height="5.34" fill="#FFFFFF" />
          <rect x="6" y="10.67" width="18" height="5.33" fill="#18181B" />
        </svg>
      );
    case "SA":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#006C35" />
          <rect x="5.5" y="10.2" width="13" height="1.4" rx="0.7" fill="#FFFFFF" />
          <rect x="6.5" y="5" width="11" height="3.2" rx="1" fill="#FFFFFF" opacity="0.85" />
        </svg>
      );
    case "QA":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#8D1B3D" />
          <polygon points="0,0 7,0 9,2 7,4 9,6 7,8 9,10 7,12 9,14 7,16 0,16" fill="#FFFFFF" />
        </svg>
      );
    case "BR":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#009C3B" />
          <polygon points="12,2 21,8 12,14 3,8" fill="#FFDF00" />
          <circle cx="12" cy="8" r="3" fill="#002776" />
        </svg>
      );
    case "MX":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="8" height="16" fill="#006847" />
          <rect x="8" width="8" height="16" fill="#FFFFFF" />
          <rect x="16" width="8" height="16" fill="#CE1126" />
          <circle cx="12" cy="8" r="1.7" fill="#8C6239" />
        </svg>
      );
    case "JP":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="4.2" fill="#BC002D" />
        </svg>
      );
    case "KR":
      return (
        <svg viewBox="0 0 24 16" className={className} aria-hidden="true">
          <rect width="24" height="16" fill="#FFFFFF" />
          <circle cx="12" cy="8" r="3.6" fill="#CD2E3A" />
          <path d="M8.4 8a3.6 3.6 0 0 0 7.2 0" fill="#0047A0" />
        </svg>
      );
    default:
      return <Globe className="w-4 h-4 text-muted-foreground shrink-0" aria-hidden="true" />;
  }
}

function getDefaultCountryForLang(lang: LanguageCode): CountryDialOption {
  const map: Record<LanguageCode, string> = {
    EN: "GB",
    FR: "FR",
    ES: "ES",
    AR: "MA",
  };
  return (
    ALL_COUNTRY_DIAL_OPTIONS.find((c) => c.iso === map[lang]) ||
    ALL_COUNTRY_DIAL_OPTIONS[0]
  );
}

interface PhoneCountryInputProps {
  id?: string;
  name?: string;
  required?: boolean;
  value: string;
  onChange: (fullPhone: string) => void;
  language?: LanguageCode;
  variant?: "contact" | "compact";
}

export function PhoneCountryInput({
  id = "phone",
  name = "phone",
  required = false,
  value,
  onChange,
  language = "EN",
  variant = "contact",
}: PhoneCountryInputProps) {
  const [selectedCountry, setSelectedCountry] = useState<CountryDialOption>(() =>
    getDefaultCountryForLang(language),
  );
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const codeSearchInputRef = useRef<HTMLInputElement>(null);
  const phoneNumberInputRef = useRef<HTMLInputElement>(null);

  const localNumber = useMemo(() => {
    const trimmed = value.trimStart();
    if (!trimmed) return "";
    if (trimmed.startsWith(selectedCountry.dial)) {
      return trimmed.slice(selectedCountry.dial.length).trimStart();
    }
    return value;
  }, [value, selectedCountry.dial]);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const filteredCountries = useMemo(() => {
    const raw = query.trim().toLowerCase();
    if (!raw) return ALL_COUNTRY_DIAL_OPTIONS;

    const cleanDigits = raw.replace(/^\+/, "");
    const matches = ALL_COUNTRY_DIAL_OPTIONS.filter(
      (c) =>
        c.name.toLowerCase().includes(raw) ||
        c.iso.toLowerCase().includes(raw) ||
        c.dial.toLowerCase().includes(raw) ||
        (cleanDigits.length > 0 && c.dial.slice(1).includes(cleanDigits)),
    );

    // Put exact dial-code matches (e.g. "212" or "+212") right at the top
    return matches.sort((a, b) => {
      const aDial = a.dial.slice(1);
      const bDial = b.dial.slice(1);
      const aExact = cleanDigits && aDial === cleanDigits ? 0 : aDial.startsWith(cleanDigits) ? 1 : 2;
      const bExact = cleanDigits && bDial === cleanDigits ? 0 : bDial.startsWith(cleanDigits) ? 1 : 2;
      if (aExact !== bExact) return aExact - bExact;
      return a.name.localeCompare(b.name);
    });
  }, [query]);

  const handleSelectCountry = (country: CountryDialOption) => {
    setSelectedCountry(country);
    setOpen(false);
    setQuery("");
    if (localNumber.trim()) {
      onChange(`${country.dial} ${localNumber.trimStart()}`);
    }
    phoneNumberInputRef.current?.focus();
  };

  const handleNumberChange = (nextLocal: string) => {
    const clean = nextLocal.trimStart();
    if (clean.startsWith("+") && clean.length >= 2) {
      const matched = [...ALL_COUNTRY_DIAL_OPTIONS]
        .sort((a, b) => b.dial.length - a.dial.length)
        .find((c) => clean.startsWith(c.dial));
      if (matched) {
        setSelectedCountry(matched);
      }
      onChange(clean);
      return;
    }

    if (!nextLocal.trim()) {
      onChange("");
    } else {
      onChange(`${selectedCountry.dial} ${nextLocal}`);
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && filteredCountries.length > 0) {
      e.preventDefault();
      handleSelectCountry(filteredCountries[0]);
    }
  };

  const isCompact = variant === "compact";

  return (
    <div ref={containerRef} dir="ltr" className="relative">
      <div
        className={`flex items-stretch transition-all ${
          isCompact
            ? "rounded-xl border border-border bg-background focus-within:ring-2 focus-within:ring-primary/40"
            : "rounded-2xl border border-border/80 bg-[#FAF8F5] focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/30"
        }`}
      >
        {/* Flag button + inline writable code-search input */}
        <div
          className={`flex items-center gap-1.5 border-r border-border/60 shrink-0 transition-colors ${
            isCompact ? "pl-2.5 pr-1.5 rounded-l-xl" : "pl-3 pr-2 rounded-l-2xl"
          } ${open ? "bg-black/[0.03]" : "hover:bg-black/[0.02]"}`}
        >
          <button
            type="button"
            onClick={() => {
              const nextOpen = !open;
              setOpen(nextOpen);
              if (nextOpen) {
                setTimeout(() => codeSearchInputRef.current?.focus(), 0);
              }
            }}
            aria-label="Open country list"
            className="flex items-center gap-1 cursor-pointer py-1 shrink-0"
          >
            <CountryFlagIcon iso={selectedCountry.iso} name={selectedCountry.name} />
          </button>

          <input
            ref={codeSearchInputRef}
            type="text"
            inputMode="text"
            aria-label="Country code search"
            value={open ? query : selectedCountry.dial}
            placeholder={selectedCountry.dial}
            onFocus={() => {
              setOpen(true);
              setQuery("");
            }}
            onChange={(e) => {
              setOpen(true);
              setQuery(e.target.value);
            }}
            onKeyDown={handleSearchKeyDown}
            className={`bg-transparent font-semibold text-ink tabular-nums focus:outline-none placeholder:text-ink/55 ${
              isCompact ? "w-[48px] text-xs py-2.5" : "w-[56px] text-sm py-3"
            }`}
          />

          <button
            type="button"
            onClick={() => {
              const nextOpen = !open;
              setOpen(nextOpen);
              if (nextOpen) {
                setTimeout(() => codeSearchInputRef.current?.focus(), 0);
              } else {
                setQuery("");
              }
            }}
            aria-expanded={open}
            aria-label="Select country code"
            className="p-0.5 text-muted-foreground hover:text-ink cursor-pointer"
          >
            <ChevronDown className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Main phone number field */}
        <input
          ref={phoneNumberInputRef}
          id={id}
          name={name}
          type="tel"
          required={required}
          value={localNumber}
          onChange={(e) => handleNumberChange(e.target.value)}
          placeholder={selectedCountry.sample || "612 345 678"}
          className={`w-full min-w-0 bg-transparent text-ink focus:outline-none placeholder:text-muted-foreground/70 ${
            isCompact ? "px-3 py-2.5 text-xs rounded-r-xl" : "px-3.5 py-3 text-sm rounded-r-2xl"
          }`}
        />
      </div>

      {open && (
        <div className="absolute left-0 right-0 z-50 mt-1.5 rounded-2xl bg-white border border-border shadow-xl overflow-hidden">
          <div className="p-2.5 border-b border-border/60 flex items-center gap-2 bg-[#FAF8F5]">
            <Search className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              placeholder={searchPlaceholderByLang[language]}
              className="w-full bg-transparent text-xs text-ink focus:outline-none placeholder:text-muted-foreground"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="p-0.5 text-muted-foreground hover:text-ink cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <ul className="max-h-60 overflow-y-auto py-1">
            {filteredCountries.length === 0 ? (
              <li className="px-3.5 py-2.5 text-xs text-muted-foreground">No matching country</li>
            ) : (
              filteredCountries.map((country) => {
                const isSelected = country.iso === selectedCountry.iso;
                return (
                  <li key={country.iso}>
                    <button
                      type="button"
                      onClick={() => handleSelectCountry(country)}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2 text-left text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#E9F9F0] text-[#007E50] font-semibold"
                          : "hover:bg-muted/60 text-ink"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <CountryFlagIcon iso={country.iso} name={country.name} />
                        <span className="truncate">{country.name}</span>
                      </span>
                      <span className="font-semibold tabular-nums text-muted-foreground shrink-0">
                        {country.dial}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
