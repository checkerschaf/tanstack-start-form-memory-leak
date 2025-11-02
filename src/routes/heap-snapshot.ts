import { createFileRoute } from "@tanstack/react-router";
import type { Readable } from "node:stream";
import v8 from "node:v8";

function getHeapSnapshot() {
  return v8.getHeapSnapshot();
}

async function streamToBuffer(snapshot: Readable) {
  const chunks: Buffer[] = [];
  for await (const chunk of snapshot) {
    chunks.push(Buffer.from(chunk));
  }
  return Buffer.concat(chunks);
}

export const Route = createFileRoute("/heap-snapshot")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const snapshot = getHeapSnapshot();
        const fileName = `heap-snapshot-${new Date().toISOString()}.heapsnapshot`;

        return new Response(await streamToBuffer(snapshot), {
          headers: {
            "Content-Disposition": `attachment; filename="${fileName}"`,
            "Content-Type": "application/octet-stream",
          },
        });
      },
    },
  },
});
