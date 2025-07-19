import { core, email, object } from "zod";
import { E } from "../shared/fp.js";

export type Email = Tag<string, "email">;
export type User = Tag<{ email: Email; }, "user">;

export const UserContact = object({
  email: email(),
} satisfies AnyValueRecord<User>)

export const makeUser = (from: unknown): E.Either<core.$ZodIssue[], User> => {
  const { success, error, data } = UserContact.safeParse(from);
  return success ? E.right(data as User) : E.left(error.issues);
};
