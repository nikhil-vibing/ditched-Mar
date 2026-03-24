import { isRouteErrorResponse, Links, Meta, Outlet, redirect, Scripts, ScrollRestoration } from "react-router";

import type { Route } from "./+types/root";
import "./css/app.css";
import { QueryClientProvider } from "@tanstack/react-query";
import { query_client } from "./lib/query_client";
import { QueryMemberMe } from "./services/queries/member";
import { QueryBrandDetails, QueryPlatformSettings } from "./services/queries/settings";
import { useAuthStore } from "./lib/stores/auth";
import { useSocketStore } from "./lib/stores/socket_io";
import { applyTheme } from "./lib/theme";
import { Toaster } from "sonner";
import "./css/shadows.css";
import "react-photo-view/dist/react-photo-view.css";
import { Asset } from "./lib/assets";

export const links: Route.LinksFunction = () => [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
            rel: "preconnect",
            href: "https://fonts.gstatic.com",
            crossOrigin: "anonymous",
      },
      {
            rel: "stylesheet",
            href: "https://fonts.googleapis.com/css2?family=Inter:ital,opsz,wght@0,14..32,100..900;1,14..32,100..900&display=swap",
      },
];

export function Layout({ children }: { children: React.ReactNode }) {
      return (
            <html lang="en" className="dark">
                  <head>
                        <meta charSet="utf-8" />
                        <meta name="viewport" content="width=device-width, initial-scale=1" />
                        <Meta />
                        <Links />
                  </head>
                  <body>
                        <QueryClientProvider client={query_client}>{children}</QueryClientProvider>
                        <ScrollRestoration />
                        <Scripts />
                        <Toaster />
                  </body>
            </html>
      );
}

// -------- Domain not configured page --------
export function DomainNotConfiguredPage() {
      return (
            <main className="min-h-screen flex items-center justify-center px-4">
                  <div className="text-center space-y-3">
                        <h1 className="text-4xl font-bold">404</h1>
                        <h2 className="text-xl font-semibold">Page Not Found</h2>
                        <p className="text-sm text-neutral-500">The page you are looking for doesn’t exist or has been moved.</p>
                  </div>
            </main>
      );
}

// NOTE: this runs before any other loader
export async function clientLoader({ request }: Route.ClientLoaderArgs) {
      // TEMP: bypass API calls for frontend-only testing
      return null;

      const url = new URL(request.url);
      const pathname = url.pathname;

      // Loading favicon, meta_title and description
      const brand_details = await query_client.fetchQuery(QueryBrandDetails());

      if (brand_details?.fav_key) {
            const faviconUrl = Asset.get_favicon(brand_details.platform_id, brand_details.fav_key);

            if (faviconUrl) {
                  let favicon = document.querySelector("link[rel~='icon']") as HTMLLinkElement | null;

                  if (!favicon) {
                        favicon = document.createElement("link") as HTMLLinkElement;
                        document.head.appendChild(favicon);
                  }

                  favicon.rel = "icon";
                  favicon.href = faviconUrl;
            }
      }

      if (brand_details?.meta_title) document.title = brand_details.meta_title;

      if (brand_details?.meta_description) {
            let desc = document.querySelector("meta[name='description']");
            if (!desc) {
                  desc = document.createElement("meta");
                  desc.setAttribute("name", "description");
                  document.head.appendChild(desc);
            }
            desc.setAttribute("content", brand_details.meta_description);
      }

      if (brand_details && brand_details.enabled === false && pathname !== "/disabled") {
            throw redirect("/disabled");
      }

      if (brand_details && brand_details.enabled === true && pathname === "/disabled") {
            throw redirect("/");
      }

      // TODO: handle condition for non autheticated users
      if (!localStorage.getItem("_token")) return null;

      console.log("client loader called");
      const settings = await query_client.fetchQuery(QueryPlatformSettings());
      await useAuthStore.getState().init();
      useAuthStore.getState().setSettings(settings);

      const theme = localStorage.getItem("theme") as "light" | "dark";
      applyTheme(theme || "dark");

      // if (!useSocketStore.getState().isConnected) useSocketStore.getState().connect();
      console.log("client loader called -- END");
}

export default function App() {
      return <Outlet />;
}

export function ErrorBoundary({ error }: Route.ErrorBoundaryProps) {
      const err = error as any;

      const status = err?.response?.status;
      const apiMessage = err?.response?.data?.error || err?.response?.data?.message;
      const requestUrl = err?.config?.url;

      const isBrandDetails404 = status === 404 && apiMessage === "Brand configuration not found for this domain" && requestUrl && requestUrl.includes("brand_details");

      if (isBrandDetails404) {
            return <DomainNotConfiguredPage />;
      }

      // --- Default fallback ---
      let message = "";
      let details = "An unexpected error occurred.";
      let stack: string | undefined;

      if (isRouteErrorResponse(error)) {
            message = error.status === 404 ? "404" : "Error";
            details = error.status === 404 ? "The requested page could not be found." : error.statusText || details;
      } else if (import.meta.env.DEV && error instanceof Error) {
            details = error.message;
            stack = error.stack;
      }

      return (
            <main className="pt-16 p-4 container mx-auto">
                  <h1>{message}</h1>
                  <p>{details}</p>
                  {stack && (
                        <pre className="w-full p-4 overflow-x-auto">
                              <code>{stack}</code>
                        </pre>
                  )}
            </main>
      );
}
