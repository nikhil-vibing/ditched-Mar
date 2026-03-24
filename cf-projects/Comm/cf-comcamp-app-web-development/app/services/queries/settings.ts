import { queryOptions } from "@tanstack/react-query";
import api from "~/lib/api";
import type { BrandDetails, PlatformSettings } from "~/types/service";

export function QueryPlatformSettings() {
      return queryOptions({
            queryKey: ["platforms", "settings"],
            queryFn: async () => {
                  return (await api.get<PlatformSettings>(`/settings`)).data;
            },
            staleTime: Infinity,
      });
}

export function QueryBrandDetails() {
      return queryOptions({
            queryKey: ["platforms", "brand_details"],
            queryFn: async () => {
                  return (await api.get<BrandDetails>(`/brand_details`)).data;
            },
            staleTime: Infinity,
      });
}
