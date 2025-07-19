import { Hono } from "hono";
import { serve } from "@hono/node-server";
import { registerIncomeWorkflow, saveIncomeToStorage, validateIncome } from "./application/register-income.js";
import { E, pipe } from "./shared/fp.js";
import type { StorageConnection } from "./infrastructure/storage.js";

export const app = new Hono();

app.post("/income/register", async (c) => {
  try {
    const payload = await c.req.json();
    const storage = {} as StorageConnection;

    const workflow = registerIncomeWorkflow(storage)(validateIncome)(saveIncomeToStorage);
    const result = await workflow(payload)();

    return pipe(
      result,
      E.matchW(
        (failure) => c.json({ failure }),
        (registeredIncome) => c.json({ success: { registeredIncome } })
      )
    );
  } catch (error) {
    return c.json({ failure: { kind: "panic", meta: error } }, 500);
  }
});

serve({ fetch: app.fetch, port: 3000 });
