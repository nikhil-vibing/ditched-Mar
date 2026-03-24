import React, { useEffect, useRef, useState } from "react";
import MentionInput from "~/components/chat/input";
import { query_client } from "~/lib/query_client";
import { useAuthStore } from "~/lib/stores/auth";
import { useSocketStore } from "~/lib/stores/socket_io";
import { QueryLastChats } from "~/services/queries/feeds";
import { useMessagesStore } from "./$store";
import { Chats } from "./_components/chats";
import { ChatDropzone } from "~/components/chat/chat_drop_zone";
import { MembersSheet } from "~/components/chat/member_list";
import EmptyFeed from "~/components/empty_feed";
import { Button } from "~/components/ui/button";
import { Users } from "lucide-react";
import { useMembersSheetStore } from "~/lib/stores/active_member_list";
import { ScrollArea } from "~/components/ui/scroll-area";
import { BeforeMessagesLoader } from "./_components/before-chat-loader";
import type { Route } from "./+types/[feed_id]";
import { useIntersectionObserver } from "@uidotdev/usehooks";
import { AfterMessagesLoader } from "./_components/after-chat-loader";

function useWindowFocus() {
      const [focused, setFocused] = React.useState(!document.hidden);

      React.useEffect(() => {
            const onFocus = () => setFocused(true);
            const onBlur = () => setFocused(false);
            const onVisibility = () => setFocused(!document.hidden);

            window.addEventListener("focus", onFocus);
            window.addEventListener("blur", onBlur);
            document.addEventListener("visibilitychange", onVisibility);

            return () => {
                  window.removeEventListener("focus", onFocus);
                  window.removeEventListener("blur", onBlur);
                  document.removeEventListener("visibilitychange", onVisibility);
            };
      }, []);

      return focused;
}

export async function clientLoader({ params }: Route.ClientLoaderArgs) {
      await useAuthStore.getState().init();
      const feeds = useAuthStore.getState().feeds;
      const this_feed = feeds.find((fd) => fd.feed_id == params.feed_id);

      // if (!this_feed) throw new Error("Invalid Feed cant load page");
      if (!this_feed) return { invalid: true };

      // await query_client.ensureQueryData(QueryLastChats(params.feed_id));
      await useMessagesStore.getState().init(params.feed_id);
      return { feed: this_feed };
}

export default function Component({ loaderData, params }: Route.ComponentProps) {
      const is_connected = useSocketStore((s) => s.isConnected);
      const join_room = useSocketStore((s) => s.join_room);
      const toggleSheet = useMembersSheetStore((s) => s.toggle);
      const isOpen = useMembersSheetStore((s) => s.isOpen);
      const setAutoScroll = useMessagesStore((s) => s.setAutoScroll);
      const mode = useMessagesStore((s) => s.mode);
      const typing_members = useMessagesStore((s) => s.chats[params.feed_id]?.typing);

      const [ref, entry] = useIntersectionObserver({
            threshold: 0,
            root: null,
            rootMargin: "0px",
      });

      useEffect(() => {
            if (entry?.isIntersecting && mode === "live") setAutoScroll(true);
            else setAutoScroll(false);
      }, [entry]);

      /**
       * Manage socket connections
       */
      useEffect(() => {
            console.log("socket connection updated");
            if (is_connected) {
                  join_room(params.feed_id);
            }
      }, [is_connected, params.feed_id]);

      if (loaderData.invalid) return <EmptyFeed />;

      return (
            <main className="flex flex-col flex-1 bg-background">
                  <div className="flex w-full px-7 h-[65px] items-center  bg-background/90 shadow-sm border-b">
                        <h2 className="font-semibold">{loaderData.feed?.feed.title}</h2>
                        <div className="ml-auto">
                              <Button variant="outline" size="sm" onClick={toggleSheet}>
                                    <Users className="h-4 w-4" />
                              </Button>
                        </div>
                  </div>
                  <div className="overflow-y-hidden flex flex-1">
                        <ScrollArea id="chat_container" className="overflow-y-auto w-full ">
                              <ol className="pt-4 px-2  flex flex-col pb-11">
                                    <BeforeMessagesLoader />
                                    <Chats />
                                    {mode === "read" && <AfterMessagesLoader />}
                              </ol>
                              <div className="w-full h-1" ref={ref}></div>
                        </ScrollArea>
                        <div>{isOpen && <MembersSheet />}</div>
                  </div>

                  {typing_members && typing_members.size > 0 && (
                        <div>
                              {(() => {
                                    const names = [...typing_members.values()].map((u) => u.name);
                                    const count = names.length;

                                    if (count === 0) return null;

                                    const shown = names.slice(0, 5).join(", ");
                                    const others = count - 5;

                                    const verb = count === 1 ? "is" : "are";

                                    return others > 0 ? `${shown} and ${others} others ${verb} typing...` : `${shown} ${verb} typing...`;
                              })()}
                        </div>
                  )}

                  <div className="relative">
                        <MentionInput feedId={params.feed_id} />
                  </div>
                  {/* <ChatDropzone> */}
                  {/* </ChatDropzone> */}
            </main>
      );
}
