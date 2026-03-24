import { queryOptions } from "@tanstack/react-query";
import api from "~/lib/api";
import type { MessageItem } from "~/types/service";

export function QueryMessages(args: { feed_id: string; msg_id: string; type: "before" | "after" | "around" }) {
      return queryOptions({
            queryKey: ["feed_messages", args.feed_id, args.msg_id, args.type],
            queryFn: async () => {
                  const messages = await api.get<{ messages: MessageItem[] }>(`/feeds/${args.feed_id}/messages`, {
                        params: {
                              message_id: args.msg_id,
                              type: args.type,
                        },
                  });
                  return messages.data;
            },
      });
}
