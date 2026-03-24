import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { EnumFeedType, type FeedItem, type MemberDetails, type PlatformSettings, type TierItem } from "~/types/service";
import { query_client } from "../query_client";
import { QueryMemberMe } from "~/services/queries/member";

type TAuthStoreState = {
      feeds: FeedItem[];
      tiers: TierItem[];
      initiated: boolean;
      s3_bucket?: string;
      settings?: PlatformSettings;
      member: MemberDetails | undefined;
};

interface TAuthStoreActions {
      init: (force?: boolean) => Promise<void>;

      getFeedByType: (feed_type: EnumFeedType) => { feeds: FeedItem[] };
      setSettings: (data: PlatformSettings) => void;
      get_full_url: (key: string) => string;
}

export const useAuthStore = create<TAuthStoreActions & TAuthStoreState>()(
      devtools(
            (set, get) => {
                  return {
                        feeds: [],
                        tiers: [],
                        initiated: false,
                        s3_bucket: undefined,
                        settings: undefined,
                        user_id: "",
                        member: undefined,
                        // actions
                        init: async (force = false) => {
                              if (get().initiated && !force) return;

                              // TEMP: mock data for frontend-only testing
                              const mockFeed = (id: string, type: EnumFeedType, title: string): FeedItem => ({
                                    feed_id: id,
                                    permission_flags: 0,
                                    feed: { feed_type: type, title, description: "Mock feed", thumbnail_key: null, feed_video: null, voice_feed_config: type === EnumFeedType.VOICE ? { max_participants: 10 } : null, custom_app_data: null },
                              });
                              return set({
                                    feeds: [
                                          mockFeed("lf-1", EnumFeedType.LONG, "Course 1"),
                                          mockFeed("lf-2", EnumFeedType.LONG, "Course 2"),
                                          mockFeed("sf-1", EnumFeedType.SHORT, "Reels"),
                                          mockFeed("chat-1", EnumFeedType.CHAT, "General Chat"),
                                          mockFeed("chat-2", EnumFeedType.CHAT, "Announcements"),
                                          mockFeed("vc-1", EnumFeedType.VOICE, "Voice Room 1"),
                                    ],
                                    tiers: [{ id: "tier-1", name: "Free", inr_price: 0, membership: true }],
                                    member: { id: "m-1", platform_id: "p-1", name: "Test User", email: "test@example.com", phone: null, profile_key: null, bio: null, banner_key: null, accent_color: null, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() },
                                    s3_bucket: "https://placeholder.test",
                                    initiated: true,
                              });
                              // Original code below — uncomment to restore
                              // if (force) {
                              //       await query_client.invalidateQueries({ queryKey: QueryMemberMe().queryKey });
                              // }
                              // const me = await query_client.fetchQuery(QueryMemberMe());
                              // return set((s) => ({
                              //       feeds: me.feeds, tiers: me.tiers, member: me.member, s3_bucket: me.s3_bucket, initiated: true,
                              // }));
                        },
                        setSettings: (data) => set({ settings: data }),
                        getFeedByType: (feed_type) => {
                              const feeds = get().feeds.filter((fd) => fd.feed.feed_type == feed_type);
                              return { feeds };
                        },

                        get_full_url: (key) => {
                              return get().s3_bucket + "/" + key;
                        },
                  };
            },
            {
                  name: "auth_store",
            },
      ),
);
