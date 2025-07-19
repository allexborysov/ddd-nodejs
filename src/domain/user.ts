import z from "zod";
import { O } from "../shared/fp.js";
import type { Currency } from "./finance.js";

export type Email = Tag<string, "email">;
export type User = Tag<{ email: Email; currency: Currency }, "user">;

export const makeEmail = (from: string): O.Option<Email> => {
  const contract = z.email();
  return O.some(contract.safeParse(from).data as Email);
};

export const makeUser = (email: Email, currency: Currency): User => {
  return { email, currency } as User;
};
