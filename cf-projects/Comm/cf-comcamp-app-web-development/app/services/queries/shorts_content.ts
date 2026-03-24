import { queryOptions } from "@tanstack/react-query";
import api from "~/lib/api";
import type { ShortItem, ShortsListResponse } from "~/types/service";

type TQueryAllShortsArgs = {
      queryParams: {
            page_number: number;
            feed_id: string;
      };
};

export function QueryAllShorts({ queryParams }: TQueryAllShortsArgs) {
      return queryOptions({
            queryKey: ["members", "shorts", ...Object.values(queryParams)],
            queryFn: async () => {
                  const res = await api.get<ShortsListResponse>(`/shorts`, {
                        params: {
                              page_number: Number(queryParams.page_number),
                              feed_id: queryParams.feed_id,
                        },
                  });
                  return res.data;
            },
      });
}

export function QueryShort(props: { feed_id?: string }) {
      return queryOptions({
            queryKey: ["members", "shorts", props.feed_id],
            queryFn: async () => {
                  const res = await api.get<{ shorts: ShortItem[] }>(`/shorts/${props.feed_id}`);
                  return res.data;
            },
      });
}
