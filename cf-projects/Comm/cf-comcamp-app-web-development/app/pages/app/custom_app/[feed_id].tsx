import { useAuthStore } from "~/lib/stores/auth";
import type { Route } from "./+types/[feed_id]";
import api from "~/lib/api";
import { useEffect, useRef } from "react";
import { Loading } from "~/components/loading";

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
      await useAuthStore.getState().init();
      const feeds = useAuthStore.getState().feeds;
      const this_feed = feeds.find((fd) => fd.feed_id == params.feed_id);

      if (!this_feed) return { invalid: true };

      const authData = await api.get(`/feeds/${params.feed_id}/custom_app`);

      const url = this_feed.feed.custom_app_data?.frontend_host;
      const origin = new URL(url ?? "").origin;

      return { url, origin, token: authData?.data?.token, record: authData?.data?.record };
}

export default function CustomApp({ loaderData }: Route.ComponentProps) {
      const iframeRef = useRef<HTMLIFrameElement>(null);

      useEffect(() => {
            const handler = (event: MessageEvent) => {
                  if (event.data?.type !== "READY") return;

                  iframeRef.current?.contentWindow?.postMessage(
                        {
                              type: "AUTH",
                              payload: {
                                    token: loaderData.token,
                                    record: loaderData.record,
                              },
                        },
                        loaderData.origin!,
                  );
            };

            window.addEventListener("message", handler);
            return () => window.removeEventListener("message", handler);
      }, [loaderData]);

      if (loaderData.invalid) return <Loading text="" />;

      return (
            <div className="overflow-hidden flex-1">
                  <iframe ref={iframeRef} src={loaderData.url} width="100%" height="100%" style={{ border: "none" }} allow="clipboard-write; fullscreen" />
            </div>
      );
}
