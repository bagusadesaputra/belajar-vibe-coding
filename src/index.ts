import { sql } from "drizzle-orm";
import { Elysia } from "elysia";
import { db } from "./db";

const port = Number(process.env.PORT ?? 3000);

export const app = new Elysia()
  .get("/", () => ({
    status: "ok",
    message: "ElysiaJS + Drizzle + MySQL server is running",
  }))
  .get("/health", async ({ set }) => {
    try {
      await db.execute(sql`SELECT 1`);
      return {
        status: "ok",
        database: "connected",
      };
    } catch {
      set.status = 503;
      return {
        status: "error",
        database: "disconnected",
      };
    }
  })
  .listen(port);

console.log(
  `Server is running at http://${app.server?.hostname}:${app.server?.port}`,
);

export type App = typeof app;
