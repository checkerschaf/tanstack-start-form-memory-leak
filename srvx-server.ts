import type { Register } from "@tanstack/react-start";
import type { RequestHandler } from "@tanstack/start-server-core";
import type { Server } from "srvx";
import { serve } from "srvx/node";
import { serveStatic } from "srvx/static";

const CLIENT_DIR = "./dist/client";
const SERVER_ENTRY = "./dist/server/server.js";

let server: Server | undefined;
const serverJs = (await import(SERVER_ENTRY)) as {
  default: {
    fetch: RequestHandler<Register>;
  };
};

export async function startServer() {
  server = serve({
    port: process.env.PORT || 3000,
    hostname: process.env.HOSTNAME || "0.0.0.0",
    fetch: serverJs.default.fetch,
    middleware: [
      serveStatic({
        dir: CLIENT_DIR,
      }),
    ],
    gracefulShutdown: false,
  });

  await server.ready();
  console.log(`Listening production server on ${server.url}`);
}

startServer().catch((e) => {
  console.error("Starting server failed", e);
  process.exit(1);
});
