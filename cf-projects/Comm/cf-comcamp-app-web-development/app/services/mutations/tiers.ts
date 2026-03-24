import api from "~/lib/api";
import type { SubscribeTierResponse } from "~/types/service";

/**
 * Subscribe the authenticated member to a tier
 * Backend: POST /m/v1/tiers/:tier_id
 */
export async function subscribeTier(tier_id: string): Promise<SubscribeTierResponse> {
      const { data } = await api.post<SubscribeTierResponse>(`/tiers/${tier_id}`);
      return data;
}
