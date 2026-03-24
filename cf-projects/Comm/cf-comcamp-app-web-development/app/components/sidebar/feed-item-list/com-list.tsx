import { Icon } from "@iconify/react";
import { NavLink } from "react-router";
import { useAuthStore } from "~/lib/stores/auth";
import { cn } from "~/lib/utils";
import { EnumFeedType, type FeedItem } from "~/types/service";

import { useQuery } from "@tanstack/react-query";
import { QueryVoiceFeedActiveMembersList } from "~/services/queries/feeds";
import { VcMembersList } from "~/components/chat/vc-members-list";
import { useVoiceRoomStore } from "~/lib/stores/voice_rooms";
import { useMessagesStore } from "~/pages/app/com/chats/$store";

function FeedItem({ fd }: { fd: FeedItem }) {
      const unreadCount = useMessagesStore((state) => state.chats[fd.feed_id]?.unreadCount ?? 0);
      const mentionCount = useMessagesStore((state) => state.chats[fd.feed_id]?.mentionCount ?? 0);
      return (
            <div className="flex items-center gap-2 feed-item">
                  <span>
                        <Icon icon={"solar:hashtag-chat-bold"} height={18} width={18} />
                  </span>
                  {fd.feed.title}
                  {unreadCount > 0 && <span className="badge">{unreadCount === 100 ? "99+" : unreadCount}</span>}
                  {mentionCount > 0 && <span className="badge text-destructive">{mentionCount === 30 ? "30+" : mentionCount}</span>}
            </div>
      );
}

export function ComFeedItemList() {
      const getFeedByType = useAuthStore((s) => s.getFeedByType);
      const rooms = useVoiceRoomStore((s) => s.rooms);
      const chatFeeds = getFeedByType(EnumFeedType.CHAT).feeds;
      const voiceFeeds = getFeedByType(EnumFeedType.VOICE).feeds;

      useQuery(QueryVoiceFeedActiveMembersList());

      return (
            <div className="w-full">
                  <div className="px-4 py-6">
                        <h3 className="text-sm">Chat Rooms</h3>
                        <div className="mt-4 flex flex-col gap-2">
                              {chatFeeds.length ? (
                                    chatFeeds.map((fd) => {
                                          return (
                                                <NavLink
                                                      key={fd.feed_id}
                                                      to={`app/com/chat/${fd.feed_id}`}
                                                      className={({ isActive }) =>
                                                            cn(
                                                                  "px-3 py-2 rounded-md text-sm font-medium",
                                                                  "hover:bg-accent hover:text-accent-foreground",
                                                                  isActive ? "bg-accent text-accent-foreground shadow-sm" : "text-muted-foreground",
                                                            )
                                                      }
                                                >
                                                      <FeedItem key={fd.feed_id} fd={fd} />
                                                </NavLink>
                                          );
                                    })
                              ) : (
                                    <span className="text-muted-foreground text-sm text-center">No feeds</span>
                              )}
                        </div>
                  </div>
                  <div className="ps-4 pb-6">
                        <h3 className="text-sm">Voice Rooms</h3>
                        <div className="mt-4 flex flex-col gap-2">
                              {voiceFeeds.length ? (
                                    voiceFeeds.map((fd) => {
                                          const room = rooms.get(fd.feed_id);
                                          const num = room ? room.length : 0;
                                          return (
                                                <div className="flex flex-col pr-3">
                                                      <NavLink
                                                            key={fd.feed_id}
                                                            to={`app/com/voice/${fd.feed_id}`}
                                                            className={({ isActive }) =>
                                                                  cn(
                                                                        "flex items-center gap-2 rounded-md text-sm font-medium px-3 py-2 hover:bg-accent hover:text-accent-foreground",
                                                                        isActive ? "bg-accent text-accent-foreground shadow-sm" : "text-muted-foreground",
                                                                  )
                                                            }
                                                      >
                                                            <Icon icon={"solar:microphone-2-bold"} height={18} width={18} />
                                                            {fd.feed.title}
                                                            <p>
                                                                  {num} / {fd.feed.voice_feed_config?.max_participants}
                                                            </p>
                                                      </NavLink>
                                                      <div className="ml-7">
                                                            <VcMembersList feed_id={fd.feed_id} />
                                                      </div>
                                                </div>
                                          );
                                    })
                              ) : (
                                    <span className="text-muted-foreground text-sm text-center">No feeds</span>
                              )}
                        </div>
                  </div>
            </div>
      );
}
