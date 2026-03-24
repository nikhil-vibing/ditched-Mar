import { queryOptions } from "@tanstack/react-query";
import api from "~/lib/api";
import type { QueryLongFormDetailsResponse } from "~/types/service";

/**
 * Fetch long-form sections and their contents for a feed
 */
export function QueryLongFormDetails(feed_id: string) {
      return queryOptions({
            queryKey: ["feeds", feed_id, "lf", "details"],
            queryFn: async () => {
                  const { data } = await api.get<QueryLongFormDetailsResponse>(`/feeds/${feed_id}/lf/details`);
                  return data;
            },
            enabled: !!feed_id,
      });
}

export type StreamUrlRequest = { key: string; expiresIn?: number };
export type StreamUrlResponse = { streamUrl: string };

export function QueryVideoStreamUrl(payload: StreamUrlRequest) {
      return queryOptions({
            queryKey: ["stream_url", payload.key],
            queryFn: async () => {
                  const res = await api.post<StreamUrlResponse>("/stream-url", payload);
                  return res.data;
            },
            enabled: !!payload.key,
            staleTime: Infinity,
      });
}
