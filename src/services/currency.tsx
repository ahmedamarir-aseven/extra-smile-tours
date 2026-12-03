import React, { createContext, useContext, useState, useEffect } from "react";

export type CurrencyCode = "EUR" | "USD" | "GBP" | "MAD";

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  label: string;
  rateFromEUR: number; // 1 EUR = rate
}

export const currencies: Record<CurrencyCode, CurrencyConfig> = {
  EUR: { code: "EUR", symbol: "€", label: "EUR (€)", rateFromEUR: 1.0 },
  USD: { code: "USD", symbol: "$", label: "USD ($)", rateFromEUR: 1.08 },
  GBP: { code: "GBP", symbol: "£", label: "GBP (£)", rateFromEUR: 0.85 },
  MAD: { code: "MAD", symbol: "DH", label: "MAD (DH)", rateFromEUR: 10.8 },
};

interface CurrencyContextType {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  formatPrice: (eurAmount: number | string) => string;
  convertPrice: (eurAmount: number) => number;
  currentCurrency: CurrencyConfig;
}

const CurrencyContext = createContext<CurrencyContextType>({
  currency: "EUR",
  setCurrency: () => {},
  formatPrice: (amount) => `€${amount}`,
  convertPrice: (amount) => amount,
  currentCurrency: currencies.EUR,
});

export const CURRENCY_STORAGE_KEY = "est_preferred_currency";

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem(CURRENCY_STORAGE_KEY);
      if (saved && ["EUR", "USD", "GBP", "MAD"].includes(saved)) {
        return saved as CurrencyCode;
      }
    }
    return "EUR";
  });

  const setCurrency = (c: CurrencyCode) => {
    setCurrencyState(c);
    if (typeof window !== "undefined") {
      localStorage.setItem(CURRENCY_STORAGE_KEY, c);
    }
  };

  const convertPrice = (eurAmount: number): number => {
    const rate = currencies[currency].rateFromEUR;
    return Math.round(eurAmount * rate);
  };

  const formatPrice = (rawAmount: number | string): string => {
    if (typeof rawAmount === "string") {
      const numMatch = rawAmount.replace(/,/g, "").match(/\d+/);
      if (!numMatch) return rawAmount;
      const eurNum = parseInt(numMatch[0], 10);
      const converted = convertPrice(eurNum);
      const formatted = converted.toLocaleString("en-US");
      const cfg = currencies[currency];
      return currency === "MAD" ? `${formatted} DH` : `${cfg.symbol}${formatted}`;
    }
    const converted = convertPrice(rawAmount);
    const formatted = converted.toLocaleString("en-US");
    const cfg = currencies[currency];
    return currency === "MAD" ? `${formatted} DH` : `${cfg.symbol}${formatted}`;
  };

  return (
    <CurrencyContext.Provider
      value={{
        currency,
        setCurrency,
        formatPrice,
        convertPrice,
        currentCurrency: currencies[currency],
      }}
    >
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  return useContext(CurrencyContext);
}
