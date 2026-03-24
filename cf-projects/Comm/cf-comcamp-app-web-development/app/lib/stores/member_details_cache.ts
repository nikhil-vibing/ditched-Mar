import { devtools } from "zustand/middleware";
import { create } from "zustand/react";
import api from "../api";

type MemberDetailCahceItem = {
      id: string;
      name: string;
      profile_key: string;
};

type TStoreState = {
      members: Map<string, MemberDetailCahceItem>;

      to_fetch_queued: Set<string>;
      fetch_and_cache: (ids: string[]) => void;
      fill_cache: (ids: string[]) => void;

      getMember: (member_id: string) => MemberDetailCahceItem | undefined;
};

export const useMemberDetailsCache = create<TStoreState>()(
      devtools(
            (set, get) => {
                  return {
                        members: new Map(),
                        to_fetch_queued: new Set(),
                        getMember: (member_id) => {
                              if (get().members.has(member_id)) {
                                    return get().members.get(member_id);
                              }

                              // add to fetch
                        },

                        fill_cache: (ids: string[]) => {
                              const unique_ids = Array.from(new Set(ids).values());
                              const to_fetch: string[] = [];

                              for (const id of unique_ids) {
                                    if (get().members.has(id)) {
                                          console.info("skip id: allready Cached", id);
                                          continue;
                                    }
                                    if (get().to_fetch_queued.has(id)) {
                                          console.info("skip id: allready Queued", id);
                                          continue;
                                    }

                                    to_fetch.push(id);
                              }

                              // feth all to_fetch and set in members
                              get().fetch_and_cache(to_fetch);

                              return set((s) => ({
                                    to_fetch_queued: new Set([...s.to_fetch_queued, ...to_fetch]),
                              }));
                        },

                        fetch_and_cache: async (ids) => {
                              console.log(ids);
                              if (ids.length == 0) return;
                              const members = await api.get<{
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

                              const queue_clone = new Set(get().to_fetch_queued);
                              const cache_clone = new Map(get().members);

                              members.data.members.forEach((mem) => {
                                    queue_clone.delete(mem.id); // remove from queu list
                                    cache_clone.set(mem.id, mem); // add to cache
                              });

                              return set({
                                    members: cache_clone,
                                    to_fetch_queued: queue_clone,
                              });
                        },
                  };
            },
            {
                  name: "members_cache",
                  serialize: {
                        options: {
                              map: true,
                              set: true,
                        },
                  },
            },
      ),
);
