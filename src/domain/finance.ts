import {union, literal, core} from 'zod'
import { E } from '../shared/fp.js';

export type Currency = Tag<"USD" | "EUR" | "PLN", "currency">;
export const CURRENCY = { USD: "USD" as Currency, EURO: "EUR" as Currency, PLN: "PLN" as Currency } as const;

export const CurrencyContract = union([
  literal('USD'),
  literal('EUR'),
  literal('PLN'),
])

export const makeCurrency = (from: unknown): E.Either<core.$ZodIssue[], Currency> => {
  const { success, error, data } = CurrencyContract.safeParse(from);
  return success ? E.right(data as Currency) : E.left(error.issues);
};
