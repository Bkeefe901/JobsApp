import "dotenv/config";
import { buildApp } from "./app";

async function start() {
  const app = buildApp();

  const port = process.env.PORT || 3001;

  try {
    await app.listen({ port, host: "0.0.0.0" });
    console.log(`Server running on http://localhost:${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

start();
