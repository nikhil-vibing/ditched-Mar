import { queryOptions } from "@tanstack/react-query";
import api from "~/lib/api";
import type { QueryMemberMeResponse, QueryMemberResponse } from "~/types/service";

export function QueryMemberMe() {
      return queryOptions({
            queryKey: ["member", "me"],
            queryFn: async () => {
                  return (await api.get<QueryMemberMeResponse>("/me")).data;
            },
            staleTime: Infinity,
      });
}

export function QuerMemberProfileImage(member_id: string) {
      return queryOptions({
            queryKey: ["member", "profile-image"],
            queryFn: async () => {
                  return (await api.get<{ url: string }>(`/${member_id}/image`)).data;
            },
      });
}

export function QueryOnboardingStatus() {
      return queryOptions({
            queryKey: ["member", "onboarding"],
            queryFn: async () => {
                  return (await api.get<{ onboardingCompleted: boolean }>(`/onboarding`)).data;
            },
      });
}

export function QueryMemberDetails(member_id: string) {
      return queryOptions({
            queryKey: ["member", member_id],
            queryFn: async () => {
                  return (await api.get<QueryMemberResponse>(`/member/${member_id}`)).data;
            },
      });
}
