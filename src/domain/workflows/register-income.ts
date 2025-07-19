import type { E } from "../../shared/fp.js";
import type { Income } from "../income.js";

export type RegisterIncomeWorkflow = (
  validateIncome: ValidateIncome
) => (
  saveIncomeToStorage: SaveIncomeToStorage
) => (unvalidatedIncome: UnvalidatedIncome) => E.Either<RegisteredIncome, RegisterIncomeWorkflowError>;

type RegisterIncomeWorkflowError = Tag<ValidationError | StorageError, "register-income-workflow-error">;

type UnvalidatedIncome = Tag<Income, "unvalidated-income">;
type RegisteredIncome = Tag<Income, "registered-income">;

type ValidateIncome = (unvalidated: UnvalidatedIncome) => E.Either<Income, ValidationError>;
type ValidationError = Tag<"invalid-date" | "invalid-amount", "income-validation-error">;

type SaveIncomeToStorage = (storage: unknown) => (income: Income) => E.Either<Income, StorageError>;
type StorageError = Tag<unknown, "storage-error">;
