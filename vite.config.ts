import { globalAgent as httpsAgent } from "node:https";
import { defineConfig, type ProxyOptions } from "vite";
import preact from "@preact/preset-vite";

const desktopUserAgent = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36";

function portalProxy(target: string, pathPrefix: string): ProxyOptions {
  const upstream = new URL(target);
  return {
    target,
    agent: httpsAgent,
    changeOrigin: true,
    secure: true,
    headers: { "user-agent": desktopUserAgent },
    cookieDomainRewrite: { "*": "" },
    cookiePathRewrite: { "/": `${pathPrefix}/` },
    rewrite: (path: string) => path.replace(new RegExp(`^${pathPrefix}`), "") || "/",
    configure(proxy) {
      proxy.on("proxyRes", (response, request) => {
        const { location } = response.headers;
        if (!location) return;

        try {
          const destination = new URL(location, new URL(request.url || "/", upstream));
          if (destination.origin === upstream.origin) {
            response.headers.location = `${pathPrefix}${destination.pathname}${destination.search}${destination.hash}`;
          }
        } catch {
          // Leave invalid redirect locations for the browser to handle.
        }
      });
    },
  };
}

export default defineConfig({
  base: "./",
  plugins: [preact()],
  server: {
    proxy: {
      "/portal/niceair": portalProxy("https://niceair.paperlessfbo.com", "/portal/niceair"),
      "/portal/squadron2": portalProxy("https://scheduler.squadron2.com", "/portal/squadron2"),
      "/portal/advantage": portalProxy("https://advantage.paperlessfbo.com", "/portal/advantage"),
      "/portal/aerodynamic": portalProxy("https://aerod.paperlessfbo.com", "/portal/aerodynamic"),
    },
  },
});
