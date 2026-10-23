import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { imagetools } from "vite-imagetools";

// On Vercel, /api/*.js run as serverless functions. Locally, this mounts the
// same handler on the dev and preview servers so the contact form works there
// too. Put RESEND_API_KEY / CONTACT_TO_EMAIL in .env.local (gitignored).
function localApi() {
  const mount = (server, load) => {
    server.middlewares.use("/api/contact", async (req, res) => {
      if (req.method !== "POST") {
        res.statusCode = 405;
        return res.end();
      }
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const { POST } = await load();
      const response = await POST(
        new Request("http://localhost/api/contact", {
          method: "POST",
          headers: { "content-type": req.headers["content-type"] ?? "application/json" },
          body: Buffer.concat(chunks),
        })
      );
      res.statusCode = response.status;
      response.headers.forEach((value, key) => res.setHeader(key, value));
      res.end(await response.text());
    });
  };

  return {
    name: "local-api",
    config(_, { mode }) {
      // Expose non-VITE_ vars (the Resend key) to the handler only — never to the client bundle.
      for (const [k, v] of Object.entries(loadEnv(mode, process.cwd(), ""))) process.env[k] ??= v;
    },
    configureServer(server) {
      mount(server, () => server.ssrLoadModule("/api/contact.js"));
    },
    configurePreviewServer(server) {
      mount(server, () => import("./api/contact.js"));
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), imagetools(), localApi()],
  base: "/",
});
