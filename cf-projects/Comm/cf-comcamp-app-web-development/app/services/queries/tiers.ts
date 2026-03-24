import { queryOptions } from "@tanstack/react-query";
import api from "~/lib/api";
import type { QueryTiersWithMembershipResponse } from "~/types/service";

/**
 * Fetch all tiers for the current platform with member subscription info
 * Backend: GET /m/v1/tiers
 */
export function QueryTiersWithMembership() {
      return queryOptions({
            queryKey: ["tiers", "with-membership"],
            queryFn: async () => {
                  const { data } = await api.get<QueryTiersWithMembershipResponse>("/tiers");
                  return data;
            },
      });
}
