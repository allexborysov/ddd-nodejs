import { O } from "../shared/fp.js";

export type Currency = Tag<"USD" | "EUR" | "PLN", "currency">;

export const CURRENCY = { USD: "USD" as Currency, EURO: "EUR" as Currency, PLN: "PLN" as Currency } as const;

export const makeCurrency = (from: string): O.Option<Currency> => {
  return O.some(CURRENCY[from as keyof typeof CURRENCY]);
};
