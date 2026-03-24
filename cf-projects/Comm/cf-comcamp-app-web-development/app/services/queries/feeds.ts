import { queryOptions } from "@tanstack/react-query";
import api from "~/lib/api";
import { useMemberDetailsCache } from "~/lib/stores/member_details_cache";
import { useVoiceRoomStore } from "~/lib/stores/voice_rooms";
import type { MessageItem, QueryVoiceFeedActiveMembersListItem, VoiceFeedConfig } from "~/types/service";

export function QueryLastChats(feed_id: string) {
      return queryOptions({
            queryKey: ["feed_chats", feed_id],
            queryFn: async () => {
                  const res = await api.get<{ messages: MessageItem[] }>(`/feeds/${feed_id}/messages/last`);
                  useMemberDetailsCache.getState().fill_cache(res.data.messages.map((msg) => msg.sender_id));
                  return res;
            },

            enabled: !!feed_id,
      });
}

export function QuerySfuToken(feed_id: string) {
      return queryOptions({
            queryKey: ["feed_voice", feed_id],
            queryFn: async () => {
                  const res = await api.get<{ token: string; voice_feed_config: VoiceFeedConfig | null }>(`/feeds/${feed_id}/voice`);
                  return res.data;
            },
            enabled: !!feed_id,
      });
}

export function QueryVoiceFeedActiveMembersList() {
      return queryOptions({
            queryKey: ["voice-feed-active-members-list"],
            queryFn: async () => {
                  const res = await api.get<{ members_list: QueryVoiceFeedActiveMembersListItem[] }>("/feeds/voice/active_members");
                  useVoiceRoomStore.getState().load_initial_list(res.data.members_list);
            },
            // refetchInterval: 20000,
            // refetchIntervalInBackground: false, // stops when window inactive
      });
}
