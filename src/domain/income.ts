import z from "zod";
import { O } from "../shared/fp.js";

export type IncomeDate = Tag<ISOString, "income-date">;
export type IncomeAmount = Tag<number, "income-amount">;
export type IncomeSource = Tag<string, "income-source">;

export type Income = Tag<{ date: IncomeDate; amount: IncomeAmount; source: IncomeSource }, "income">;

export const makeIncomeDate = (from: ISOString): O.Option<IncomeDate> => {
  const contract = z.date();
  return O.some(contract.safeParse(from).data?.toISOString() as IncomeDate);
};

export const makeIncomeAmount = (from: number): O.Option<IncomeAmount> => {
  const contract = z.number().positive();
  return O.some(contract.safeParse(from).data as IncomeAmount);
};

export const makeIncomeSource = (from: string): O.Option<IncomeSource> => {
  const contract = z.string().min(2);
  return O.some(contract.safeParse(from).data as IncomeSource);
};

export const makeIncome = (date: IncomeDate, amount: IncomeAmount, source: IncomeSource) => {
  return { date, amount, source };
};
