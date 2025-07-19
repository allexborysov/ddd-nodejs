import type { E, TE } from "../../shared/fp.js";
import type { StorageConnection } from "../../infrastructure/storage.js";
import type { ValidationErrorList } from "../../shared/validation.js";
import type { Income } from "../income.js";

export type RegisterIncomeWorkflow =
  (storageConnection: StorageConnection) =>
  (validateIncome: ValidateIncome) =>
  (saveIncomeToStorage: SaveIncomeToStorage) =>
  (unvalidatedIncome: UnvalidatedIncome) => TE.TaskEither<RegisterIncomeWorkflowError, Income>;

export type UnvalidatedIncome = Tag<Income, "unvalidated-income">;
export type RegisterIncomeWorkflowError = ValidationError | StorageError;

export type ValidateIncome = (unvalidated: UnvalidatedIncome) => E.Either<ValidationError, Income>;
export type ValidationError = Failure<'invalid-income', ValidationErrorList>

export type SaveIncomeToStorage =
  (storageConnection: StorageConnection) =>
  (income: Income) => TE.TaskEither<StorageError, Income>;
export type StorageError = Failure<'storage-error', never>
