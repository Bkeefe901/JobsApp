import Fastify from "fastify";
import dbPlugin from "./plugins/db";
import { jobRoutes } from "./routes/jobs";

export function buildApp() {
  const app = Fastify({
    logger: true,
  });

  app.register(dbPlugin);

  app.get("/health", async () => {
    return { status: "ok" };
  });

  app.register(jobRoutes, { prefix: "/api" });

  return app;
}
