// dev:    bun --hot index.ts
// prod:   NODE_ENV=production bun index.ts
// static: bun export.ts
import { makeRoutes } from "./routes";

const port = Number(process.env.PORT ?? 3340);
const hostname = process.env.HOST ?? "0.0.0.0";

const server = Bun.serve({
  hostname,
  port,
  routes: makeRoutes(),
  fetch: () => new Response("not found", { status: 404 }),
});

console.log(`ndd.st preview on http://localhost:${server.port} (bound to ${hostname}:${server.port})`);
