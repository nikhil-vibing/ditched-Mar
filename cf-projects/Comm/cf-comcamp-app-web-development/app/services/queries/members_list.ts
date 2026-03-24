import { queryOptions, useInfiniteQuery } from "@tanstack/react-query";
import api from "~/lib/api";
import type { MembersListResponse } from "~/types/service";

/**
 * Fetch list of members with pagination
 * Backend: GET /m/v1/members?page_number=<n>
 */
// export function QueryMembersList(page: number = 1) {
//       return queryOptions({
//             queryKey: ["members", "list", page],
//             queryFn: async () => {
//                   const { data } = await api.get<MembersListResponse>("/members", {
//                         params: { page_number: String(page ?? 1) },
//                   });
//                   return data;
//             },
//             placeholderData: (prev) => prev, // keep previous during pagination
//       });
// }

export function useInfiniteMembersList() {
      return useInfiniteQuery({
            queryKey: ["members", "list"],
            queryFn: async ({ pageParam = 1 }) => {
                  const res = await api.get<MembersListResponse>("/members", {
                        params: { page_number: pageParam },
                  });

                  return res.data;
            },
            getNextPageParam: (lastPage) => (lastPage.meta.hasNextPage ? lastPage.meta.currentPage + 1 : undefined),
            initialPageParam: 1,
      });
}

export function QueryActiveMemberDetails(ids: string[]) {
      return queryOptions({
            queryKey: ["active-members", ids],
            queryFn: async () => {
                  const res = await api.get<{
                        members: {
                              id: string;
                              name: string;
                              profile_key: string;
                        }[];
                  }>("/members/meny", {
                        params: {
                              member_id: ids,
                        },
                  });
                  return res.data;
            },
            enabled: ids.length > 0,
      });
}
