import { core, iso, number, string, object } from "zod";
import { E } from "../shared/fp.js";

export type IncomeDate = Tag<ISOString, "income-date">;
export type IncomeAmount = Tag<number, "income-amount">;
export type IncomeSource = Tag<string, "income-source">;

export type Income = Tag<{ date: IncomeDate; amount: IncomeAmount; source: IncomeSource }, "income">;
export type UnvalidatedIncome = Tag<Income, "unvalidated-income">;

export const IncomeContract = object({
  date: iso.datetime(),
  amount: number().positive(),
  source: string().min(2)
} satisfies AnyValueRecord<Income>);

export const makeIncome = (from: unknown): E.Either<core.$ZodIssue[], Income> => {
  const { success, error, data } = IncomeContract.safeParse(from);
  return success ? E.right(data as Income) : E.left(error.issues);
};
