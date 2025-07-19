import type {  RegisterIncomeWorkflow, SaveIncomeToStorage, ValidateIncome  } from "../domain/workflows/register-income.js";
import { makeIncome } from "../domain/income.js";
import { E, pipe, TE } from "../shared/fp.js";

export const registerIncomeWorkflow: RegisterIncomeWorkflow =
  (storageConnection) => (validateIncome) => (saveIncomeToStorage) => (unvalidatedIncome) => {
    const _saveIncomeToStorage = saveIncomeToStorage(storageConnection);
    return pipe(
      unvalidatedIncome,
      validateIncome,
      TE.fromEither,
      TE.flatMap(_saveIncomeToStorage),
    );
  };

export const validateIncome: ValidateIncome = (unvalidated) =>
  pipe(unvalidated, makeIncome, E.mapLeft((issues) => ({ kind: 'invalid-income', meta: issues })));

export const saveIncomeToStorage: SaveIncomeToStorage = (storageConnection) => (income) => {
  console.log(storageConnection);
  return TE.of(income);
}
